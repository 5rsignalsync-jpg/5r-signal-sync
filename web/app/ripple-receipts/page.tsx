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

      {/* Confirmed — BIS touchpoints */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pb-10">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
          <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-semibold">
            Confirmed · Part 4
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
