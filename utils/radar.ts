export type RadarStatus = "Now" | "Building" | "Watch";
export type RadarItem = {
  status: RadarStatus;
  title: string;
  summary: string;
  sources: { label: string; url: string }[];
};

export const RADAR_REVIEWED = "26 December 2026";

export const RADAR: RadarItem[] = [
  {
    status: "Now",
    title: "Tokenised deposits between large banks",
    summary:
      "DBS and Kinexys by J.P. Morgan launched 24/7 US dollar tokenised deposit transfers between the US and Singapore for institutional clients on 16 November 2026. The deposits remain bank liabilities.",
    sources: [
      { label: "The Block", url: "https://theblock.co/news/business/2026-11-16-dbs-jpmorgan-launch-tokenized-deposit-transfers-440854" },
      { label: "Stablecoin Insider", url: "https://stablecoininsider.org/dbs-kinexys-tokenized-deposit-transfers/" }
    ]
  },
  {
    status: "Now",
    title: "Sound practices for responsible AI adoption (FSB)",
    summary:
      "The Financial Stability Board has finalised sound practices to help financial institutions adopt AI responsibly. They are guidance, not rules, and a useful checklist for a governance review.",
    sources: [{ label: "FSB: AI and stablecoins work", url: "https://www.fsb.org/2026/10/fsb-chair-sets-out-fsb-work-on-ai-and-stablecoins/" }]
  },
  {
    status: "Now",
    title: "Model risk principles applied to AI (PRA SS1/23)",
    summary:
      "The PRA's five model risk principles have applied since 17 May 2024, and the PRA published an updated version on 23 April 2026. Treat AI and RAG systems as models within this framework.",
    sources: [{ label: "PRA SS1/23", url: "https://www.bankofengland.co.uk/prudential-regulation/publication/2023/may/model-risk-management-principles-for-banks-ss" }]
  },
  {
    status: "Building",
    title: "Cyber resilience expectations, including AI",
    summary:
      "The PRA, FCA and Bank of England published a consultation on cyber risk and resilience management on 19 November 2026, with additional material on AI and quantum that is not open for formal consultation. The consultation closes on 26 February 2027.",
    sources: [{ label: "Bank of England: CP17/26", url: "https://www.bankofengland.co.uk/prudential-regulation/publication/2026/november/cyber-risk-and-resilience-management-consultation-paper" }]
  },
  {
    status: "Building",
    title: "EU AI Act high-risk readiness",
    summary:
      "Regulation (EU) 2026/1744 sets 2 December 2027 for Annex III high-risk obligations and 2 August 2028 for Annex I. Inventory and classification work still pays off now.",
    sources: [{ label: "EUR-Lex: Regulation (EU) 2026/1744", url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng/xhtml" }]
  },
  {
    status: "Building",
    title: "US automated decision-making rules",
    summary:
      "Colorado's SB 26-189 was signed in May 2026 and replaces the automated decision-making provisions of its 2024 AI Act. The Attorney General's page says it goes into effect on 1 January 2027 and that final rules were filed on 9 December 2026. One law-firm note flagged possible delay from litigation, but the Attorney General's page states no delay.",
    sources: [{ label: "Colorado Attorney General", url: "https://coag.gov/resources/ai/" }]
  },
  {
    status: "Building",
    title: "Leaner EU supervisory reporting",
    summary:
      "The EBA proposes a net 53% cut in supervisory reporting data points, with the Commission expected to adopt in the first half of 2027. Feedback on technical package v4.4 is due on 1 February 2027, and the first revised reference date is 31 December 2027.",
    sources: [{ label: "EBA press release, 18 December 2026", url: "https://www.eba.europa.eu/publications-and-media/press-releases/eba-delivers-simpler-smarter-and-more-proportionate-reporting-requirements" }]
  },
  {
    status: "Building",
    title: "Controls for AI agents that act for customers",
    summary:
      "The New York DFS asked 26 questions on consumer-facing agentic AI, with responses due by 16 February 2027. HSBC has said it does not permit third-party AI agents to access customers' accounts or transact. Banks need a stance on delegated agents.",
    sources: [
      { label: "NYDFS industry letter, 3 December 2026", url: "https://www.dfs.ny.gov/industry-guidance/industry-letters/il20261203-Request-for-Information-Regarding-Consumer-Facing-Agentic-AI" },
      { label: "HSBC", url: "https://www.hsbc.com/ai-agents" }
    ]
  },
  {
    status: "Watch",
    title: "Tokenised fund shares",
    summary:
      "SEC staff said on 15 December 2026 that they would not recommend enforcement if the WisdomTree 500 Digital ETF tokenised shares trade as described. It is a staff view with no legal force, but dual-format shares raise custody and reconciliation questions.",
    sources: [{ label: "SEC staff letter", url: "https://www.sec.gov/rules-regulations/no-action-interpretive-exemptive-letters/division-investment-management-staff-no-action-interpretive-letters/wt-tok-etf-response-121526" }]
  },
  {
    status: "Watch",
    title: "Quantum risk and cryptography",
    summary:
      "UK regulators published effective practices on quantum computing risk alongside the cyber consultation, and they are not open for formal consultation. Worth a conversation with your security team about data with a long confidentiality life.",
    sources: [{ label: "Bank of England news", url: "https://www.bankofengland.co.uk/news/2026/november/cyber-resilience-guidance-consultation-and-ai-and-quantum-effective-practices" }]
  },
  {
    status: "Watch",
    title: "AI and fraud, and AI operational resilience",
    summary:
      "At its 16 to 17 November plenary the FSB discussed possible additional work, including on operational resilience and the link between AI and fraud. No decision is recorded on the page.",
    sources: [{ label: "FSB: priorities for 2027", url: "https://www.fsb.org/2026/11/fsb-sets-out-its-priorities-for-2027/" }]
  },
  {
    status: "Watch",
    title: "US bank capital rules",
    summary:
      "The Federal Reserve, OCC and FDIC issued final capital rules on 10 December 2026, completing the remaining Basel III components. They take effect on 1 January 2028, with transition periods for certain provisions. This entry was updated on 13 December 2026.",
    sources: [{ label: "Federal Reserve press release", url: "https://www.federalreserve.gov/newsevents/pressreleases/bcreg20261210a.htm" }]
  }
];
