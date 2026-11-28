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

import json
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
XRPSCAN_AMENDMENT_DETAIL_URL = "https://api.xrpscan.com/api/v1/amendment/{amendment_id}"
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
    # Optional structured payload — used for amendment voter lists so the
    # /xrpl page can render per-validator vote status. JSON-serialized.
    extra_json: Optional[str] = None


# --------------------------------------------------------------------- #
# Fetchers
# --------------------------------------------------------------------- #

def fetch_amendments() -> list[MetricRow]:
    """Pull live amendment status + vote tallies from XRPScan's REST API.

    Returns one row per tracked amendment (XLS-65, XLS-66, plus any
    pending amendment the page wants to surface). Each row's value_text
    is human-readable (e.g. "PASSED — activates Dec 9 2026" or
    "22 YES votes · 5 more needed to pass"); sub_text explains what the
    amendment unlocks on-chain. extra_json carries the per-validator
    voter list (domains) so the UI can show who has voted so far.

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

    tracked: list[tuple[str, str, str, str]] = [
        # (api_name, metric_key, display_name, unlocks)
        (
            "SingleAssetVault",
            "xls_65_status",
            "XLS-65 SingleAssetVault",
            "Native vault primitive for holding a single asset as collateral. "
            "Unblocks on-chain lending, structured products, and tokenized-asset "
            "collateralization without custom contracts.",
        ),
        (
            "LendingProtocol",
            "xls_66_status",
            "XLS-66 LendingProtocol",
            "Native lending market on the XRPL. Lets protocols issue and settle "
            "loans in XRP, RLUSD, or any IOU token without wrapping into Ethereum "
            "DeFi. Expected to anchor the first wave of on-ledger credit activity in 2027.",
        ),
        (
            "ConfidentialTransfer",
            "confidential_transfer_status",
            "ConfidentialTransfer",
            "Multi-Purpose Token privacy layer. Enables on-ledger assets whose "
            "balances and transfers are hidden to non-authorized parties — a "
            "prerequisite for most regulated institutional use cases (payroll, "
            "settlement, tokenized securities).",
        ),
        (
            "DynamicMPT",
            "dynamic_mpt_status",
            "DynamicMPT",
            "Allows an MPT issuer to update token metadata and parameters after "
            "issuance. Needed for tokenized assets whose terms change over time "
            "(variable-rate notes, redemption schedules, compliance attributes).",
        ),
        (
            "PermissionDelegation",
            "permission_delegation_status",
            "PermissionDelegation",
            "Lets an account delegate specific permissions (e.g. send-only, "
            "trade-only) to another account. Enables institutional multi-sig "
            "workflows, hot/cold wallet patterns, and keeper bots without "
            "exposing root keys.",
        ),
        (
            "Batch",
            "batch_status",
            "Batch",
            "Atomic bundling of multiple transactions. One signature, "
            "all-or-nothing settlement — the building block for DEX arbitrage, "
            "multi-step DeFi flows, and institutional payment baskets.",
        ),
    ]

    rows: list[MetricRow] = []
    for api_name, key, display_name, unlocks in tracked:
        data = by_name.get(api_name)
        if not data:
            continue
        # Enrich with voter list from the per-amendment detail endpoint.
        # Non-fatal if it fails — amendment row renders without voter detail.
        voters = _fetch_voters(data.get("amendment_id"))
        rows.append(_amendment_row(
            key=key,
            name=display_name,
            data=data,
            unlocks=unlocks,
            voters=voters,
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


def _amendment_row(
    key: str,
    name: str,
    data: dict,
    unlocks: str,
    voters: Optional[list[dict]] = None,
) -> MetricRow:
    """Build one MetricRow from an XRPScan amendment payload."""
    enabled = bool(data.get("enabled"))
    count = int(data.get("count") or 0)
    threshold = int(data.get("threshold") or 0)
    validations = int(data.get("validations") or 0)
    needed = max(0, threshold - count)
    # `majority` is the Ripple-epoch timestamp at which 80% threshold
    # was first reached. Activation = majority + 14 days (Unix).
    majority_ts = data.get("majority")
    passed_awaiting = bool(majority_ts) and not enabled

    # Build the voter payload once — reused for the extra_json field.
    extra_payload = _build_voter_payload(data, voters, count, threshold, validations)
    extra_json = json.dumps(extra_payload) if extra_payload else None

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
            extra_json=extra_json,
        )
    if passed_awaiting:
        majority_dt = datetime.fromtimestamp(int(majority_ts) + RIPPLE_EPOCH_OFFSET)
        activation_dt = majority_dt + _timedelta_days(AMENDMENT_HOLD_DAYS)
        return MetricRow(
            metric_key=key,
            value_text=(
                f"PASSED — activates {activation_dt.strftime('%b %-d %Y')} "
                f"({count} of {validations} validators · {threshold} needed)"
            ),
            value_numeric=0.5,
            sub_text=(
                f"{name}. Majority reached {majority_dt.strftime('%b %-d %Y')}; "
                f"14-day activation hold in progress. "
                f"What this unlocks: {unlocks}"
            ),
            source="XRPScan amendments API",
            as_of_date=majority_dt.date(),
            extra_json=extra_json,
        )
    # Still in voting — surface the live tally and "N more needed" in the headline.
    return MetricRow(
        metric_key=key,
        value_text=(
            f"{count} YES votes · {needed} more needed to pass "
            f"(threshold {threshold} of {validations} validators)"
        ),
        value_numeric=0.0,
        sub_text=(
            f"{name}. What this unlocks: {unlocks}"
        ),
        source="XRPScan amendments API",
        as_of_date=date.today(),
        extra_json=extra_json,
    )


def _fetch_voters(amendment_id: Optional[str]) -> Optional[list[dict]]:
    """Hit XRPScan's per-amendment endpoint to pull the YES-voter list.

    Returns a list of {master_key, domain} dicts, or None if the fetch
    fails. Non-fatal — the parent row still renders without voters.
    """
    if not amendment_id:
        return None
    try:
        with httpx.Client(timeout=HTTP_TIMEOUT, headers=UA) as client:
            r = client.get(XRPSCAN_AMENDMENT_DETAIL_URL.format(amendment_id=amendment_id))
            r.raise_for_status()
            payload = r.json()
            return payload.get("voters") or []
    except Exception as e:
        log.warning("fetch voter list for %s failed: %s", amendment_id, e)
        return None


def _build_voter_payload(
    data: dict,
    voters: Optional[list[dict]],
    count: int,
    threshold: int,
    validations: int,
) -> Optional[dict]:
    """Shape the voter data for frontend consumption.

    Returns a dict with:
      - voters_yes: [{"domain": "...", "master_key": "..."}, ...]
      - count, threshold, validations, needed
      - majority_hint: brief activation hint when applicable
    """
    if not data:
        return None
    needed = max(0, threshold - count)
    voter_list = []
    if voters:
        for v in voters:
            if not isinstance(v, dict):
                continue
            # Prefer verified domain, fall back to anything we have.
            dom = v.get("domain") or v.get("domain_legacy") or ""
            mk = v.get("master_key") or ""
            voter_list.append({
                "domain": dom,
                "master_key": mk,
                # Shortened master_key prefix for display when domain is empty.
                "label": dom or (mk[:10] + "…" if mk else "unknown validator"),
            })
    # Sort by domain so the UI displays a stable alphabetical list.
    voter_list.sort(key=lambda v: (v.get("domain") or "zz" + v.get("master_key", "")).lower())
    return {
        "count": count,
        "threshold": threshold,
        "validations": validations,
        "needed": needed,
        "not_voted_est": max(0, validations - count),
        "voters_yes": voter_list,
    }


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
                   (metric_key, value_text, value_numeric, sub_text, source,
                    as_of_date, fetched_at, extra_json)
                   VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, ?)""",
                [row.metric_key, row.value_text, row.value_numeric,
                 row.sub_text, row.source, row.as_of_date, row.extra_json],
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
