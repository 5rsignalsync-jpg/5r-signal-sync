import type { Metadata } from "next";
import Link from "next/link";

// One-stop hub for utility-token research. Covers every utility token
// EverNorthstar's core user cares about: XRP + XRPL ecosystem, HBAR,
// XLM, SHX, FLR, ZBCN, XDC, HASH, Canton (CC).
//
// Positioning: this is the opposite of CoinGecko's firehose. Each token
// gets one card with a 1-line thesis, the handful of institutional
// integrations that actually move the asset, and the explorer / data
// dashboards worth bookmarking. Deliberately curated, not exhaustive.
//
// Deep dives live elsewhere:
//   - /xrpl       — live XRPL adoption tracker (XRP)
//   - /xrp-starter — honest XRP starter kit (lead magnet)

export const metadata: Metadata = {
  title: "The Utility Token Hub — XRP, HBAR, XLM, SHX, FLR, ZBCN + more | EverNorthstar",
  description:
    "One-stop research hub for the utility tokens that matter: XRP · HBAR · XLM · SHX · FLR · ZBCN · XDC · HASH · Canton. Each with a plain-English thesis, institutional integrations, explorers, foundations, and data dashboards. Zero affiliate links.",
  openGraph: {
    title: "The Utility Token Hub — XRP, HBAR, XLM, SHX, FLR, ZBCN + more",
    description:
      "Curated research hub for XRP, HBAR, XLM, SHX, FLR, ZBCN, XDC, HASH, and Canton. One-line thesis, real integrations, primary-source links.",
    url: "https://evernorthstar.app/utility",
    siteName: "EverNorthstar",
    type: "website",
  },
  alternates: {
    canonical: "https://evernorthstar.app/utility",
  },
};

// --------------------------------------------------------------------- //
// Data
// --------------------------------------------------------------------- //

type Link = { title: string; href: string; why?: string };

type Token = {
  ticker: string;
  name: string;
  chain: string;
  thesis: string;
  whyItMatters: string;
  integrations: string[];
  explorers: Link[];
  foundations: Link[];
  data: Link[];
  whereToBuy: string[];        // free-form, not linked (no affiliates)
  deeperLink?: { href: string; label: string };
  // Optional dedicated "watch list" callout — used for XRP to track
  // BlackRock-specific developments honestly (confirmed vs speculation).
  watch?: {
    title: string;
    status: string;             // "Not filed as of Nov 2026", etc.
    statusColor?: string;       // Tailwind color class override
    items: Array<{
      label: string;
      state: "confirmed" | "fake" | "speculation" | "indirect";
      detail: string;
      source?: string;
    }>;
    triggers: string[];
  };
};

const TOKENS: Token[] = [
  // ------------------------------- XRP -------------------------------
  {
    ticker: "XRP",
    name: "Ripple XRP",
    chain: "XRP Ledger (XRPL) — Layer-1, own consensus",
    thesis:
      "Bridge asset + gas for cross-border settlement, institutional custody, and tokenized assets on the XRPL. Deflationary burn, 10-year track record of production use by Ripple's bank partners.",
    whyItMatters:
      "The XRPL now hosts ~$3.2B tokenized RWA, $2.8B RLUSD circulating, $1.15B spot ETF AUM, native lending (XLS-65/66 activating Dec 2026), and 15+ named bank integrations. RippleNet + Ripple Prime route institutional flows through XRPL.",
    integrations: [
      "BNY Mellon — tokenized trade finance pilot",
      "Standard Chartered, HSBC, SBI, Cross River — RLUSD or custody",
      "Kyobo, Meritz, Jeonbuk (Korea) — bond settlement, custody",
      "Yapı Kredi (Türkiye) — Ripple Custody (Nov 2026)",
      "Ripple National Trust Bank — OCC approved (Oct 2026)",
      "US spot XRP ETFs — Canary, Bitwise, Franklin, Grayscale",
    ],
    explorers: [
      { title: "XRPScan", href: "https://xrpscan.com/", why: "Block explorer + amendments + rich list" },
      { title: "Bithomp", href: "https://bithomp.com/", why: "Alternate explorer + NFT views" },
      { title: "XRP Rich List", href: "https://xrpscan.com/balances", why: "Top 10,000 XRP accounts" },
    ],
    foundations: [
      { title: "XRPL.org", href: "https://xrpl.org/", why: "Protocol documentation" },
      { title: "Ripple.com", href: "https://ripple.com/", why: "Ripple company + products" },
      { title: "XRPL Foundation", href: "https://foundation.xrpl.org/", why: "Non-profit stewarding the protocol" },
    ],
    data: [
      { title: "rwa.xyz XRPL", href: "https://app.rwa.xyz/networks/xrp-ledger", why: "Tokenized RWA on XRPL" },
      { title: "SoSoValue XRP ETF", href: "https://sosovalue.com/assets/etf/us-xrp-spot", why: "US spot ETF flows" },
      { title: "CoinGecko RLUSD", href: "https://www.coingecko.com/en/coins/ripple-usd", why: "RLUSD supply + price" },
    ],
    whereToBuy: ["Coinbase", "Kraken", "Gemini", "Alto IRA (self-directed)"],
    deeperLink: { href: "/xrpl", label: "Open the live XRPL adoption tracker →" },
    watch: {
      title: "BlackRock × XRP — the honest status",
      status: "No spot XRP ETF filed (as of Nov 2026)",
      items: [
        {
          label: "Spot XRP ETF filing",
          state: "confirmed",
          detail:
            "BlackRock has NOT filed a Form S-1 or 19b-4 for a spot XRP ETF. BR has publicly said it has no current plans. 7 spot XRP ETFs are already live from other issuers (Canary XRPC, Bitwise, Franklin, Grayscale, etc.) with ~$1.77B combined AUM.",
          source: "Crypto Briefing, TipRanks, CoinCentral, Sept 2026",
        },
        {
          label: "Robert Mitchnick (BR Head of Digital Assets)",
          state: "confirmed",
          detail:
            "Mitchnick cites a 5-factor framework — client demand ranks #1, plus market cap, liquidity, maturity. Phrase in circulation: \"watching how the market for XRP develops.\" This is 'not yet,' not 'never.'",
          source: "TradingView / Mitchnick comments",
        },
        {
          label: "Larry Fink on XRP",
          state: "confirmed",
          detail:
            "Fink has publicly said \"I can't talk about it\" when asked specifically about XRP. Pundits read this as hint-of-pending; strictly, it's non-denial. Treat as signal-adjacent, not signal.",
        },
        {
          label: "\"iShares XRP Trust\" filing (late 2025)",
          state: "fake",
          detail:
            "The widely-circulated Delaware trust registration claiming BlackRock had filed an \"iShares XRP Trust\" was a fabrication. BlackRock itself publicly denied it. Do not cite this as evidence of anything.",
        },
        {
          label: "\"$32.91 BlackRock XRP price target\"",
          state: "fake",
          detail:
            "Viral screenshot has no BlackRock provenance. The number traces to a pre-BlackRock valuation exercise Mitchnick co-authored years before joining the firm. Not a BR price target, never was.",
          source: "Yahoo Finance origin trace",
        },
        {
          label: "Securitize ↔ XRPL (BlackRock's tokenization partner)",
          state: "indirect",
          detail:
            "Securitize — BR's tokenization partner for BUIDL — is natively integrated with the XRPL. Sept 2025 saw 24/7 RLUSD redemption of BUIDL + VanEck VBILL shares enabled via Ripple. This is a settlement rail, NOT a native BUIDL-on-XRPL issuance.",
          source: "SEC filing (Securitize), BlockchainReporter",
        },
        {
          label: "Native BUIDL-on-XRPL by 2027",
          state: "speculation",
          detail:
            "One secondary source (KuCoin) flagged possible native BUIDL deployment on XRPL \"by 2027.\" No primary BlackRock confirmation. Track, don't price in.",
        },
        {
          label: "Bloomberg Intelligence odds (Seyffart + Balchunas)",
          state: "confirmed",
          detail:
            "~100% odds on spot XRP ETF approval as a category (post SEC generic listing standards). Those odds are for the category, not BlackRock specifically.",
        },
      ],
      triggers: [
        "Combined XRP spot ETF AUM crosses ~$5B (BR's typical entry threshold). Currently ~$1.77B.",
        "Documented institutional client demand — Mitchnick's stated #1 factor (channel-check surveys are the public tell).",
        "Ripple vs. SEC fully closed with no residual tail risk + XRP spot market depth sufficient for creation/redemption at institutional size.",
      ],
    },
  },

  // ------------------------------- HBAR -------------------------------
  {
    ticker: "HBAR",
    name: "Hedera",
    chain: "Hedera Hashgraph — public DLT governed by a council",
    thesis:
      "Enterprise-grade DLT with fixed, predictable fees and a governance council of Google, IBM, Boeing, LG, Deutsche Telekom, Dell, Standard Bank, and others. Aimed at tokenized assets, carbon credits, and cross-border payments — not DeFi speculation.",
    whyItMatters:
      "Recent BlackRock BUIDL expansion onto Hedera, ServiceNow + Chainlink integration, and continued deployment of Guardian (sustainability-token framework) have moved HBAR from 'infra promise' to 'infra with institutional invoices.'",
    integrations: [
      "Governing Council — Google, IBM, Boeing, Dell, LG, Deutsche Telekom, Standard Bank, etc.",
      "ServiceNow + Chainlink + Hedera — on-chain workflow asset tracking",
      "DOVU, Tolam, Shinhan Bank — carbon credit, tokenized bonds, wallet",
      "BlackRock BUIDL — tokenized money market fund expansion",
      "ABFT consensus — finality in seconds, 10,000+ TPS native capability",
    ],
    explorers: [
      { title: "HashScan", href: "https://hashscan.io/", why: "Official block explorer" },
      { title: "DragonGlass", href: "https://app.dragonglass.me/", why: "Alternate explorer + analytics" },
    ],
    foundations: [
      { title: "Hedera.com", href: "https://hedera.com/", why: "Network documentation + roadmap" },
      { title: "The HBAR Foundation", href: "https://www.hbarfoundation.org/", why: "Grants + ecosystem funding" },
    ],
    data: [
      { title: "Hedera Dashboard", href: "https://ledgerworks.com/hedera-dashboard/", why: "Live network metrics" },
      { title: "CoinGecko HBAR", href: "https://www.coingecko.com/en/coins/hedera", why: "Market cap, supply, price" },
    ],
    whereToBuy: ["Coinbase", "Binance.US", "Kraken", "Crypto.com"],
  },

  // ------------------------------- XLM -------------------------------
  {
    ticker: "XLM",
    name: "Stellar Lumens",
    chain: "Stellar — Layer-1, SCP federated consensus",
    thesis:
      "Cross-border remittance + tokenized asset settlement with built-in DEX. Closest real competitor to XRPL on utility — lower profile, but DTCC Project Ion, Franklin Templeton's BENJI, and MoneyGram's integration all run here.",
    whyItMatters:
      "Franklin Templeton's $750M+ tokenized money market fund (BENJI) and MoneyGram's US cash-in/out network for USDC make Stellar one of the few L1s with real-world regulated institutional throughput. Stellar Development Foundation funds aggressively.",
    integrations: [
      "Franklin Templeton BENJI — tokenized US gov MMF (on Stellar)",
      "MoneyGram USDC on-ramp — cash in/out at 180K+ locations",
      "DTCC Project Ion — settlement pilot with Stellar involvement",
      "WisdomTree Prime — tokenized Treasuries on Stellar",
      "Soroban — native smart-contract runtime (Rust/WASM)",
    ],
    explorers: [
      { title: "Stellar Expert", href: "https://stellar.expert/", why: "Primary block explorer" },
      { title: "StellarChain", href: "https://stellarchain.io/", why: "Alternate explorer" },
    ],
    foundations: [
      { title: "Stellar.org", href: "https://stellar.org/", why: "Network + Soroban docs" },
      { title: "Stellar Development Foundation", href: "https://stellar.org/foundation", why: "Non-profit funding ecosystem" },
    ],
    data: [
      { title: "rwa.xyz Stellar", href: "https://app.rwa.xyz/networks/stellar", why: "Tokenized assets on Stellar" },
      { title: "CoinGecko XLM", href: "https://www.coingecko.com/en/coins/stellar", why: "Market data" },
    ],
    whereToBuy: ["Coinbase", "Kraken", "Gemini", "Bitstamp"],
  },

  // ------------------------------- SHX -------------------------------
  {
    ticker: "SHX",
    name: "Stronghold Token",
    chain: "XRPL + Stellar (dual-chain issuance)",
    thesis:
      "Utility + payments token for Stronghold, a US-regulated fintech building stablecoin-rails payment infrastructure. Powers USDS (Stronghold USD) distribution and merchant settlement.",
    whyItMatters:
      "Low float, low market cap, heavily held by retail — speculative tier. The thesis isn't mass adoption; it's that Stronghold's infrastructure survives and USDS becomes a non-trivial US stablecoin, pulling SHX utility along.",
    integrations: [
      "Stronghold Pay — USDS payment rails for US merchants",
      "USDS stablecoin — Stronghold's own regulated USD",
      "Visa + Mastercard partnerships (via Stronghold's payment network)",
    ],
    explorers: [
      { title: "XRPScan — SHX", href: "https://xrpscan.com/account/rKiCet8SdvWxPXnAgYarFUXMh1zCPz432Y", why: "XRPL issuer account" },
      { title: "Stellar Expert — SHX", href: "https://stellar.expert/explorer/public/asset/SHX-GDSTRSHXHGJ7ZIVRBXEYE5Q74XUVCUSEKEBR7UCHEUUEK72N7I7KX6BZ", why: "Stellar issuer" },
    ],
    foundations: [
      { title: "Stronghold Network", href: "https://stronghold.co/", why: "Company site" },
    ],
    data: [
      { title: "CoinGecko SHX", href: "https://www.coingecko.com/en/coins/stronghold-token", why: "Market data" },
    ],
    whereToBuy: ["Coinbase", "XRPL DEX natively", "Stellar DEX natively"],
  },

  // ------------------------------- FLR -------------------------------
  {
    ticker: "FLR",
    name: "Flare",
    chain: "Flare Network — EVM-compatible L1 with FTSO oracle",
    thesis:
      "Data-layer blockchain that brings verifiable off-chain data on-chain via FTSO (price oracle) and FDC (data connector). Founded by the Ripple-adjacent team to give XRP smart-contract functionality via F-assets.",
    whyItMatters:
      "FAssets (bringing XRP, BTC, DOGE into a canonical wrapped form on Flare) and FDC are the actual product. If adoption works, XRP holders gain a smart-contract venue. Low float, speculative — but tied to XRP's own trajectory.",
    integrations: [
      "FTSO — decentralized oracle network (live)",
      "FAssets — trust-minimized XRP/BTC/DOGE wrapping (rolling out)",
      "FDC — Flare Data Connector for Web2 ↔ chain data",
      "Google Cloud — infrastructure partnership",
    ],
    explorers: [
      { title: "Flare Explorer", href: "https://flare-explorer.flare.network/", why: "Official block explorer" },
      { title: "FlareScan", href: "https://flarescan.com/", why: "Alternate explorer" },
    ],
    foundations: [
      { title: "Flare.network", href: "https://flare.network/", why: "Network docs + roadmap" },
    ],
    data: [
      { title: "CoinGecko FLR", href: "https://www.coingecko.com/en/coins/flare-networks", why: "Market data" },
      { title: "DeFiLlama Flare", href: "https://defillama.com/chain/Flare", why: "TVL + protocol activity" },
    ],
    whereToBuy: ["Coinbase", "Kraken", "Binance.US"],
  },

  // ------------------------------- ZBCN -------------------------------
  {
    ticker: "ZBCN",
    name: "Zebec Network",
    chain: "Solana (primary) — token also on Ethereum",
    thesis:
      "Real-time payments and payroll streaming. Branded around 'continuous settlement' — paychecks, subscriptions, grants paid per-second rather than per-cycle. Low-cap moonshot tier.",
    whyItMatters:
      "If per-second payroll becomes a real B2B product category, Zebec is positioned. Mostly speculative — real revenue is early, token utility still being wired in. Categorize as asymmetric bet, not core allocation.",
    integrations: [
      "Zebec Card — spend streamed earnings via a crypto debit card",
      "Payroll partners — early B2B pilots, not yet at enterprise scale",
      "Jupiter / Solana DEX liquidity",
    ],
    explorers: [
      { title: "Solscan — ZBCN", href: "https://solscan.io/token/ZBCNpuD7YMXzTHB2fhGkGi78MNsHGLRXUhTbFxxyK9n", why: "Solana token page" },
    ],
    foundations: [
      { title: "Zebec Network", href: "https://zebec.io/", why: "Product site" },
      { title: "Zebec Protocol", href: "https://zebec.io/protocol", why: "Protocol docs" },
    ],
    data: [
      { title: "CoinGecko ZBCN", href: "https://www.coingecko.com/en/coins/zebec-network", why: "Market data" },
    ],
    whereToBuy: ["Bybit", "KuCoin", "Gate.io", "Jupiter (Solana DEX)"],
  },

  // ------------------------------- XDC -------------------------------
  {
    ticker: "XDC",
    name: "XDC Network",
    chain: "XDC Network — EVM-compatible, delegated PoS",
    thesis:
      "Enterprise trade-finance chain. Positioned around tokenizing letters of credit, invoices, and short-term paper. ISO 20022 messaging compliance is their specific angle.",
    whyItMatters:
      "If trade finance tokenization grows at even a fraction of what Boston Consulting / HSBC have projected ($5T+ by 2030), XDC is one of the few chains with the specific compliance work done. SBI, Tradeteq, and Tradefinex integrations are the proof points to watch.",
    integrations: [
      "SBI Holdings — strategic Japan partnership",
      "Tradeteq — trade-finance asset tokenization",
      "TradeFinex — platform for SMEs on XDC",
      "ISO 20022 messaging compliance (banking-grade)",
    ],
    explorers: [
      { title: "XDCScan", href: "https://xdcscan.io/", why: "Block explorer" },
      { title: "BlocksScan XDC", href: "https://xdc.blocksscan.io/", why: "Alternate explorer" },
    ],
    foundations: [
      { title: "XDC.network", href: "https://xdc.network/", why: "Network docs" },
      { title: "XDC Foundation", href: "https://xdcfoundation.io/", why: "Non-profit stewarding ecosystem" },
    ],
    data: [
      { title: "CoinGecko XDC", href: "https://www.coingecko.com/en/coins/xdc-network", why: "Market data" },
      { title: "DeFiLlama XDC", href: "https://defillama.com/chain/XDC", why: "TVL across protocols" },
    ],
    whereToBuy: ["Bitrue", "KuCoin", "Gate.io", "MEXC"],
  },

  // ------------------------------- HASH -------------------------------
  {
    ticker: "HASH",
    name: "Provenance Blockchain",
    chain: "Provenance — Cosmos SDK-based L1",
    thesis:
      "Purpose-built chain for regulated financial services. Powers Figure (home-equity loans, HELOC originations, loan tokenization) — the largest real-dollar financial activity on any public blockchain.",
    whyItMatters:
      "Provenance has processed hundreds of billions in loan transactions — this is production US financial infrastructure, not DeFi. Figure's IPO path and continued bank integrations are the forward catalysts. Lower profile, real revenue.",
    integrations: [
      "Figure — HELOC originations, loan tokenization (billions in volume)",
      "Hamilton Lane — tokenized private credit fund",
      "Apollo — asset tokenization on Provenance",
      "KKR — tokenized private equity fund on Provenance",
    ],
    explorers: [
      { title: "Provenance Explorer", href: "https://explorer.provenance.io/", why: "Official block explorer" },
      { title: "Mintscan Provenance", href: "https://www.mintscan.io/provenance", why: "Cosmos-family explorer" },
    ],
    foundations: [
      { title: "Provenance.io", href: "https://provenance.io/", why: "Network docs" },
      { title: "Figure.com", href: "https://www.figure.com/", why: "Primary operator / user of the chain" },
    ],
    data: [
      { title: "CoinGecko HASH", href: "https://www.coingecko.com/en/coins/provenance-blockchain", why: "Market data" },
      { title: "rwa.xyz Provenance", href: "https://app.rwa.xyz/networks/provenance", why: "Tokenized RWA on-chain" },
    ],
    whereToBuy: ["KuCoin", "Gate.io", "Osmosis (Cosmos DEX)"],
  },

  // ------------------------------- CC (Canton) -------------------------------
  {
    ticker: "CC",
    name: "Canton Coin / Canton Network",
    chain: "Canton Network — privacy-preserving blockchain by Digital Asset",
    thesis:
      "Institutional-grade privacy chain built by Digital Asset and the same team behind DAML. Canton Network's selling point: every transaction is private by default, counterparties opt-in to data sharing. Goldman Sachs, BNY Mellon, Microsoft, Deloitte, and BNP Paribas have pilot deployments.",
    whyItMatters:
      "Canton solves the one objection most banks have to public chains — information leakage. If Canton becomes the default institutional settlement layer, CC is the fee/collateral asset. Early stage, potentially large upside, high execution risk.",
    integrations: [
      "Digital Asset (DA) — operator + developer",
      "Goldman Sachs — repo + collateral pilots",
      "BNY Mellon — tokenized collateral",
      "Deloitte, Microsoft — enterprise integrations",
      "BNP Paribas, HSBC — participating institutions",
    ],
    explorers: [
      { title: "Canton Scan (community)", href: "https://scan.canton.network/", why: "Early block explorer" },
    ],
    foundations: [
      { title: "Canton Network", href: "https://www.canton.network/", why: "Network overview + participants" },
      { title: "Digital Asset", href: "https://www.digitalasset.com/", why: "Operator / developer (DA)" },
    ],
    data: [
      { title: "CoinGecko CC", href: "https://www.coingecko.com/en/coins/canton-coin", why: "Market data" },
    ],
    whereToBuy: ["Bybit", "MEXC", "Uniswap (if ERC-20 wrap exists)"],
  },
];

// --------------------------------------------------------------------- //
// Common XRP/XRPL and broader crypto resource links
// --------------------------------------------------------------------- //

const COMMON_XRP_LINKS: Link[] = [
  { title: "XRPScan", href: "https://xrpscan.com/", why: "Block explorer + amendments + rich list" },
  { title: "XRP Rich List", href: "https://xrpscan.com/balances", why: "Top 10K XRP accounts" },
  { title: "Bithomp", href: "https://bithomp.com/", why: "Alternate XRPL explorer" },
  { title: "XRPL.org", href: "https://xrpl.org/", why: "Protocol docs + amendment specs" },
  { title: "Ripple Insights", href: "https://ripple.com/insights/", why: "Ripple press releases" },
  { title: "rwa.xyz XRPL", href: "https://app.rwa.xyz/networks/xrp-ledger", why: "XRPL tokenized RWA dashboard" },
  { title: "SoSoValue XRP ETF", href: "https://sosovalue.com/assets/etf/us-xrp-spot", why: "ETF flows" },
];

const CROSS_CRYPTO_LINKS: Link[] = [
  { title: "DeFiLlama", href: "https://defillama.com/", why: "TVL across every chain; cross-chain comparisons" },
  { title: "rwa.xyz", href: "https://app.rwa.xyz/", why: "Tokenized real-world assets across all chains" },
  { title: "Messari", href: "https://messari.io/", why: "Research shop with rigorous cited reports" },
  { title: "CoinGecko", href: "https://www.coingecko.com/", why: "Market data + supply metrics" },
  { title: "CoinMarketCap", href: "https://coinmarketcap.com/", why: "Market cap rankings + conversions" },
  { title: "SEC EDGAR", href: "https://www.sec.gov/edgar/search/", why: "ETF prospectuses + S-1 filings" },
  { title: "BIS publications", href: "https://www.bis.org/list/wppubls/index.htm", why: "Central bank research on tokenization" },
];

// --------------------------------------------------------------------- //
// Components
// --------------------------------------------------------------------- //

function TokenCard({ t }: { t: Token }) {
  return (
    <article className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3 mb-3">
        <div className="min-w-0">
          <h3 className="text-xl md:text-2xl font-bold tracking-tight text-emerald-100 break-words">
            {t.ticker}{" "}
            <span className="text-sm md:text-base font-normal text-zinc-500">— {t.name}</span>
          </h3>
          <p className="text-[11px] uppercase tracking-wider text-zinc-500 mt-1">
            {t.chain}
          </p>
        </div>
        {t.deeperLink && (
          <Link
            href={t.deeperLink.href}
            className="inline-flex items-center justify-center px-3 py-2 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-100 hover:bg-emerald-500/30 text-xs font-medium whitespace-nowrap self-start min-h-[36px]"
          >
            {t.deeperLink.label}
          </Link>
        )}
      </div>

      {/* Thesis */}
      <p className="text-sm text-zinc-200 leading-relaxed mb-3">
        <span className="text-[10px] uppercase tracking-widest text-emerald-400 mr-2">
          Thesis
        </span>
        {t.thesis}
      </p>

      {/* Why it matters */}
      <p className="text-[13px] text-zinc-400 leading-relaxed mb-4">
        <span className="text-[10px] uppercase tracking-widest text-zinc-500 mr-2">
          Why now
        </span>
        {t.whyItMatters}
      </p>

      {/* Integrations */}
      <div className="mb-4">
        <p className="text-[10px] uppercase tracking-widest text-emerald-400 mb-2">
          Key integrations
        </p>
        <ul className="space-y-1">
          {t.integrations.map((i) => (
            <li
              key={i}
              className="text-[13px] text-zinc-300 flex gap-2 leading-snug"
            >
              <span className="text-emerald-500 mt-0.5">•</span>
              <span>{i}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Links grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <LinkBlock label="Explorers" items={t.explorers} />
        <LinkBlock label="Foundation" items={t.foundations} />
        <LinkBlock label="Data" items={t.data} />
      </div>

      {/* Where to buy */}
      <div className="pt-3 border-t border-zinc-800">
        <p className="text-[11px] uppercase tracking-wider text-zinc-500 mb-1">
          Where to buy (US-regulated first, no affiliates)
        </p>
        <p className="text-[13px] text-zinc-300">{t.whereToBuy.join(" · ")}</p>
      </div>

      {/* Watch callout (currently used for the XRP × BlackRock honest tracker) */}
      {t.watch && <WatchCallout watch={t.watch} />}
    </article>
  );
}

function stateBadge(state: "confirmed" | "fake" | "speculation" | "indirect") {
  const map: Record<string, { label: string; cls: string }> = {
    confirmed: {
      label: "Confirmed",
      cls: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/40",
    },
    fake: {
      label: "FAKE / fabricated",
      cls: "bg-rose-500/15 text-rose-300 border border-rose-500/40",
    },
    speculation: {
      label: "Speculation",
      cls: "bg-amber-500/15 text-amber-300 border border-amber-500/40",
    },
    indirect: {
      label: "Indirect",
      cls: "bg-blue-500/15 text-blue-300 border border-blue-500/40",
    },
  };
  const { label, cls } = map[state];
  return (
    <span
      className={`inline-block text-[10px] uppercase tracking-wider px-2 py-0.5 rounded ${cls} whitespace-nowrap`}
    >
      {label}
    </span>
  );
}

function WatchCallout({ watch }: { watch: NonNullable<Token["watch"]> }) {
  return (
    <div className="mt-5 rounded-lg border border-amber-500/30 bg-amber-500/5 p-4 md:p-5">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-3">
        <h4 className="text-base font-semibold tracking-tight text-amber-100">
          🔭 {watch.title}
        </h4>
        <span className="text-[11px] uppercase tracking-wider text-amber-300 font-semibold self-start sm:self-auto">
          {watch.status}
        </span>
      </div>

      <ul className="space-y-3 mb-4">
        {watch.items.map((i) => (
          <li
            key={i.label}
            className="rounded border border-zinc-800 bg-zinc-950/60 p-3"
          >
            <div className="flex items-baseline justify-between gap-2 mb-1 flex-wrap">
              <p className="text-sm font-semibold text-zinc-100">{i.label}</p>
              {stateBadge(i.state)}
            </div>
            <p className="text-[12.5px] text-zinc-300 leading-snug">{i.detail}</p>
            {i.source && (
              <p className="text-[10px] text-zinc-500 italic mt-1">src: {i.source}</p>
            )}
          </li>
        ))}
      </ul>

      <div>
        <p className="text-[11px] uppercase tracking-widest text-amber-300 font-semibold mb-2">
          What would move this
        </p>
        <ul className="space-y-1">
          {watch.triggers.map((t) => (
            <li
              key={t}
              className="text-[12.5px] text-zinc-300 flex gap-2 leading-snug"
            >
              <span className="text-amber-400 mt-0.5">→</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function LinkBlock({ label, items }: { label: string; items: Link[] }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1.5">
        {label}
      </p>
      <ul className="space-y-1">
        {items.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-emerald-300 hover:text-emerald-200 underline underline-offset-2"
              title={l.why}
            >
              {l.title} ↗
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CommonLinks({ title, subtitle, items }: { title: string; subtitle: string; items: Link[] }) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-semibold tracking-tight mb-1">{title}</h2>
      <p className="text-sm text-zinc-400 mb-4">{subtitle}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {items.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-zinc-800 bg-zinc-900/40 hover:border-emerald-500/40 hover:bg-emerald-500/5 transition p-3 block"
          >
            <p className="text-sm font-semibold text-zinc-100">
              {l.title} <span className="text-emerald-400 text-xs">↗</span>
            </p>
            {l.why && (
              <p className="text-[11px] text-zinc-500 mt-0.5 leading-snug">{l.why}</p>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}

// --------------------------------------------------------------------- //
// Page
// --------------------------------------------------------------------- //

export default function UtilityHubPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pt-10 md:pt-16 pb-8 md:pb-10">
        <p className="text-xs uppercase tracking-widest text-emerald-400 mb-3">
          The Utility Token Hub · One-stop research
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-semibold tracking-tight mb-4 leading-tight">
          Every utility token worth watching —{" "}
          <span className="text-emerald-300">curated, not comprehensive</span>
        </h1>
        <p className="text-base md:text-xl text-zinc-300 leading-relaxed mb-6 max-w-3xl">
          One card per token. Plain-English thesis. The handful of institutional
          integrations that actually move the asset. Primary-source explorers,
          foundations, and data dashboards. No affiliate links, no price
          predictions, no anonymous-X-account recycled takes.
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          {TOKENS.map((t) => (
            <a
              key={t.ticker}
              href={`#${t.ticker.toLowerCase()}`}
              className="inline-flex items-center justify-center px-3 py-2 rounded-md bg-zinc-800 border border-zinc-700 text-zinc-200 hover:border-emerald-500/40 hover:text-emerald-200 text-xs font-semibold tabular-nums min-w-[44px] min-h-[36px]"
            >
              {t.ticker}
            </a>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <Link
            href="/xrpl"
            className="inline-flex items-center justify-center px-4 py-3 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-100 hover:bg-emerald-500/30 text-sm font-medium min-h-[44px]"
          >
            Live XRPL tracker →
          </Link>
          <Link
            href="/xrp-starter"
            className="inline-flex items-center justify-center px-4 py-3 rounded-md bg-zinc-800 border border-zinc-700 text-zinc-100 hover:bg-zinc-700 text-sm font-medium min-h-[44px]"
          >
            Honest XRP starter kit →
          </Link>
          <Link
            href="/sign-up?utm_source=utility-hub"
            className="inline-flex items-center justify-center px-4 py-3 rounded-md bg-zinc-800 border border-zinc-700 text-zinc-100 hover:bg-zinc-700 text-sm font-medium min-h-[44px]"
          >
            Get the weekly digest →
          </Link>
        </div>
      </section>

      {/* Common XRP/XRPL resource grid — fast bookmarks for the XRP-maxi reader */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pb-4">
        <CommonLinks
          title="XRP + XRPL — commonly visited"
          subtitle="The bookmarks that actually earn a spot on your browser's start page."
          items={COMMON_XRP_LINKS}
        />
      </section>

      {/* Cross-crypto data layer */}
      <section className="max-w-5xl mx-auto px-4 md:px-6">
        <CommonLinks
          title="Cross-chain data + research"
          subtitle="Primary data sources that work across every token on this page."
          items={CROSS_CRYPTO_LINKS}
        />
      </section>

      {/* Token cards */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pb-10">
        <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-1">
          Token cards
        </h2>
        <p className="text-sm text-zinc-500 mb-6">
          Each card is self-contained. Open the explorer / foundation / data
          link in a new tab to cross-check anything you&apos;re skeptical of.
        </p>
        <div className="space-y-6">
          {TOKENS.map((t) => (
            <div key={t.ticker} id={t.ticker.toLowerCase()} className="scroll-mt-16">
              <TokenCard t={t} />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-4 md:px-6 pb-10">
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-6 text-center">
          <h2 className="text-xl font-semibold tracking-tight mb-2">
            Want the live tracker for all of this?
          </h2>
          <p className="text-sm text-zinc-400 mb-5 leading-relaxed max-w-lg mx-auto">
            EverNorthstar&apos;s full dashboard covers every utility token above
            — rankings, zones, alerts, Smart Money holdings, position planner.
            Free tier gets the dashboard; Pro adds the brokerage sync +
            personalized planner.
          </p>
          <Link
            href="/sign-up?utm_source=utility-hub-footer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-100 hover:bg-emerald-500/30 text-sm font-medium"
          >
            Sign up free → get the dashboard
          </Link>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pb-16 text-[12px] text-zinc-500">
        <h3 className="text-sm uppercase tracking-wider text-zinc-400 mb-3">
          How we picked these
        </h3>
        <div className="space-y-3 leading-relaxed">
          <p>
            <strong className="text-zinc-300">Utility first.</strong>{" "}
            Each token on this page has a real, verifiable use case backed by
            institutional partners or a working product. We do not include pure
            memes, dog coins, or celebrity tokens on this page — they live in a
            different (and much smaller) sleeve.
          </p>
          <p>
            <strong className="text-zinc-300">No affiliate relationships.</strong>{" "}
            Exchange and wallet links are not referral links. &quot;Where to
            buy&quot; lists US-regulated venues first; non-US-regulated venues
            are included only where that&apos;s the primary liquidity venue (and
            flagged implicitly by not being named earlier in the list).
          </p>
          <p>
            <strong className="text-zinc-300">Not financial advice.</strong>{" "}
            EverNorthstar is a research publisher under the Lowe v. SEC
            publisher exemption. We are not a registered investment adviser or
            broker-dealer. Nothing here is a recommendation to buy or sell any
            token, exchange share, or ETF.
          </p>
          <p>
            <strong className="text-zinc-300">Help us improve this.</strong>{" "}
            Missing a utility token worth including? Email{" "}
            <a
              href="mailto:support@evernorthstar.app"
              className="text-zinc-400 hover:text-emerald-300 underline underline-offset-2"
            >
              support@evernorthstar.app
            </a>
            . We update the hub as the landscape changes.
          </p>
          <p className="pt-3 text-[11px] text-zinc-600">
            Published by EverNorthstar, a product of 5 Royals Investments Digital
            (Wyoming) and its Texas operating entity.
          </p>
        </div>
      </section>
    </main>
  );
}
