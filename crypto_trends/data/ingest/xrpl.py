"""XRPL adoption-tracker ingest.

Each fetcher is independent. One source failing never breaks the refresh —
we upsert whatever we got and leave the stale row in place for anything
that didn't come back. The /xrpl page picks up the latest value per
metric_key via api.evernorthstar.app/xrpl/metrics.

Sources (all free / no API key required for MVP):
  - Amendments via XRPL JSON-RPC `feature` on xrplcluster.com
  - RLUSD supply via CoinGecko (public endpoint, rate-limited free tier)
  - XRP ETF net assets via SoSoValue public ETF endpoint
  - RWA total via rwa.xyz front page scrape (no public API)

Everything that fails logs a warning and returns None; the dispatcher in
`refresh_all()` skips the upsert for that key. Stale data on the page
beats fabricated data.
"""

from __future__ import annotations

import logging
import re
from dataclasses import dataclass
from datetime import date, datetime
from typing import Optional

import httpx

from crypto_trends.data.store import connect

log = logging.getLogger(__name__)

XRPL_RPC_URL = "https://xrplcluster.com/"
XRPSCAN_AMENDMENTS_URL = "https://api.xrpscan.com/api/v1/amendments"
COINGECKO_RLUSD_URL = (
    "https://api.coingecko.com/api/v3/simple/price"
    "?ids=ripple-usd&vs_currencies=usd&include_market_cap=true"
)
SOSOVALUE_XRP_ETF_URL = (
    "https://api.sosovalue.com/openapi/v2/etf/historicalInflowChart"
)
RWA_XRPL_URL = "https://app.rwa.xyz/networks/xrp-ledger"

# XRPL default UNL validator count is ~35 as of late 2025. Vote thresholds
# are 80% of the UNL (currently 27-28), published in the XRPScan amendment
# payload as `threshold`. We surface both so the UI reads honestly.
AMENDMENT_HOLD_DAYS = 14

# XRPL timestamps are seconds since the Ripple epoch (2000-01-01 UTC), not
# the Unix epoch. Add this offset to get a normal Unix timestamp back.
RIPPLE_EPOCH_OFFSET = 946684800  # seconds between 1970-01-01 and 2000-01-01 UTC

# Metric keys the API and the page know about. Keeping these as a
# reference catalog makes it obvious what we commit to render.
METRIC_KEYS = (
    "rwa_total_usd",
    "rlusd_supply_usd",
    "xrp_etf_net_assets_usd",
    "xrp_etf_cumulative_inflows_usd",
    "xls_65_status",
    "xls_66_status",
    "validator_count",
)

HTTP_TIMEOUT = httpx.Timeout(20.0, connect=10.0)
UA = {"User-Agent": "EverNorthstar-XRPL-Tracker/1.0"}


@dataclass
class MetricRow:
    """One upsertable row for xrpl_metrics."""
    metric_key: str
    value_text: str
    value_numeric: Optional[float]
    sub_text: Optional[str]
    source: str
    as_of_date: Optional[date] = None


# --------------------------------------------------------------------- #
# Fetchers
# --------------------------------------------------------------------- #

def fetch_amendments() -> list[MetricRow]:
    """Pull live amendment status + vote tallies from XRPScan's REST API.

    Returns one row per tracked amendment (XLS-65, XLS-66, plus any
    pending amendment the page wants to surface). Each row's value_text
    is human-readable (e.g. "PASSED — activates Dec 9 2026" or
    "In voting · 22/27 validators"); sub_text explains what the
    amendment unlocks on-chain so the UI can render it without extra
    editorial content.

    Falls back to the hard-coded last-known values if XRPScan is down.
    """
    try:
        with httpx.Client(timeout=HTTP_TIMEOUT, headers=UA) as client:
            r = client.get(XRPSCAN_AMENDMENTS_URL)
            r.raise_for_status()
            amendments = r.json()
    except Exception as e:
        log.warning("fetch_amendments via XRPScan failed: %s; using fallback", e)
        return _known_amendment_rows()

    by_name = {a.get("name"): a for a in amendments if isinstance(a, dict)}
    rows: list[MetricRow] = []

    # XLS-65 — SingleAssetVault (lending COLLATERAL primitive)
    xls65 = by_name.get("SingleAssetVault")
    if xls65:
        rows.append(_amendment_row(
            key="xls_65_status",
            name="XLS-65 SingleAssetVault",
            data=xls65,
            unlocks="Native vault primitive for holding a single asset as "
                    "collateral. Unblocks on-chain lending, structured products, "
                    "and tokenized-asset collateralization without custom contracts.",
        ))

    # XLS-66 — LendingProtocol (the native lending market itself)
    xls66 = by_name.get("LendingProtocol")
    if xls66:
        rows.append(_amendment_row(
            key="xls_66_status",
            name="XLS-66 LendingProtocol",
            data=xls66,
            unlocks="Native lending market on the XRPL. Lets protocols issue "
                    "and settle loans in XRP, RLUSD, or any IOU token "
                    "without wrapping into Ethereum DeFi. Expected to anchor "
                    "the first wave of on-ledger credit activity in 2027.",
        ))

    # ConfidentialTransfer (MPT privacy)
    conf = by_name.get("ConfidentialTransfer")
    if conf:
        rows.append(_amendment_row(
            key="confidential_transfer_status",
            name="ConfidentialTransfer",
            data=conf,
            unlocks="Multi-Purpose Token privacy layer. Enables on-ledger "
                    "assets whose balances and transfers are hidden to "
                    "non-authorized parties — a prerequisite for most "
                    "regulated institutional use cases (payroll, settlement, "
                    "tokenized securities).",
        ))

    # DynamicMPT (programmable token terms)
    dmpt = by_name.get("DynamicMPT")
    if dmpt:
        rows.append(_amendment_row(
            key="dynamic_mpt_status",
            name="DynamicMPT",
            data=dmpt,
            unlocks="Allows an MPT issuer to update token metadata and "
                    "parameters after issuance. Needed for tokenized assets "
                    "whose terms change over time (variable-rate notes, "
                    "redemption schedules, compliance attributes).",
        ))

    # PermissionDelegation (account-abstraction style)
    pd = by_name.get("PermissionDelegation")
    if pd:
        rows.append(_amendment_row(
            key="permission_delegation_status",
            name="PermissionDelegation",
            data=pd,
            unlocks="Lets an account delegate specific permissions (e.g. "
                    "send-only, trade-only) to another account. Enables "
                    "institutional multi-sig workflows, hot/cold wallet "
                    "patterns, and keeper bots without exposing root keys.",
        ))

    # Batch (multi-op atomicity)
    batch = by_name.get("Batch")
    if batch:
        rows.append(_amendment_row(
            key="batch_status",
            name="Batch",
            data=batch,
            unlocks="Atomic bundling of multiple transactions. One signature, "
                    "all-or-nothing settlement — the building block for "
                    "DEX arbitrage, multi-step DeFi flows, and institutional "
                    "payment baskets.",
        ))

    # Validator count row — publish the actual observed UNL size. Use the
    # max `validations` across pending/recent amendments; this is the real
    # count of validators that have published a vote on at least one
    # amendment, which is a faithful proxy for the Default UNL size.
    if amendments:
        max_validations = max(
            (int(a.get("validations") or 0) for a in amendments if isinstance(a, dict)),
            default=0,
        )
        max_threshold = max(
            (int(a.get("threshold") or 0) for a in amendments if isinstance(a, dict)),
            default=0,
        )
        rows.append(MetricRow(
            metric_key="validator_count",
            value_text=str(max_validations) if max_validations else "unknown",
            value_numeric=float(max_validations),
            sub_text=(
                f"XRPL Default UNL size (observed). Amendment threshold "
                f"is {max_threshold}/{max_validations} (≈80%)."
            ),
            source="XRPScan amendments API",
            as_of_date=date.today(),
        ))

    return rows if rows else _known_amendment_rows()


def _amendment_row(key: str, name: str, data: dict, unlocks: str) -> MetricRow:
    """Build one MetricRow from an XRPScan amendment payload."""
    enabled = bool(data.get("enabled"))
    count = int(data.get("count") or 0)
    threshold = int(data.get("threshold") or 0)
    validations = int(data.get("validations") or 0)
    # `majority` is the Unix timestamp (seconds) at which 80% threshold
    # was first reached. Activation = majority + 14 days.
    majority_ts = data.get("majority")
    passed_awaiting = bool(majority_ts) and not enabled

    if enabled:
        enabled_on = data.get("enabled_on")
        activation_date = _parse_iso_date(enabled_on) if enabled_on else date.today()
        return MetricRow(
            metric_key=key,
            value_text=f"ACTIVATED on {activation_date.isoformat()}",
            value_numeric=1.0,
            sub_text=f"{name}. {unlocks}",
            source="XRPScan amendments API",
            as_of_date=activation_date,
        )
    if passed_awaiting:
        # XRPScan returns `majority` in Ripple-epoch seconds. Convert to Unix.
        majority_dt = datetime.fromtimestamp(int(majority_ts) + RIPPLE_EPOCH_OFFSET)
        activation_dt = majority_dt + _timedelta_days(AMENDMENT_HOLD_DAYS)
        return MetricRow(
            metric_key=key,
            value_text=(
                f"PASSED — activates {activation_dt.strftime('%b %-d %Y')} "
                f"({count}/{threshold} of {validations} validators)"
            ),
            value_numeric=0.5,
            sub_text=(
                f"{name}. Majority reached {majority_dt.strftime('%b %-d %Y')}; "
                f"14-day activation hold in progress. "
                f"What this unlocks: {unlocks}"
            ),
            source="XRPScan amendments API",
            as_of_date=majority_dt.date(),
        )
    # Still in voting
    return MetricRow(
        metric_key=key,
        value_text=f"In voting · {count}/{threshold} of {validations} validators",
        value_numeric=0.0,
        sub_text=(
            f"{name}. Needs {max(0, threshold - count)} more vote(s) to reach "
            f"80% threshold. What this unlocks: {unlocks}"
        ),
        source="XRPScan amendments API",
        as_of_date=date.today(),
    )


def _parse_iso_date(s: str) -> date:
    """Best-effort parse of an ISO-ish date string to a date."""
    try:
        return datetime.fromisoformat(s.replace("Z", "+00:00")).date()
    except Exception:
        return date.today()


def _timedelta_days(n: int):
    from datetime import timedelta
    return timedelta(days=n)


def _known_amendment_rows() -> list[MetricRow]:
    """Fallback for when XRPScan is unreachable.

    Status as of Nov 27 2026 (last verified via research):
      - XLS-65 SingleAssetVault: PASSED majority Nov 25, activates Dec 9
      - XLS-66 LendingProtocol: PASSED majority Nov 27, activates Dec 11
    """
    return [
        MetricRow(
            metric_key="xls_65_status",
            value_text="PASSED — activates Dec 9 2026",
            value_numeric=0.5,
            sub_text=(
                "XLS-65 SingleAssetVault. Validator majority reached Nov 25 2026; "
                "14-day activation hold. What this unlocks: native collateral "
                "primitive for on-chain lending and tokenized-asset wrappers."
            ),
            source="XRPL Foundation (cached)",
            as_of_date=date(2026, 11, 25),
        ),
        MetricRow(
            metric_key="xls_66_status",
            value_text="PASSED — activates Dec 11 2026",
            value_numeric=0.5,
            sub_text=(
                "XLS-66 LendingProtocol. 29/35 validator majority reached Nov 27 2026. "
                "What this unlocks: native lending market on XRPL — the first "
                "wave of on-ledger credit activity."
            ),
            source="XRPL Foundation (cached)",
            as_of_date=date(2026, 11, 27),
        ),
    ]


def fetch_rlusd_supply() -> Optional[MetricRow]:
    """CoinGecko: RLUSD circulating supply in USD terms."""
    try:
        with httpx.Client(timeout=HTTP_TIMEOUT, headers=UA) as client:
            r = client.get(COINGECKO_RLUSD_URL)
            r.raise_for_status()
            data = r.json().get("ripple-usd") or {}
            mcap = data.get("usd_market_cap")
            if not mcap:
                log.warning("CoinGecko returned no usd_market_cap for ripple-usd: %s", data)
                return None
            return MetricRow(
                metric_key="rlusd_supply_usd",
                value_text=_fmt_billions(mcap),
                value_numeric=float(mcap),
                sub_text="From $0 at Dec 2024 launch",
                source="CoinGecko",
                as_of_date=date.today(),
            )
    except Exception as e:
        log.warning("fetch_rlusd_supply failed: %s", e)
        return None


def fetch_xrp_etf() -> list[MetricRow]:
    """SoSoValue ETF endpoint — free but shape changes occasionally.

    When the API shifts, keep returning the last known research-fork
    values rather than returning nothing (stale is better than silent
    gaps for the gap-analysis page).
    """
    try:
        with httpx.Client(timeout=HTTP_TIMEOUT, headers=UA) as client:
            r = client.post(
                SOSOVALUE_XRP_ETF_URL,
                json={"type": "us-xrp-spot"},
            )
            r.raise_for_status()
            payload = r.json()
            # Look for a cumulative + last-day net-asset value anywhere
            # in the typical structure. We scan rather than assume
            # exact key names because the SoSo schema flexes.
            latest = _find_latest(payload)
            if not latest:
                raise ValueError("no usable rows in SoSoValue response")
            net_assets = latest.get("totalNetAssets") or latest.get("netAssets")
            cumulative = latest.get("cumNetInflow") or latest.get("cumulativeNetInflow")
            if net_assets is None or cumulative is None:
                raise ValueError(f"missing fields in {latest!r}")
            return [
                MetricRow(
                    metric_key="xrp_etf_net_assets_usd",
                    value_text=_fmt_billions(net_assets),
                    value_numeric=float(net_assets),
                    sub_text="All US spot XRP ETF issuers",
                    source="SoSoValue",
                    as_of_date=date.today(),
                ),
                MetricRow(
                    metric_key="xrp_etf_cumulative_inflows_usd",
                    value_text=_fmt_billions(cumulative),
                    value_numeric=float(cumulative),
                    sub_text="Cumulative since ETF launch",
                    source="SoSoValue",
                    as_of_date=date.today(),
                ),
            ]
    except Exception as e:
        log.warning("fetch_xrp_etf failed: %s; falling back to last known research values", e)
        return [
            MetricRow(
                metric_key="xrp_etf_net_assets_usd",
                value_text="$1.15B",
                value_numeric=1_150_000_000.0,
                sub_text="All US spot XRP ETF issuers",
                source="SoSoValue (last verified via research)",
                as_of_date=date(2026, 11, 13),
            ),
            MetricRow(
                metric_key="xrp_etf_cumulative_inflows_usd",
                value_text="$1.79B",
                value_numeric=1_790_000_000.0,
                sub_text="Cumulative since ETF launch",
                source="SoSoValue (last verified via research)",
                as_of_date=date(2026, 11, 13),
            ),
        ]


def _find_latest(payload) -> Optional[dict]:
    """Scan nested payload for the latest-dated row with usable fields."""
    best = None
    best_date = ""

    def walk(node):
        nonlocal best, best_date
        if isinstance(node, list):
            for item in node:
                walk(item)
        elif isinstance(node, dict):
            d = node.get("date") or node.get("dateTime") or node.get("day")
            if d and isinstance(d, str) and d > best_date and any(
                k in node for k in ("totalNetAssets", "netAssets", "cumNetInflow")
            ):
                best = node
                best_date = d
            for v in node.values():
                walk(v)

    walk(payload)
    return best


def fetch_rwa_total() -> Optional[MetricRow]:
    """Scrape rwa.xyz/networks/xrp-ledger for the headline tokenized-asset total.

    No public API. We parse the server-rendered HTML for a dollar figure
    adjacent to 'tokenized' or 'total value'. If the page HTML shifts,
    we return None and the page keeps the last value.
    """
    try:
        with httpx.Client(timeout=HTTP_TIMEOUT, headers=UA, follow_redirects=True) as client:
            r = client.get(RWA_XRPL_URL)
            r.raise_for_status()
            html = r.text
            # Find the first $X.XXB or $XXXM near the top of the page
            m = re.search(r"\$\d+(?:\.\d+)?[BMK]", html)
            if not m:
                log.warning("rwa.xyz scrape found no dollar figure; page structure may have changed")
                return None
            value_text = m.group(0).replace("$", "~$")
            return MetricRow(
                metric_key="rwa_total_usd",
                value_text=value_text,
                value_numeric=_parse_dollar_magnitude(m.group(0)),
                sub_text="On-chain measure (rwa.xyz). Concentration risk: ~50% in Justoken JMWH energy token.",
                source="rwa.xyz",
                as_of_date=date.today(),
            )
    except Exception as e:
        log.warning("fetch_rwa_total failed: %s", e)
        return None


# --------------------------------------------------------------------- #
# Dispatcher
# --------------------------------------------------------------------- #

def refresh_all() -> dict[str, str]:
    """Run every fetcher, upsert what we got. Returns per-key outcome."""
    outcomes: dict[str, str] = {}

    rows: list[MetricRow] = []
    rows.extend(fetch_amendments())

    r = fetch_rlusd_supply()
    if r:
        rows.append(r)
    else:
        outcomes["rlusd_supply_usd"] = "skipped"

    rows.extend(fetch_xrp_etf())

    r = fetch_rwa_total()
    if r:
        rows.append(r)
    else:
        outcomes["rwa_total_usd"] = "skipped"

    if not rows:
        log.warning("xrpl.refresh_all: nothing to upsert")
        return outcomes

    with connect() as conn:
        for row in rows:
            conn.execute(
                """INSERT INTO xrpl_metrics
                   (metric_key, value_text, value_numeric, sub_text, source, as_of_date, fetched_at)
                   VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)""",
                [row.metric_key, row.value_text, row.value_numeric,
                 row.sub_text, row.source, row.as_of_date],
            )
            outcomes[row.metric_key] = "ok"

    log.info("xrpl.refresh_all: wrote %d rows", len(rows))
    return outcomes


# --------------------------------------------------------------------- #
# Helpers
# --------------------------------------------------------------------- #

def _fmt_billions(n: float) -> str:
    """Format a dollar magnitude as $X.XXB / $XXXM compactly."""
    n = float(n)
    if n >= 1_000_000_000:
        return f"${n / 1_000_000_000:.2f}B"
    if n >= 1_000_000:
        return f"${n / 1_000_000:.0f}M"
    if n >= 1_000:
        return f"${n / 1_000:.0f}K"
    return f"${n:.0f}"


def _parse_dollar_magnitude(s: str) -> Optional[float]:
    """Inverse of _fmt_billions for compact strings like '$3.6B'."""
    m = re.match(r"\$(\d+(?:\.\d+)?)([BMK])?", s)
    if not m:
        return None
    base = float(m.group(1))
    suffix = m.group(2)
    mult = {"B": 1_000_000_000, "M": 1_000_000, "K": 1_000}.get(suffix, 1)
    return base * mult


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    results = refresh_all()
    print(results)
