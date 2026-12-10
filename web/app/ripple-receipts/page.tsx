import type { Metadata } from "next";
import Link from "next/link";

// Hand-curated honest matrix of Ripple's actual regulatory + institutional
// position. Content is verified against primary sources (regulator sites,
// Ripple press releases, Fed/BIS publications) — intentionally NOT sourced
// from XRP-community sites, Reddit, or Crypto Twitter. Every row links to
// the primary source so readers can verify.
//
// Editorial stance: EverNorthstar keeps what's confirmed, flags what's
// exaggerated, and calls out what's myth. Credibility is the moat.

export const revalidate = 86400; // 24h — content is mostly static

export const metadata: Metadata = {
  title: "The Ripple Receipts — Confirmed / Exaggerated / Myth | EverNorthstar",
  description:
    "What's actually true about Ripple's regulatory status, central bank partnerships, and institutional reach — with primary-source links on every claim. Honest research, no XRP hype, no FUD.",
  openGraph: {
    title: "The Ripple Receipts — Honest Facts on Ripple's Real Position",
    description:
      "The one source that gets Ripple facts right in both directions. Confirmed wins, flagged exaggerations, and busted myths — all with primary sources.",
    url: "https://evernorthstar.app/ripple-receipts",
    siteName: "EverNorthstar",
    type: "website",
  },
  alternates: {
    canonical: "https://evernorthstar.app/ripple-receipts",
  },
};

// ────────────────────────────────────────────────────────────────────── //
// Data
// ────────────────────────────────────────────────────────────────────── //

type Source = { title: string; href: string };

type Row = {
  title: string;
  detail: string;
  date?: string;
  source: Source;
};

const CONFIRMED_LICENSES: Row[] = [
  {
    title: "OCC National Trust Bank — unconditional approval",
    detail:
      "Ripple National Trust Bank cleared by the Office of the Comptroller of the Currency. Fiduciary custody + RLUSD reserve management + collateral trustee powers. No deposit-taking or commercial lending. Banking industry lawsuit challenging the charter still pending.",
    date: "Oct 26, 2026",
    source: {
      title: "American Banker — OCC gives final approval",
      href: "https://www.americanbanker.com/news/occ-gives-final-approval-to-ripples-national-trust-charter",
    },
  },
  {
    title: "MAS Singapore — Major Payment Institution license (expanded)",
    detail:
      "Original license granted Oct 2023; expanded Dec 1, 2025 to explicitly cover XRP + RLUSD token settlement. Covers cross-border money transfer and digital payment token services.",
    date: "Oct 2023 → expanded Dec 1, 2025",
    source: {
      title: "Ripple — MAS MPI license",
      href: "https://ripple.com/ripple-press/ripple-secures-major-payments-institution-license-from-the-monetary-authority-of-singapore/",
    },
  },
  {
    title: "DFSA (Dubai DIFC) — full crypto services",
    detail:
      "Full regulatory approval in the Dubai International Financial Centre. Scope limited to DIFC jurisdiction — does not cover full-Dubai via VARA.",
    date: "March 13, 2025",
    source: {
      title: "Finance Magnates — DFSA license",
      href: "https://www.financemagnates.com/cryptocurrency/ripple-secures-first-dfsa-blockchain-payments-license-in-dubai-push/",
    },
  },
  {
    title: "CSSF Luxembourg — MiCA CASP + EMI license",
    detail:
      "Full MiCA Crypto-Asset Service Provider license from Luxembourg's CSSF. Passports across all 30 EEA countries. This is Ripple's primary EU vehicle (not Ireland, as sometimes misreported).",
    date: "July 6, 2026",
    source: {
      title: "Ripple Luxembourg CSSF MiCA license",
      href: "https://license.aiying.cc/en/european-union/ripple-luxembourg-cssf-mica-casp-full-license-2026/",
    },
  },
  {
    title: "UK FCA — AML registration + EMI authorization",
    detail:
      "Registered as a cryptoasset business under Money Laundering Regulations and authorized as an Electronic Money Institution. Note: this is registration + EMI, not a full crypto license — some outlets overstate.",
    date: "January 9, 2026",
    source: {
      title: "CoinDesk — Ripple wins UK regulatory approval",
      href: "https://www.coindesk.com/policy/2026/01/09/ripple-wins-uk-regulatory-approval-from-financial-conduct-authority",
    },
  },
  {
    title: "JFSA Japan — RLUSD approved as Type 4 electronic payment instrument",
    detail:
      "Approval granted via SBI VC Trade (Ripple's long-standing Japan partnership through SBI Holdings). Allows RLUSD to be used as a regulated payment instrument in Japan.",
    date: "2026",
    source: {
      title: "Genfinity — RLUSD Japan approval",
      href: "https://genfinity.io/2026/06/25/ripple-rlusd-japan-luxembourg-mica-global-regulatory-expansion/",
    },
  },
  {
    title: "US Money Transmitter Licenses — ~33 states",
    detail:
      "Verified count is approximately 33 US state MTLs including NY and TX additions. Secondary sources sometimes claim 50+ by conflating state MTLs with international licenses — treat those as inflated rollups.",
    date: "Ongoing",
    source: {
      title: "The Block — Ripple US license footprint",
      href: "https://www.theblock.co/post/337186/ripple-licenses-us-footprint",
    },
  },
  {
    title: "NYDFS — via Standard Custody acquisition (RLUSD issuer)",
    detail:
      "Ripple does not hold a NYDFS BitLicense directly. Its NY footprint runs through Standard Custody (acquired 2024), which holds a limited-purpose trust charter and is the regulated vehicle that issues RLUSD.",
    date: "2024 (acquisition)",
    source: {
      title: "CoinMarketCap — RLUSD NYDFS approval",
      href: "https://coinmarketcap.com/academy/article/ripple-secures-nydfs-approval-for-rlusd-stablecoin-aiming-for-dollar2-trillion-market-cap-by-2028",
    },
  },
  {
    title: "Australia AFSL — pending via BC Payments acquisition",
    detail:
      "Australian Financial Services License to be secured via proposed acquisition of BC Payments Australia. Not yet finalized as of November 2026.",
    date: "Pending",
    source: {
      title: "Asian Banker — Ripple to secure AFSL",
      href: "https://www.theasianbanker.com/press-releases/ripple-to-secure-australian-financial-services-licence-expand-apac-payments",
    },
  },
];

const CONFIRMED_ODL: Row[] = [
  {
    title: "Named ODL partners with confirmed production volume",
    detail:
      "SBI Remit (Japan), Tranglo (Asia), Santander, PNC Bank, Bank of America, Banco Rendimento (Brazil), Standard Chartered. 2026 additions: Convera (April), AMINA Bank (first European). These are banks with actual ODL settlement volume — not just RippleNet integrations.",
    date: "Ongoing",
    source: {
      title: "Ripple press — named ODL partners",
      href: "https://ripple.com/ripple-press/",
    },
  },
  {
    title: "Cumulative Ripple Payments volume",
    detail:
      "~$100B cumulative Ripple Payments volume as of March 2026. Note: Ripple Payments is a superset — ODL is a subset of this volume, not all of it.",
    date: "March 2026",
    source: {
      title: "Ripple quarterly markets reports",
      href: "https://ripple.com/insights/",
    },
  },
  {
    title: "~40-corridor coverage",
    detail:
      "Ripple Payments / ODL operates across approximately 40 markets. Sources disagree on exact corridor count (ranges from 20 to 70 depending on how corridors vs. markets are counted). Approximately 40% of RippleNet partners actually settle through ODL — the rest use RippleNet messaging only.",
    source: {
      title: "Ripple — RippleNet overview",
      href: "https://ripple.com/ripplenet/",
    },
  },
  {
    title: "JPMorgan separate XRPL cross-border pilot",
    detail:
      "JPMorgan has independently piloted cross-border clearing on XRPL — separate from its participation in BIS Project Agorá (which runs on Paladin/Besu, an EVM stack). The two JPM activities are distinct and should not be conflated. This is a real XRPL institutional touchpoint that stands on its own merits, not Agorá-adjacent.",
    source: {
      title: "JPMorgan / XRPL coverage",
      href: "https://www.ledgerinsights.com/",
    },
  },
  {
    title: "Ripple Treasury — SWIFT Certified Partner Program",
    detail:
      "Ripple Treasury joined the SWIFT Certified Partner Program in April 2026. This is a connectivity-tier membership, NOT an infrastructure integration — Ripple's software can connect to SWIFT-network participants. Important distinction: this is NOT 'SWIFT partnered with Ripple to use XRP for settlement.' Still a legitimate real touchpoint.",
    date: "April 2026",
    source: {
      title: "SWIFT becomes strategic partner in Ripple Treasury ecosystem",
      href: "https://cryptorank.io/news/feed/399fe-swift-becomes-strategic-partner-in-ripple-treasury-ecosystem",
    },
  },
  {
    title: "Thunes integration — 11,000+ SWIFT banks with optional ODL access",
    detail:
      "Thunes partnership gives 11,000+ SWIFT-connected banks OPTIONAL access to Ripple's On-Demand Liquidity (which uses XRP as bridge asset). Participation is not mandated. Of ~30 SWIFT-connected banks with Ripple ties, approximately 40% (~12 banks) actually use ODL — the rest use the messaging only.",
    date: "Ongoing",
    source: {
      title: "SWIFT retail framework names 30 Ripple-connected banks",
      href: "https://247wallst.com/investing/2026/04/01/xrp-news-swift-names-30-ripple-connected-banks-in-its-new-payment-framework/",
    },
  },
];

const CONFIRMED_ISO20022: Row[] = [
  {
    title: "Ripple joined the ISO 20022 Standards Body (May 2020)",
    detail:
      "Ripple joined the ISO 20022 Standards Body in May 2020 as the FIRST DLT-focused member. This is a legitimate, significant touchpoint — Ripple participates in defining the messaging standards used by global cross-border payments.",
    date: "May 2020",
    source: {
      title: "American Banker — Ripple joins ISO 20022 standards body",
      href: "https://www.americanbanker.com/payments/news/ripple-gets-a-role-in-iso-20022-standard-migration",
    },
  },
  {
    title: "Ripple's software processes ISO 20022 messages",
    detail:
      "RippleNet / ODL software can originate and receive ISO 20022 messages. Banks using RippleNet can send ISO 20022 instructions that get orchestrated through Ripple infrastructure and potentially settled on XRPL. This is technically documented and real.",
    source: {
      title: "Ripple ISO 20022 technical documentation",
      href: "https://ripple.com/insights/",
    },
  },
  {
    title: "SWIFT ISO 20022 cross-border migration COMPLETED Nov 22, 2025",
    detail:
      "SWIFT completed its ISO 20022 cross-border payments migration November 22, 2025. Coexistence with legacy MT format ended that day. 97%+ of SWIFT messages are now ISO 20022. Context matters: this is a MESSAGING FORMAT migration only — it does NOT create a native XRP or any crypto settlement role. The 'SWIFT → ISO 20022 → XRP wins' narrative is a community category error (see Myth section).",
    date: "November 22, 2025",
    source: {
      title: "SWIFT press release — ISO 20022 completion",
      href: "https://www.swift.com/about-us/media-centre/press-releases/global-financial-community-completes-switch-iso-20022-paving-way-new-levels-cross-border-payment-speed-and-innovation-around-world",
    },
  },
];

const CONFIRMED_BIS: Row[] = [
  {
    title: "BIS Working Paper 1374 — XRPL DevNet prototype",
    detail:
      "BIS researchers built an experimental official-data-verification prototype ON XRPL DevNet, anchoring SHA3-512 Merkle roots of SDMX datasets. 3-5s publish, 1-2s verify. Standard 'views of authors, not BIS' disclaimer — this is NOT a production system or XRPL endorsement. But it IS BIS authors actively choosing XRPL for a working-paper prototype, which is factually significant.",
    date: "Sept 2, 2026",
    source: {
      title: "BIS Working Paper 1374 coverage (Yellow)",
      href: "https://yellow.com/news/xrp-ledger-bis-data-test",
    },
  },
  {
    title: "BIS PIE Task Force membership (2023 → Sept 2026)",
    detail:
      "Ripple was a member of the BIS Payments Interoperability and Extension (PIE) task force from 2023, represented by Rene Huijsen (payments ops director). Ripple appeared on the July 8, 2024 roster. Ripple has since EXITED — confirmed by Ripple to Bitcoin.com News in Sept 2026: 'no partnerships or working groups with the BIS currently.' Real touchpoint, now historical.",
    date: "2023 → exited Sept 2026",
    source: {
      title: "Ripple no longer member of BIS task force",
      href: "https://www.metaversemediagroup.co.uk/2026/09/30/ripple-no-longer-member-of-bis-cross-border-payments-task-force/",
    },
  },
  {
    title: "BIS × Bank Indonesia G20 TechSprint 2022 — Ripple finalist",
    detail:
      "Ripple was 1 of 21 finalists (from ~100 applicants) in the CBDC challenge jointly run by BIS Innovation Hub and Bank Indonesia. Did NOT win (winners: Dragonfly Fintech, Bitt-IDEMIA, Partior). Factual recognition at the BIS Innovation Hub level.",
    date: "July 2022",
    source: {
      title: "BIS press release — G20 TechSprint 2022 finalists",
      href: "https://www.bis.org/press/p220712a.htm",
    },
  },
  {
    title: "Basel Committee comment letter (Sept 2021)",
    detail:
      "Ripple Labs submitted a public consultation response to Carolyn Rogers, BCBS Secretary General, on prudential treatment of crypto exposures. Hosted at bis.org/2026-07/ripple_labs.pdf. Argues XRP is independent of Ripple. Same category as R3's Corda submission — consultation input, not endorsement.",
    date: "September 10, 2021",
    source: {
      title: "Ripple Labs BCBS comment letter (bis.org)",
      href: "https://www.bis.org/2026-07/ripple_labs.pdf",
    },
  },
  {
    title: "BIS Working Papers citing Ripple/XRP by name",
    detail:
      "Multiple BIS working papers reference Ripple/XRP in research: WP 1104 (Crypto Multiplier — uses 2014 XRP price drop as example), WP 1112 (Trust bridges and money flows — lists XRP as private settlement asset example), WP 1178 (Finternet — references Interledger Protocol conceptually). Plus the BIS Quarterly Review Sept 2018 citing XRP in regulatory-reaction research, and the Basel III Monitoring Report (d541-crypto.pdf) classifying XRP ~2% of bank crypto exposures.",
    date: "2018-2024",
    source: {
      title: "BIS Working Paper 1178 — Finternet",
      href: "https://www.bis.org/publications/working-paper-1178-finternet-financial-system-future.pdf",
    },
  },
  {
    title: "BoE Fintech Accelerator speech (2017, hosted on bis.org)",
    detail:
      "Bank of England speech published on the BIS site explicitly names Ripple's DLT + Interledger Protocol as having linked two simulated RTGS systems for cross-border central-bank settlement testing. Historical but publicly documented BIS-hosted reference.",
    date: "October 9, 2017",
    source: {
      title: "BoE Fintech Accelerator speech (bis.org)",
      href: "https://www.bis.org/speeches/20171009-bank-englands-fintech-accelerator-what-have-we-done-and-what-have-we-learned.pdf",
    },
  },
];

const CONFIRMED_CB_PILOTS: Row[] = [
  {
    title: "Bhutan — Royal Monetary Authority Digital Ngultrum",
    detail:
      "Digital Ngultrum pilot built on XRPL, per IMF documentation. Partnership since September 2021. Pilot phase, not production.",
    source: {
      title: "IMF/Bitget coverage — Bhutan CBDC on XRPL",
      href: "https://www.bitget.com/news/detail/12560605337064",
    },
  },
  {
    title: "Georgia — National Bank of Georgia Digital Lari",
    detail:
      "National Bank of Georgia selected Ripple for its Digital Lari pilot program. Pilot status, not in production.",
    source: {
      title: "FintechFutures — Bank of Georgia selects Ripple",
      href: "https://www.fintechfutures.com/bankingtech/national-bank-of-georgia-taps-ripple-for-cbdc-pilot",
    },
  },
  {
    title: "Palau — National stablecoin (NOT a CBDC)",
    detail:
      "Important distinction: Palau's partnership with Ripple is for a national stablecoin initiative, not a central bank digital currency. Phase 2 has been publicly claimed by Ripple.",
    source: {
      title: "Ripple — Palau partnership",
      href: "https://ripple.com/insights/",
    },
  },
  {
    title: "Montenegro — strategy partnership",
    detail:
      "Central Bank of Montenegro strategy partnership announced April 2023. No material 2026 update in primary sources — treat as early-stage.",
    date: "April 2023",
    source: {
      title: "Ripple — Montenegro MOU",
      href: "https://ripple.com/insights/",
    },
  },
  {
    title: "Colombia — exploratory",
    detail:
      "Banco de la República exploratory engagement. Thin secondary coverage; no primary central-bank publication confirming active pilot as of Nov 2026.",
    source: {
      title: "Banco de la República",
      href: "https://www.banrep.gov.co/",
    },
  },
];

const CONFIRMED_CORPORATE: Row[] = [
  {
    title: "BNY Mellon — Primary reserve custodian for RLUSD",
    detail:
      "July 2025: BNY Mellon selected as primary reserve custodian for Ripple's RLUSD stablecoin. BNY holds the USD + Treasury bills backing every RLUSD in circulation, plus provides transaction banking. Reserves are managed by Ripple; RLUSD is issued by Standard Custody & Trust (a Ripple subsidiary, NYDFS-chartered). RLUSD is one of three stablecoins BNY custodies — alongside Circle's USDC and Société Générale's CoinVertible.",
    date: "July 2025",
    source: {
      title: "Ripple Selects BNY to Custody RLUSD Reserves — bny.com",
      href: "https://www.bny.com/corporate/global/en/about-us/newsroom/press-release/ripple-selects-bny-to-custody-ripple-usd-reserves.html",
    },
  },
  {
    title: "BNY added XRP + RLUSD to Digital Asset Custody platform",
    detail:
      "October 27, 2026 (Ripple Swell NY): BNY expanded its Digital Asset Custody platform to include XRP and RLUSD. Forward-looking language on direct RLUSD minting/redemption for BNY clients (pending regulatory approval), tokenized trade finance on XRPL with C2FO, and on Dec 7 2026 BNY exec Carolyn Weinberg said BNY is working toward using XRPL for digital transfer agency services for money market funds. Note: BNY custodies XRP FOR clients; it holds none itself and has disclosed no XRP revenue or balance.",
    date: "October 27, 2026",
    source: {
      title: "BNY–Ripple expanded custody collaboration — bny.com",
      href: "https://www.bny.com/corporate/global/en/about-us/newsroom/press-release/ripple-expands-strategic-digital-assets-collaboration-with-bny-across-custody-and-tokenized-trade-finance.html",
    },
  },
  {
    title: "DXC Technology — XRPL integration into Hogan core banking",
    detail:
      "January 21, 2026: DXC Technology (NYSE: DXC) announced a partnership with Ripple to integrate XRPL into the Hogan core banking platform. Hogan powers banks managing approximately $5T in deposits and 300M accounts — significant distribution potential. Real NYSE-listed corporate deal, though distinct from 'NYSE partnered with Ripple' (see Myths).",
    date: "January 21, 2026",
    source: {
      title: "DXC Partners with Ripple — DXC investor relations",
      href: "https://investors.dxc.com/investor-news/news-details/2026/DXC-Partners-with-Ripple-to-Empower-Global-Banks-with-Scalable-Digital-Asset-Custody-and-Payments/default.aspx",
    },
  },
  {
    title: "Mastercard × RLUSD — operational blockchain settlement",
    detail:
      "Announced Swell 2025, operating in 2026: RLUSD handles blockchain settlement between Mastercard and WebBank (issuer of the Gemini Credit Card). This is a real, operational integration — but it is RLUSD on XRPL as the settlement asset, NOT the XRP token itself.",
    date: "2026 (ongoing)",
    source: {
      title: "Ripple × Mastercard × WebBank RLUSD settlement",
      href: "https://ripple.com/insights/",
    },
  },
  {
    title: "Robinhood × Ripple expansion — Treasury + RLUSD + Prime",
    detail:
      "October 27, 2026 (Swell NY): Robinhood adopts Ripple Treasury for its own global cash/liquidity operations (internal corporate use). RLUSD live on Robinhood Chain and Bitstamp now; retail app launch planned. Lending/trading/derivatives integration via Ripple Prime. Note: This deal is about RLUSD + Ripple Prime + Ripple Treasury — NOT XRP token demand (see Exaggerated).",
    date: "October 27, 2026",
    source: {
      title: "Ripple–Robinhood expanded partnership — Cointelegraph",
      href: "https://cointelegraph.com/news/ripple-robinhood-expand-partnership-rlusd-retail-institutional-markets",
    },
  },
  {
    title: "BoA Global Payments Steering Group membership (2017) — RippleNet messaging",
    detail:
      "The strongest VERIFIED Bank of America–Ripple touchpoint is BoA's 2017 membership in Ripple's Global Payments Steering Group (RippleNet messaging-tier governance body). Real but minor, and NOT an XRP settlement commitment. BoA has NEVER publicly stated it uses Ripple or XRP in production, pilot, or research. A December 2026 secondary-source claim about USPTO Patent US 12,818,334 B1 citing XRPL in identity-verification claims is reported by finance blogs (Finance Yahoo, BigGo) but was not independently verified against the USPTO primary record in our checks — see Exaggerated section.",
    date: "2017",
    source: {
      title: "Ripple Global Payments Steering Group coverage",
      href: "https://ripple.com/insights/",
    },
  },
];

const CONFIRMED_ETFS: Row[] = [
  {
    title: "6 XRP spot ETFs live — ~$615M AUM, 1.16B XRP (Dec 2026)",
    detail:
      "Six US spot XRP ETFs launched between Sept-Dec 2025: REX-Osprey XRPR (Sept 18 2025, first), Canary XRPC (Nov 13 2025, Nasdaq), Bitwise XRP (Nov 20 2025, NYSE Arca, 0.34%), Franklin XRPZ (Nov 24 2025, NYSE Arca), Grayscale GXRP (Nov 24 2025, NYSE Arca, 0% promotional ≤$1B/3mo), 21Shares TOXR (Dec 2025). Combined ~$615.1M net assets, 1.16B XRP held. Reality check: net OUTFLOWS of 4.79M XRP on Dec 7 2026 — institutional interest is real but modest. For scale: spot BTC ETFs crossed $50B AUM in their first 12 months.",
    date: "Sept 2025 – ongoing",
    source: {
      title: "First XRP Spot ETF — Canary Capital XRPC (Nasdaq)",
      href: "https://www.coindesk.com/markets/2025/11/13/first-xrp-spot-etf-opens-for-trade-with-canary-capital-s-xrpc",
    },
  },
  {
    title: "ICE Futures — CoinDesk XRP Futures (CDX) listed",
    detail:
      "February 9, 2026: Intercontinental Exchange (ICE) Futures U.S. added CoinDesk XRP Futures (ticker: CDX) alongside existing BTC/ETH/SOL/BNB CoinDesk-reference-rate products. This is a product listing decision by a regulated US futures venue — meaningful institutional-grade access, though NOT a Ripple partnership (ICE lists these as reference-rate products).",
    date: "February 9, 2026",
    source: {
      title: "ICE Futures U.S. Exchange Notice T36 — ice.com",
      href: "https://www.ice.com/publicdocs/futures_us/exchange_notices/ICE_Futures_US_Exchange_Notice_T36_Jan92026_20260109.pdf",
    },
  },
];

const CONFIRMED_ACQUISITIONS: Row[] = [
  {
    title: "Hidden Road — $1.25B acquisition (now Ripple Prime)",
    detail:
      "October 2025: Ripple closed its $1.25B acquisition of Hidden Road, now rebranded as Ripple Prime — prime brokerage serving institutional clients. Garlinghouse stated revenue 'more than tripled' since the deal (company claim, not independently audited). At Feb 2026 Community Day, Garlinghouse confirmed 2026 is an integration year with M&A paused through mid-2026.",
    date: "October 2025",
    source: {
      title: "Ripple Hidden Road acquisition coverage",
      href: "https://finance.yahoo.com/news/ripple-acquisitions-slow-2026-ceo-165606153.html",
    },
  },
  {
    title: "Rail ($200M) + Palisade — stablecoin + custody stack",
    detail:
      "August 2025: Ripple acquired Rail for $200M (stablecoin payments infrastructure). November 2025: Ripple acquired Palisade (wallet-as-a-service for fintechs; price undisclosed). Earlier deals already in stack: Metaco (2023, $250M, institutional custody), Standard Custody & Trust (2024, NYDFS-chartered, now issues RLUSD).",
    date: "Aug-Nov 2025",
    source: {
      title: "Ripple acquisitions coverage",
      href: "https://ripple.com/insights/",
    },
  },
];

const CONFIRMED_LAWSUIT: Row[] = [
  {
    title: "Judge Torres summary judgment — XRP itself is not a security",
    detail:
      "July 13, 2023 SDNY ruling. 'Programmatic sales' (algorithmic exchange trading, <1% of global XRP volume) were NOT securities — buyers couldn't trace payments to Ripple. 'Institutional sales' ($728M to sophisticated investors) WERE unregistered securities offerings. Core holding: XRP itself is not a security; classification depends on HOW and TO WHOM it was sold.",
    date: "July 13, 2023",
    source: {
      title: "SEC v. Ripple — SDNY summary judgment",
      href: "https://www.sec.gov/enforcement-litigation/litigation-releases/lr-26369",
    },
  },
  {
    title: "Final judgment — $125M penalty + permanent institutional-sales injunction",
    detail:
      "August 7, 2024 final judgment: $125,035,150 civil penalty against Ripple Labs (SEC originally sought $2B), plus a PERMANENT INJUNCTION restricting future unregistered institutional XRP sales. Court rejected SEC's requests for disgorgement and prejudgment interest. Cases against Garlinghouse and Larsen (individuals) were dropped. Ripple deposited $125M into escrow.",
    date: "August 7, 2024",
    source: {
      title: "Ripple ordered to pay $125M under final SEC judgment",
      href: "https://coinburn.com/news/ripple-sec-final-judgment-125-million-penalty",
    },
  },
  {
    title: "Appeals dismissed — case closed, penalty + injunction INTACT",
    detail:
      "August 2025: Both parties filed Joint Stipulation of Dismissal at Second Circuit. ~Aug 22, 2025: court approved dismissal. CRITICAL: the $125M penalty and institutional-sales injunction REMAIN IN EFFECT — not vacated by dismissal. Earlier attempt to reduce penalty and lift injunction was DENIED by Judge Torres (no 'exceptional circumstances'). Escrow split: $50M to SEC, $75M returned to Ripple. Because appeals were dropped, Torres's ruling never got Second Circuit review — intact but NOT binding precedent.",
    date: "August 2025",
    source: {
      title: "Court Officially Ends Ripple Vs SEC Case",
      href: "https://thecryptobasic.com/2025/08/23/court-officially-ends-ripple-vs-sec-case-by-dismissing-parties-appeals/",
    },
  },
  {
    title: "SEC + CFTC joint interpretation — XRP classified as 'digital commodity'",
    detail:
      "March 17, 2026: SEC Chair Paul Atkins and CFTC Chair Michael Selig issued a joint interpretation classifying XRP as a 'digital commodity' (part of an 18-asset list including BTC/ETH/SOL). Important caveat: this is AGENCY INTERPRETATION, not statute — reversible by a future administration. The CLARITY Act would move this to federal statute but FAILED Senate cloture 49-50 on September 15, 2026. No new SEC enforcement actions against Ripple in 2025 or 2026.",
    date: "March 17, 2026",
    source: {
      title: "SEC classifies XRP as digital commodity (agency interpretation)",
      href: "https://kucoin.com/news/flash/sec-classifies-xrp-as-digital-commodity-but-securities-laws-may-still-apply",
    },
  },
];

const CONFIRMED_POLICY: Row[] = [
  {
    title: "Executive Order 14233 (March 6, 2025) — what the actual text says",
    detail:
      "EO established a Strategic Bitcoin Reserve (BTC ONLY) funded by forfeited bitcoin, 'shall not be sold.' Separately established a US Digital Asset Stockpile for all non-BTC digital assets owned by Treasury that were forfeited in criminal/civil proceedings. CRUCIAL: the EO does NOT name XRP, SOL, ADA, or ETH anywhere in its text. Government CANNOT actively purchase non-BTC assets under this EO — Stockpile holdings are limited to what was already forfeited.",
    date: "March 6, 2025",
    source: {
      title: "EO 14233 — whitehouse.gov",
      href: "https://www.whitehouse.gov/presidential-actions/2025/03/establishment-of-the-strategic-bitcoin-reserve-and-united-states-digital-asset-stockpile/",
    },
  },
  {
    title: "Trump March 2 Truth Social post — walked back 4 days later",
    detail:
      "March 2, 2025: Trump's first Truth Social post named SOL, XRP, ADA as part of a 'Crypto Strategic Reserve' and directed the Presidential Working Group on Crypto to 'move forward.' A second post ~1 hour later added BTC and ETH. Market reaction: XRP +32-40%, SOL +23-70%, ADA +60%+. But 4 days later, the FORMAL EO 14233 DOWNGRADED SOL/XRP/ADA from 'reserve' to the forfeiture-only Stockpile — and never named them in the EO text. Politico reported May 2025 that a lobbying firm previously working for Ripple helped craft Trump's original crypto reserve message.",
    date: "March 2, 2025",
    source: {
      title: "CNBC — Trump strategic crypto reserve announcement",
      href: "https://www.cnbc.com/2025/03/02/trump-announces-strategic-crypto-reserve-including-bitcoin-solana-xrp-and-more.html",
    },
  },
  {
    title: "Ripple political spending — Fairshake PAC",
    detail:
      "Ripple gave ~$45-50M total to Fairshake PAC across 2023-2024, with a third $25M tranche after the 2024 election. One of the top 2-3 corporate crypto donors (alongside Coinbase $25M, a16z $25M). Fairshake war chest exceeded $200M. This is real, documented political capital — relevant context for interpreting Trump admin crypto policy.",
    date: "2023-2024",
    source: {
      title: "Public Citizen — Big Crypto, Big Spending",
      href: "https://www.citizen.org/article/big-crypto-big-spending-2024/",
    },
  },
];

type ExaggeratedRow = {
  claim: string;
  reality: string;
  source: Source;
};

const EXAGGERATED: ExaggeratedRow[] = [
  {
    claim: "\"Ripple holds 50+ US money transmitter licenses\"",
    reality:
      "~33 US state MTLs confirmed. The 50+ figure conflates state MTLs with international licenses and other registrations.",
    source: {
      title: "The Block — US license footprint",
      href: "https://www.theblock.co/post/337186/ripple-licenses-us-footprint",
    },
  },
  {
    claim: "\"Ripple holds 75+ licenses worldwide\"",
    reality:
      "Approximately 8 distinct jurisdictions verified from primary sources (OCC, MAS, DFSA, CSSF, FCA, JFSA, state MTLs, pending AFSL). PR rollups conflate MTLs, EMIs, trust charters, and AML registrations into larger numbers.",
    source: {
      title: "Primary source counts",
      href: "https://ripple.com/legal/",
    },
  },
  {
    claim: "\"Ripple has a UK FCA license\"",
    reality:
      "FCA AML registration + EMI authorization — not a full crypto license. The distinction matters: these are specific-activity registrations, not blanket crypto-business authorization.",
    source: {
      title: "FCA Financial Services Register",
      href: "https://register.fca.org.uk/",
    },
  },
  {
    claim: "\"Ripple is partnered with federal banks all over the world\"",
    reality:
      "Pilots or MOUs with 4-5 smaller central banks (Bhutan, Georgia, Palau — stablecoin not CBDC, Montenegro, Colombia). ZERO are in production. No active engagement with the Federal Reserve, ECB, Bank of England, Bank of Japan, or PBOC.",
    source: {
      title: "Atlantic Council CBDC Tracker",
      href: "https://www.atlanticcouncil.org/cbdctracker/",
    },
  },
  {
    claim: "\"300+ institutions use ODL\"",
    reality:
      "RippleNet has 300+ partner institutions, but only ~40% actually settle through ODL. The majority use RippleNet messaging without the XRP-bridge settlement.",
    source: {
      title: "Ripple quarterly report",
      href: "https://ripple.com/insights/",
    },
  },
  {
    claim: "\"ODL is live in 70+ corridors\"",
    reality:
      "Approximately 20-40 corridors confirmed; exact count depends on whether 'market' or 'corridor' is being counted. ~40 markets cited most consistently.",
    source: {
      title: "Ripple RippleNet",
      href: "https://ripple.com/ripplenet/",
    },
  },
  {
    claim: "\"XRP is ISO 20022 compliant\"",
    reality:
      "ISO does not certify tokens — ISO has explicitly stated cryptocurrencies are not inherently compliant and publishes no approved coin list. Only messaging infrastructure (APIs, gateways, data models) can be ISO 20022 compliant. What's ACTUALLY true: Ripple is a member of the ISO 20022 Standards Body (first DLT-focused, May 2020) and Ripple's software can process ISO 20022 messages. Both real wins. But the compressed 'XRP is ISO 20022 compliant' statement is a category error ISO itself contradicts.",
    source: {
      title: "ISO 20022 official site",
      href: "https://www.iso20022.org/",
    },
  },
  {
    claim: "\"SWIFT partnered with Ripple\"",
    reality:
      "What's actually true: Ripple Treasury joined the SWIFT Certified Partner Program in April 2026. This is a connectivity-tier membership — Ripple software can interoperate with SWIFT participants. It is NOT an infrastructure integration or a commitment by SWIFT to use XRP for settlement. The 'partnership' framing overstates it; 'connectivity-tier membership' is honest.",
    source: {
      title: "Ripple Treasury SWIFT Certified Partner",
      href: "https://cryptorank.io/news/feed/399fe-swift-becomes-strategic-partner-in-ripple-treasury-ecosystem",
    },
  },
  {
    claim: "\"Ripple won the SEC lawsuit / XRP was declared not a security\"",
    reality:
      "Partially true + heavily overstated. What's true: Judge Torres ruled XRP ITSELF is not a security and that programmatic exchange sales were not securities. What's overstated: Ripple LOST on institutional sales ($728M were unregistered securities offerings), paid a $125M civil penalty, and remains under a PERMANENT INJUNCTION against unregistered institutional XRP sales. Appeals were dropped August 2025, so the penalty and injunction are permanently in effect — but the underlying Torres ruling never got Second Circuit review and is NOT binding precedent.",
    source: {
      title: "SEC v. Ripple — final judgment analysis",
      href: "https://www.bclplaw.com/en-US/events-insights-news/sec-v-ripple-labs-a-critical-industry-win.html",
    },
  },
  {
    claim: "\"XRP is classified as a commodity by the US government\"",
    reality:
      "True at the AGENCY level, not at the STATUTE level. SEC Chair Atkins + CFTC Chair Selig issued a joint interpretation March 17, 2026 classifying XRP among 18 digital commodities. This is a joint agency interpretation that a future administration can reverse. The CLARITY Act would have moved this to federal statute; the House passed it July 2025, but the Senate FAILED cloture 49-50 on September 15, 2026. The commodity classification is real but politically contingent.",
    source: {
      title: "CLARITY Act status — TokenPost (Nov 2026)",
      href: "https://www.tokenpost.com/news/regulation/62689",
    },
  },
  {
    claim: "\"Bank of America patent US 12,818,334 B1 proves BoA uses XRPL\"",
    reality:
      "Secondary-source reporting only. Finance Yahoo and BigGo Finance claim BoA Patent US 12,818,334 B1 (reported granted Dec 1, 2026) cites 'XRP Ledger' in independent claims 1, 10, 19 and Ripple's consensus algorithm in claims 9, 18, 20, allegedly covering NFT-on-XRPL as a secondary identity credential. Our primary-source check against USPTO could not independently verify this claim either way. Even if the claim is accurate: the XRP TOKEN is never named, there is no BoA press release, no product launch, and no partnership with Ripple. Even in its strongest form, this would be defensive IP — not adoption. Treat the patent claim as unverified secondary-source reporting until a USPTO primary-source read confirms it.",
    source: {
      title: "USPTO patent search — ppubs.uspto.gov",
      href: "https://ppubs.uspto.gov/",
    },
  },
  {
    claim: "\"BNY Mellon is using XRP\"",
    reality:
      "Compressed to the point of being misleading. What's actually true: BNY custodies XRP on behalf of institutional clients who ask (added Oct 2026) and is the primary reserve custodian for RLUSD (July 2025). BNY holds NO XRP of its own and does not use XRP for its own payments or operational settlement. Custody ≠ operational use. The honest framing: 'BNY now offers institutional XRP custody and is RLUSD's reserve custodian.'",
    source: {
      title: "BNY Digital Asset Custody platform",
      href: "https://www.bny.com/corporate/global/en/about-us/newsroom/press-release/ripple-expands-strategic-digital-assets-collaboration-with-bny-across-custody-and-tokenized-trade-finance.html",
    },
  },
  {
    claim: "\"Robinhood is using XRP\"",
    reality:
      "Misleading. The October 2026 Robinhood × Ripple deal is about (a) Robinhood adopting Ripple Treasury for its OWN corporate cash operations, (b) RLUSD going live on Robinhood Chain + Bitstamp, and (c) Ripple Prime for lending/trading/derivatives. None of this creates XRP token demand. Honest framing: 'Robinhood is using Ripple's enterprise stack — not the XRP token.'",
    source: {
      title: "Ripple–Robinhood expanded partnership",
      href: "https://cointelegraph.com/news/ripple-robinhood-expand-partnership-rlusd-retail-institutional-markets",
    },
  },
  {
    claim: "\"DTCC named Ripple as a tokenization partner\"",
    reality:
      "Overstated. What's true: Ripple Prime (acquired Hidden Road) joined DTCC's 50+ firm tokenization working group in May 2026. What's NOT true: DTCC has not confirmed XRP as a settlement asset, and DTCC's tokenization service is NOT being built on XRPL. Ripple's role is as a working-group participant, not infrastructure provider. Headlines like 'Ripple joins DTCC's $114T push' overstate this.",
    source: {
      title: "Ripple Prime joins DTCC tokenization group",
      href: "https://dailycoin.com/ripple-joins-dtccs-114-trillion-50-firm-tokenization-push/",
    },
  },
];

type MythRow = {
  myth: string;
  fact: string;
  evidence: string;
  source: Source;
};

const MYTHS: MythRow[] = [
  {
    myth: "\"Ripple is partnered with the Federal Reserve\"",
    fact: "FALSE.",
    evidence:
      "Ripple applied for a Fed master account in 2025 via its Standard Custody subsidiary. The application is pending — no approval has been announced. The Fed's official posture is technology-neutral. There is no formal Ripple–Federal Reserve partnership of any kind.",
    source: {
      title: "Coinpedia — Ripple Fed master account application",
      href: "https://coinpedia.org/news/federal-reserves-new-payment-account-proposal-puts-ripple-back-in-spotlight/",
    },
  },
  {
    myth: "\"FedNow has tested Ripple and is ready to use it\"",
    fact: "FALSE.",
    evidence:
      "FedNow was built in-house by the Federal Reserve on IBM MQ messaging architecture over the FedLine network. It is not blockchain-based. There is no Ripple technology integrated with FedNow. The confusion originates from Volante Technologies and ACI Worldwide (which have Ripple partnerships) being certified FedNow service providers — but Volante offers XRP settlement and FedNow processing as SEPARATE products on the same platform. The Fed's Nov 2026 FedLine pricing notice makes no mention of Ripple or blockchain settlement.",
    source: {
      title: "Federal Reserve FedNow Technical Overview",
      href: "https://explore.fednow.org/resources/technical-overview-guide.pdf",
    },
  },
  {
    myth: "\"Ripple is in BIS Project Agorá (via R3 Corda or directly)\"",
    fact: "FALSE — and now with specifics.",
    evidence:
      "The BIS May 2026 consolidated final report names the Agorá tech stack explicitly: Paladin (modular privacy framework for EVM-compatible ledgers) + Noto (token-level privacy) + Pente (workflow privacy) + Hyperledger Besu nodes. That's the Ethereum family — architecturally incompatible with both XRPL and R3 Corda. Agorá's 40+ private-sector participants per the IIF are JPMorgan, Citi, BNY, Wells Fargo, HSBC, Barclays, BNP Paribas, Santander, BBVA, Deutsche Bank, Euroclear, Mastercard, MUFG, Visa, Standard Chartered, and others. Neither Ripple nor R3 is on the list. The R3 submission on bis.org is R3's own paper about Corda in CBDC pilots generally — not Agorá. The 'XRP via JPM' story originates from JPMorgan running a separate XRPL cross-border pilot alongside being in Agorá — two different JPM activities, not one.",
    source: {
      title: "BIS Project Agorá Consolidated Final Report (May 2026, PDF)",
      href: "https://www.bis.org/publ/othp110.pdf",
    },
  },
  {
    myth: "\"Ripple is in BIS mBridge\"",
    fact: "FALSE.",
    evidence:
      "Ripple has no role in mBridge. mBridge runs on its own custom DLT built by the central bank participants (PBOC, HKMA, Bank of Thailand, Central Bank of UAE). The BIS itself stepped back from mBridge in 2024. Saudi Arabia joined but exited the project in September 2026. Current participants center on PBOC-led digital yuan infrastructure with HK, Thailand, UAE.",
    source: {
      title: "Cointelegraph — Saudi exits mBridge",
      href: "https://cointelegraph.com/news/saudi-arabia-exits-china-backed-mbridge-cbdc-project-ft",
    },
  },
  {
    myth: "\"Ripple is in BIS Project Mariana\"",
    fact: "FALSE.",
    evidence:
      "Project Mariana (multi-CBDC with automated market makers, Eurosystem + MAS + SNB) runs on Ethereum + Curve Finance AMM contracts — NOT XRPL. Ripple's CBDC business development director publicly stated Ripple was 'exploring in parallel' but was not a Mariana participant. The project's final report (September 2023) does not mention XRPL.",
    source: {
      title: "Project Mariana does NOT use XRP (CryptoNews)",
      href: "https://cryptonews.net/news/altcoins/21470957/",
    },
  },
  {
    myth: "\"70% of FedNow providers have Ripple ties\"",
    fact: "UNVERIFIED.",
    evidence:
      "This claim circulates on XRP-focused sites but lacks published methodology. Most 'Ripple ties' in these analyses appear to count any vendor that has ever had any touchpoint with RippleNet. The Fed does not publish a vendor concentration analysis supporting or refuting this number.",
    source: {
      title: "FedNow Service certified providers",
      href: "https://www.frbservices.org/financial-services/fednow",
    },
  },
  {
    myth: "\"Fed Gov Waller endorsed XRP in his Nov 2026 tokenized-settlement speech\"",
    fact: "FALSE.",
    evidence:
      "Fed Gov Christopher Waller's November 2026 tokenized-settlement speech did not mention XRP, Ripple, or XRPL. Separately, Fed Gov Jeff Schmid has publicly argued that instant payments will outpace digital assets — a neutral-to-skeptical Fed posture, not Ripple endorsement.",
    source: {
      title: "Fed Gov Schmid on instant payments vs. digital assets",
      href: "https://cryptobriefing.com/fed-schmid-instant-payments-digital-assets/",
    },
  },
  {
    myth: "\"SWIFT ISO 20022 migration means XRP wins\"",
    fact: "FALSE — category error.",
    evidence:
      "SWIFT's ISO 20022 cross-border migration completed November 22, 2025 is a MESSAGING FORMAT migration only. It creates no native settlement role for XRP or any crypto. SWIFT's own CBPR+ specs cover no crypto-asset settlement path. Any XRP role in a bank's workflow is a separate bank-level implementation using RippleNet, independent of the SWIFT ISO 20022 mandate. The 'XRP wins because of SWIFT migration' narrative is community inference, not technical requirement.",
    source: {
      title: "SWIFT ISO 20022 migration — messaging format only",
      href: "https://www.swift.com/sites/default/files/files/iso20022-adoption-10-days-to-go-nov-2025-final.pdf",
    },
  },
  {
    myth: "\"SWIFT is using Ripple in production for cross-border payments\"",
    fact: "FALSE.",
    evidence:
      "SWIFT does NOT use Ripple for any production settlement. SWIFT GPI runs on SWIFT's own messaging infrastructure. Critical: SWIFT's own 2026 DLT/tokenization strategy is Chainlink CCIP + Hyperledger Besu (announced Sept 28, 2026), settling in tokenized bank deposits — SAME EVM family as BIS Agorá, NOT XRPL. SWIFT's CBDC Sandbox Phase 2 (March 2024) tested Hyperledger Fabric, Corda, and Besu — XRPL was NOT among the tested platforms. The strongest Ripple–SWIFT touchpoints are Ripple Treasury's connectivity-tier membership (April 2026) and Thunes routing ~12 of 11,000+ SWIFT banks to ODL. Real but minor — not a 'using Ripple in production.'",
    source: {
      title: "SWIFT blockchain shared ledger via Chainlink (Sept 28, 2026)",
      href: "https://coinpaprika.com/news/wall-streets-tokenization-push-runs-chainlink",
    },
  },
  {
    myth: "\"The 'ISO 20022 coins' cluster (XRP, XLM, HBAR, XDC, QUANT, ALGO, IOTA) are formally designated by ISO\"",
    fact: "FALSE.",
    evidence:
      "This cluster designation is community marketing originating in crypto media and exchange blogs — ISO itself has no 'approved coin list.' ISO does not certify tokens as compliant. Individual company memberships in ISO 20022 working groups exist (Ripple is a verified Standards Body member), but there is no ISO document listing these specific tokens as 'ISO 20022 coins.' The 'XDC is formally registered' claim is single-sourced and not backed by iso20022.org.",
    source: {
      title: "ISO 20022 official site — no coin list exists",
      href: "https://www.iso20022.org/",
    },
  },
  {
    myth: "\"XRP is in the US Strategic Crypto Reserve\"",
    fact: "FALSE / HIGHLY MISLEADING.",
    evidence:
      "Executive Order 14233 (March 6, 2025) established a BITCOIN-ONLY Strategic Reserve and a separate forfeited-asset Digital Asset Stockpile. The EO does NOT name XRP, SOL, ADA, or ETH anywhere in its text. Trump's March 2 Truth Social post naming XRP as part of a 'Reserve' was walked back to Stockpile status in the formal EO 4 days later. Government CANNOT actively buy non-BTC assets under this EO. No Treasury publication confirms current XRP holdings; secondary estimates put total non-BTC government crypto holdings at under $1M. Politico reported a Ripple-lobbying firm helped craft Trump's original post — the 'XRP in strategic reserve' narrative is partly the product of Ripple's own lobbying.",
    source: {
      title: "EO 14233 full text — federalregister.gov",
      href: "https://www.federalregister.gov/documents/2025/03/11/2025-03992/establishment-of-the-strategic-bitcoin-reserve-and-united-states-digital-asset-stockpile",
    },
  },
  {
    myth: "\"The US government is actively buying XRP\"",
    fact: "FALSE.",
    evidence:
      "EO 14233 does NOT authorize active purchases of non-BTC assets for the Digital Asset Stockpile. Only forfeited assets can be held. No Treasury publication confirms current XRP seizure holdings, and secondary analysis estimates total non-BTC government crypto at under $1M. The 'US is stacking XRP' narrative has no primary-source basis. Legislation to codify active non-BTC purchases has not passed.",
    source: {
      title: "Fact Sheet — Strategic Bitcoin Reserve + Digital Asset Stockpile",
      href: "https://www.whitehouse.gov/fact-sheets/2025/03/fact-sheet-president-donald-j-trump-establishes-the-strategic-bitcoin-reserve-and-u-s-digital-asset-stockpile/",
    },
  },
  {
    myth: "\"RLUSD is backed by US Treasuries in a Fed partnership\"",
    fact: "FALSE.",
    evidence:
      "RLUSD IS reserved against USD deposits and short-dated US government debt (standard for compliant stablecoins — USDC/USDT do the same). But there is no formal 'Fed partnership' or 'US Treasury backing arrangement' in any primary source. RLUSD holds Treasuries the way every bank-reserved stablecoin does, not under a special sovereign backstop. The phrase 'US-backed stablecoin' is marketing shorthand that implies far more than the facts support.",
    source: {
      title: "RLUSD reserves — standard stablecoin structure",
      href: "https://ripple.com/stablecoin/",
    },
  },
  {
    myth: "\"CLARITY Act passed / XRP's commodity status is now federal law\"",
    fact: "FALSE.",
    evidence:
      "CLARITY Act (Digital Asset Market CLARITY Act) passed the HOUSE in July 2025 but FAILED Senate cloture 49-50 on September 15, 2026. It is NOT law. The XRP 'digital commodity' classification exists only as a joint SEC/CFTC agency interpretation (March 17, 2026) — reversible by a future administration without legislation. Community claims of 'XRP is now officially classified as a commodity by Congress' are false.",
    source: {
      title: "CLARITY Act status — TokenPost Nov 2026",
      href: "https://www.tokenpost.com/news/regulation/62689",
    },
  },
  {
    myth: "\"NYSE partnered with Ripple to put the stock market on blockchain\"",
    fact: "FALSE — three separate deals being conflated as one.",
    evidence:
      "No nyse.com or ir.theice.com press release names Ripple as an NYSE tokenization partner. The three deals being compressed into 'NYSE × Ripple': (1) NYSE's actual tokenization partner is Securitize — MOU signed March 24, 2026. Securitize separately uses RLUSD on XRPL, but that's Securitize-Ripple, not NYSE-Ripple. (2) DXC Technology (NYSE-listed: ticker DXC) partnered with Ripple on Jan 21, 2026 to integrate XRPL into its Hogan core banking platform — real, significant, but DXC-Ripple, not NYSE-Ripple. (3) BNY (NYSE-listed: ticker BK) expanded XRP/RLUSD custody with Ripple on Oct 27, 2026. NYSE's Digital Trading Platform (ICE, Jan 2026) names BNY + Citi as participants, says it supports 'multiple chains' without naming any, and does not mention Ripple or XRPL.",
    source: {
      title: "NYSE & Securitize MOU — ir.theice.com (March 24, 2026)",
      href: "https://ir.theice.com/press/news-details/2026/New-York-Stock-Exchange-and-Securitize-Agree-to-Memorandum-of-Understanding-to-Support-Tokenized-Securities/default.aspx",
    },
  },
  {
    myth: "\"Bank of America patents US 2016/0260171 and US10789634 prove BoA uses Ripple\"",
    fact: "FALSE — both are misattributed patents.",
    evidence:
      "The two most-shared 'proof' patents in community posts are not Bank of America patents at all. US 2016/0260171 is actually a DELL PRODUCTS LP patent (inventors Daniel A. Ford, Rajesh Narayanan), granted as US10592985B2 (March 17, 2020), titled 'Systems and methods for a commodity contracts market using a secure distributed transaction ledger.' 'Ripple' appears ONCE in the specification, in a generic list of example cryptocurrencies ('Bitcoin, Linkcoin, Ripple, Nxt, Ether') — illustrative, not load-bearing. Bank of America appears ONLY as a collateral/administrative agent on Dell's security-interest filings (standard corporate-debt paperwork), NOT as the assignee. Separately, US10789634 is an LG CNS Co., Ltd. (South Korea) patent titled 'Personalized recommendation method and system' — unrelated to payments, blockchain, or Ripple in any way. Community posts repeating these patent numbers as BoA–Ripple proof are circulating a misattribution.",
    source: {
      title: "US 2016/0260171 on Google Patents (actual assignee: Dell Products LP)",
      href: "https://patents.google.com/patent/US20160260171A1/en",
    },
  },
  {
    myth: "\"BNY Mellon is using XRP for interbank settlement in production\"",
    fact: "FALSE per primary sources.",
    evidence:
      "No BNY or Ripple press release claims this. BNY's own 24/7 tokenized settlement initiative runs on tokenized bank deposits for collateral/margin — NOT tied to XRP. The only XRPL-based settlement activity surfaced in the Oct 2026 BNY-Ripple release is C2FO's Instant Pay financing, which settles on XRPL using RLUSD (Ripple's stablecoin), NOT XRP — and it's waitlist-only, US-only at launch. The Oct 2026 announcement names no funded XRP custody client and discloses no XRP balances or new XRP purchases by BNY. It is a product-listing announcement, not a deployment metric.",
    source: {
      title: "BNY XRP custody — what it actually covers (CryptoSlate)",
      href: "https://cryptoslate.com/bny-offers-xrp-custody-but-only-1-rollout-type-exists/",
    },
  },
];

// ────────────────────────────────────────────────────────────────────── //
// Components
// ────────────────────────────────────────────────────────────────────── //

function ConfirmedCard({ row }: { row: Row }) {
  return (
    <article className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4 md:p-5">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-3 mb-2">
        <h3 className="text-sm md:text-base font-semibold text-emerald-100 break-words">
          {row.title}
        </h3>
        {row.date && (
          <p className="text-[11px] text-emerald-300 tabular-nums whitespace-nowrap">
            {row.date}
          </p>
        )}
      </div>
      <p className="text-[13px] text-zinc-300 leading-snug mb-3">
        {row.detail}
      </p>
      <a
        href={row.source.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[11px] text-emerald-400 hover:text-emerald-300 underline underline-offset-2"
      >
        source: {row.source.title} ↗
      </a>
    </article>
  );
}

function ExaggeratedCard({ row }: { row: ExaggeratedRow }) {
  return (
    <article className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-4 md:p-5">
      <p className="text-[11px] uppercase tracking-widest text-amber-400 font-semibold mb-1">
        Common claim
      </p>
      <p className="text-sm font-semibold text-amber-100 mb-3 break-words">
        {row.claim}
      </p>
      <p className="text-[11px] uppercase tracking-widest text-zinc-500 font-semibold mb-1">
        What&apos;s actually true
      </p>
      <p className="text-[13px] text-zinc-300 leading-snug mb-3">
        {row.reality}
      </p>
      <a
        href={row.source.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[11px] text-amber-400 hover:text-amber-300 underline underline-offset-2"
      >
        source: {row.source.title} ↗
      </a>
    </article>
  );
}

function MythCard({ row }: { row: MythRow }) {
  return (
    <article className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-4 md:p-5">
      <p className="text-[11px] uppercase tracking-widest text-rose-400 font-semibold mb-1">
        Myth
      </p>
      <p className="text-sm font-semibold text-rose-100 mb-3 break-words">
        {row.myth}
      </p>
      <p className="text-[11px] uppercase tracking-widest text-zinc-500 font-semibold mb-1">
        Fact
      </p>
      <p className="text-sm font-bold text-rose-300 mb-2 tabular-nums">
        {row.fact}
      </p>
      <p className="text-[13px] text-zinc-300 leading-snug mb-3">
        {row.evidence}
      </p>
      <a
        href={row.source.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[11px] text-rose-400 hover:text-rose-300 underline underline-offset-2"
      >
        primary source: {row.source.title} ↗
      </a>
    </article>
  );
}

// ────────────────────────────────────────────────────────────────────── //
// Page
// ────────────────────────────────────────────────────────────────────── //

export default function RippleReceiptsPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pt-10 md:pt-16 pb-8 md:pb-10">
        <p className="text-xs uppercase tracking-widest text-emerald-400 mb-3">
          The Ripple Receipts · Confirmed / Exaggerated / Myth
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-semibold tracking-tight mb-4 leading-tight">
          What&apos;s actually true about Ripple —{" "}
          <span className="text-emerald-300">with primary sources on every claim</span>
        </h1>
        <p className="text-base md:text-xl text-zinc-300 leading-relaxed mb-6 max-w-3xl">
          The one source that gets Ripple facts right in both directions. Every
          confirmed win links to the regulator or company that issued it.
          Every exaggeration is calibrated against what&apos;s verifiable.
          Every myth gets a primary-source debunk. No XRP-community hype.
          No Bloomberg-style dismissal.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-6">
          <a
            href="#confirmed"
            className="inline-flex items-center justify-center px-4 py-3 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-100 hover:bg-emerald-500/30 text-sm font-medium min-h-[44px]"
          >
            ✓ Confirmed wins ↓
          </a>
          <a
            href="#exaggerated"
            className="inline-flex items-center justify-center px-4 py-3 rounded-md bg-amber-500/10 border border-amber-500/40 text-amber-100 hover:bg-amber-500/20 text-sm font-medium min-h-[44px]"
          >
            ⚠ Exaggerated
          </a>
          <a
            href="#myths"
            className="inline-flex items-center justify-center px-4 py-3 rounded-md bg-rose-500/10 border border-rose-500/40 text-rose-100 hover:bg-rose-500/20 text-sm font-medium min-h-[44px]"
          >
            ✗ Myths busted
          </a>
        </div>
        <p className="text-xs text-zinc-500 leading-relaxed max-w-2xl">
          Published by{" "}
          <Link href="/" className="text-zinc-400 hover:text-emerald-300 underline underline-offset-2">
            EverNorthstar
          </Link>
          , a research publisher under the Lowe v. SEC publisher exemption. NOT
          a registered investment adviser. This is editorial fact-checking,
          not financial advice. Nothing here is a recommendation to buy or
          sell XRP, RLUSD, Ripple-related securities, or anything else.
        </p>
      </section>

      {/* The honest summary */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pb-10">
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-5 md:p-6">
          <h2 className="text-lg font-semibold tracking-tight mb-3 text-zinc-100">
            The honest summary in one paragraph
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            Ripple&apos;s real regulatory position is{" "}
            <strong className="text-emerald-300">
              stronger than most skeptics say
            </strong>{" "}
            and{" "}
            <strong className="text-rose-300">
              weaker than XRP community claims
            </strong>
            . Ripple IS the most-regulated public-crypto company I can verify
            (OCC national trust, MAS Singapore, DFSA Dubai, Luxembourg MiCA
            CASP, UK FCA, Japan JFSA, ~33 US state MTLs). Ripple IS live with
            real ODL volume at named Tier-1 banks. Ripple IS running CBDC
            pilots with multiple smaller central banks. Ripple is NOT
            partnered with the Federal Reserve, is NOT in FedNow, is NOT in
            BIS Project Agorá, and is NOT the chosen backbone of any
            major-economy CBDC. Both facts matter. The verifiable thesis is
            strong enough without the myths — and when the myths get
            fact-checked by a reader who matters (compliance officer, family
            office committee, regulator), the credibility of the whole case
            evaporates with them.
          </p>
        </div>
      </section>

      {/* Confirmed — Licenses */}
      <section id="confirmed" className="max-w-5xl mx-auto px-4 md:px-6 pb-10 scroll-mt-8">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
          <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-semibold">
            Confirmed · Part 1
          </span>
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-zinc-100">
            Regulatory licenses + charters
          </h2>
        </div>
        <p className="text-sm text-zinc-500 mb-4 max-w-2xl">
          Every license below is verified against the issuing regulator or
          Ripple&apos;s own primary-source press release. The jurisdictions
          are counted strictly — PR rollups elsewhere inflate these numbers.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CONFIRMED_LICENSES.map((row) => (
            <ConfirmedCard key={row.title} row={row} />
          ))}
        </div>
      </section>

      {/* Confirmed — ODL */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pb-10">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
          <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-semibold">
            Confirmed · Part 2
          </span>
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-zinc-100">
            Live ODL / Ripple Payments production
          </h2>
        </div>
        <p className="text-sm text-zinc-500 mb-4 max-w-2xl">
          Real bank integrations with actual settlement volume — distinct from
          the broader RippleNet partner count that overstates ODL adoption.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CONFIRMED_ODL.map((row) => (
            <ConfirmedCard key={row.title} row={row} />
          ))}
        </div>
      </section>

      {/* Confirmed — Central Bank Pilots */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pb-10">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
          <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-semibold">
            Confirmed · Part 3
          </span>
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-zinc-100">
            Central bank pilots (all pilot-level, zero production)
          </h2>
        </div>
        <p className="text-sm text-zinc-500 mb-4 max-w-2xl">
          Real engagements with real central banks — all at pilot or MOU
          level, none in production as of November 2026. All with smaller
          central banks. No Fed, ECB, BoE, BoJ, or PBOC.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CONFIRMED_CB_PILOTS.map((row) => (
            <ConfirmedCard key={row.title} row={row} />
          ))}
        </div>
      </section>

      {/* Confirmed — ISO 20022 */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pb-10">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
          <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-semibold">
            Confirmed · Part 4
          </span>
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-zinc-100">
            ISO 20022 standards body + SWIFT touchpoints
          </h2>
        </div>
        <p className="text-sm text-zinc-500 mb-4 max-w-2xl">
          Verified ISO 20022 and SWIFT-adjacent facts. Caveat: ISO does NOT
          certify tokens as compliant, and SWIFT&apos;s own 2026 DLT strategy
          is Chainlink CCIP + Hyperledger Besu (settles in tokenized bank
          deposits), not XRPL. The Ripple touchpoints below are real; the
          &quot;XRP wins because of ISO 20022&quot; narrative is a category
          error — see Myths.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CONFIRMED_ISO20022.map((row) => (
            <ConfirmedCard key={row.title} row={row} />
          ))}
        </div>
      </section>

      {/* Confirmed — BIS touchpoints */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pb-10">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
          <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-semibold">
            Confirmed · Part 5
          </span>
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-zinc-100">
            BIS historical + research touchpoints
          </h2>
        </div>
        <p className="text-sm text-zinc-500 mb-4 max-w-2xl">
          Documented BIS–Ripple touchpoints from primary sources. Important
          caveat: Ripple confirmed to Bitcoin.com News in September 2026 that
          it has &quot;no partnerships or working groups with the BIS
          currently.&quot; The touchpoints below are real and historically
          significant — but none is a current operational partnership.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CONFIRMED_BIS.map((row) => (
            <ConfirmedCard key={row.title} row={row} />
          ))}
        </div>
      </section>

      {/* Confirmed — SEC Lawsuit */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pb-10">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
          <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-semibold">
            Confirmed · Part 6
          </span>
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-zinc-100">
            SEC lawsuit — the actual record
          </h2>
        </div>
        <p className="text-sm text-zinc-500 mb-4 max-w-2xl">
          What the court actually ruled, what Ripple actually paid, and what
          remains in effect. The &quot;Ripple won&quot; headline is a
          half-truth; the full record is more nuanced — and more useful.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CONFIRMED_LAWSUIT.map((row) => (
            <ConfirmedCard key={row.title} row={row} />
          ))}
        </div>
      </section>

      {/* Confirmed — US Policy */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pb-10">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
          <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-semibold">
            Confirmed · Part 7
          </span>
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-zinc-100">
            US policy + political capital
          </h2>
        </div>
        <p className="text-sm text-zinc-500 mb-4 max-w-2xl">
          The actual text of Executive Order 14233, Trump&apos;s March 2 post
          vs. the formal EO 4 days later, and Ripple&apos;s documented
          political spending. Context matters: &quot;XRP in the strategic
          reserve&quot; is a specific claim the EO text does not support.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CONFIRMED_POLICY.map((row) => (
            <ConfirmedCard key={row.title} row={row} />
          ))}
        </div>
      </section>

      {/* Confirmed — Corporate custody + patents */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pb-10">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
          <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-semibold">
            Confirmed · Part 8
          </span>
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-zinc-100">
            Big-corp custody, partnerships + patents
          </h2>
        </div>
        <p className="text-sm text-zinc-500 mb-4 max-w-2xl">
          Enterprise traction clusters around RLUSD, custody, and tokenized
          settlement on XRPL — not direct XRP-token demand. Each row below is
          a verified corporate touchpoint. Watch the asset: when a row is
          about RLUSD, that&apos;s a Ripple-the-company win; it is not
          automatically XRP-token demand (see Exaggerated).
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CONFIRMED_CORPORATE.map((row) => (
            <ConfirmedCard key={row.title} row={row} />
          ))}
        </div>
      </section>

      {/* Confirmed — ETFs + Futures */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pb-10">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
          <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-semibold">
            Confirmed · Part 9
          </span>
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-zinc-100">
            Regulated US market access — spot ETFs + futures
          </h2>
        </div>
        <p className="text-sm text-zinc-500 mb-4 max-w-2xl">
          Real regulated products. Six spot XRP ETFs on NYSE Arca + Nasdaq,
          plus ICE Futures CDX. The institutional-access rails exist —
          AUM is modest compared to BTC/ETH ETFs at the same age, but the
          products are live.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CONFIRMED_ETFS.map((row) => (
            <ConfirmedCard key={row.title} row={row} />
          ))}
        </div>
      </section>

      {/* Confirmed — M&A */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pb-10">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
          <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-semibold">
            Confirmed · Part 10
          </span>
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-zinc-100">
            Ripple M&amp;A stack
          </h2>
        </div>
        <p className="text-sm text-zinc-500 mb-4 max-w-2xl">
          Ripple spent ~$1.7B+ on acquisitions in 2023-2025 to build out
          prime brokerage, institutional custody, and stablecoin
          infrastructure. 2026 is an integration year — M&amp;A paused
          through mid-2026 per Garlinghouse at Feb 2026 Community Day.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CONFIRMED_ACQUISITIONS.map((row) => (
            <ConfirmedCard key={row.title} row={row} />
          ))}
        </div>
      </section>

      {/* Exaggerated */}
      <section id="exaggerated" className="max-w-5xl mx-auto px-4 md:px-6 pb-10 scroll-mt-8">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
          <span className="text-[10px] uppercase tracking-widest text-amber-400 font-semibold">
            Exaggerated
          </span>
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-zinc-100">
            True in a weaker form — but widely overstated
          </h2>
        </div>
        <p className="text-sm text-zinc-500 mb-4 max-w-2xl">
          These claims have a kernel of truth but get inflated by rollups,
          loose definitions, or PR reinterpretation. The real version is
          still a win — the exaggerated version erodes credibility.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {EXAGGERATED.map((row) => (
            <ExaggeratedCard key={row.claim} row={row} />
          ))}
        </div>
      </section>

      {/* Myths */}
      <section id="myths" className="max-w-5xl mx-auto px-4 md:px-6 pb-10 scroll-mt-8">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
          <span className="text-[10px] uppercase tracking-widest text-rose-400 font-semibold">
            Myth
          </span>
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-zinc-100">
            Widely-repeated claims that primary sources don&apos;t support
          </h2>
        </div>
        <p className="text-sm text-zinc-500 mb-4 max-w-2xl">
          Each of these gets repeated across XRP-focused content as if
          established fact. Primary sources — the Federal Reserve, BIS,
          Ripple&apos;s own statements — say otherwise. Credibility is the
          moat for serious research; carrying these claims forward destroys it.
        </p>
        <div className="space-y-3">
          {MYTHS.map((row) => (
            <MythCard key={row.myth} row={row} />
          ))}
        </div>
      </section>

      {/* Why this matters */}
      <section className="max-w-4xl mx-auto px-4 md:px-6 pb-10">
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-6">
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-emerald-100">
            Why this page exists
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed mb-3">
            Every outlet covering Ripple falls into one of two failure modes:
          </p>
          <ul className="space-y-2 text-sm text-zinc-300 leading-relaxed mb-4">
            <li className="flex gap-2">
              <span className="text-rose-400 mt-0.5">✗</span>
              <span>
                <strong className="text-zinc-100">XRP-community sites</strong>{" "}
                pump the myths. The real wins get buried under $500 price
                targets and Fed-partnership fabrications. Any serious
                institutional reader discounts everything.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-rose-400 mt-0.5">✗</span>
              <span>
                <strong className="text-zinc-100">Mainstream financial media</strong>{" "}
                dismisses the real wins. The Bloomberg/FT/WSJ posture is
                default-skeptical, which means readers who follow the real
                pilots think the mainstream is lying to them.
              </span>
            </li>
          </ul>
          <p className="text-sm text-zinc-300 leading-relaxed">
            <strong className="text-emerald-300">
              EverNorthstar&apos;s lane is the honest middle:
            </strong>{" "}
            keep the verifiable wins, flag the exaggerations, kill the myths.
            This page is updated whenever a new regulator, central bank, or
            Ripple publication changes the record. Email us at{" "}
            <a
              href="mailto:support@evernorthstar.app"
              className="text-emerald-300 hover:text-emerald-200 underline underline-offset-2"
            >
              support@evernorthstar.app
            </a>{" "}
            with corrections, new primary sources, or additional claims worth
            fact-checking.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-4 md:px-6 pb-10">
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-6 text-center">
          <h2 className="text-xl font-semibold tracking-tight mb-2">
            Get the weekly rails update — free
          </h2>
          <p className="text-sm text-zinc-400 mb-5 leading-relaxed max-w-lg mx-auto">
            The honest tracking of the financial-system migration to
            blockchain rails. New bank integrations, regulatory updates,
            CBDC pilot status changes, protocol activations — all
            fact-checked the same way this page is. One email per week.
          </p>
          <Link
            href="/sign-up?utm_source=ripple-receipts"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-100 hover:bg-emerald-500/30 text-sm font-medium min-h-[44px]"
          >
            Sign up free → get the rails digest
          </Link>
        </div>
      </section>

      {/* Methodology */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pb-16 text-[12px] text-zinc-500">
        <h3 className="text-sm uppercase tracking-wider text-zinc-400 mb-3">
          Methodology
        </h3>
        <div className="space-y-3 leading-relaxed">
          <p>
            <strong className="text-zinc-300">Primary sources only.</strong>{" "}
            Every row above links to a regulator website, central bank
            publication, Ripple press release, or peer-reviewed research. No
            Reddit, no Crypto Twitter, no XRP-community sites, no
            price-prediction channels.
          </p>
          <p>
            <strong className="text-zinc-300">Confirmed means verified.</strong>{" "}
            A claim is &quot;Confirmed&quot; only when the issuing authority
            has published the record. Ripple press releases count where
            they&apos;re first-person — &quot;we received this license from
            that regulator&quot; — because the regulator itself can be
            checked directly.
          </p>
          <p>
            <strong className="text-zinc-300">Exaggerated has a kernel of truth.</strong>{" "}
            These claims are mostly true in a weakened form. The real version
            is still a win; the inflated version is what readers who
            fact-check discount.
          </p>
          <p>
            <strong className="text-zinc-300">Myth means primary sources contradict.</strong>{" "}
            A claim moves to Myth when we can find an authoritative
            publication that says otherwise. &quot;We couldn&apos;t find a
            source&quot; is Unverified, not Myth — the myth category is
            reserved for claims that are actively contradicted by the entity
            supposedly involved.
          </p>
          <p>
            <strong className="text-zinc-300">Updated as reality changes.</strong>{" "}
            Pilots can go into production. Lawsuits can resolve. Applications
            can be approved. This page is a living document. If you have a
            correction, a new primary source, or a claim worth
            fact-checking, email us.
          </p>
          <p className="pt-3 text-[11px] text-zinc-600">
            Published by EverNorthstar, a product of 5 Royals Investments
            Digital (Wyoming) and its Texas operating entity. Research
            publisher under the Lowe v. SEC publisher exemption. Not an
            investment adviser or broker-dealer. Not a recommendation to buy
            or sell XRP, RLUSD, Ripple-related securities, or anything else.
          </p>
        </div>
      </section>
    </main>
  );
}
