export type CalendarEntry = {
  date: string; // display
  sort: string; // ISO for ordering
  area: string;
  text: string;
  status: "Consultation" | "Proposal" | "Final" | "Expected";
  note?: string;
  source: { label: string; url: string };
};

export const CALENDAR_REVIEWED = "23 December 2026";

export const CALENDAR: CalendarEntry[] = [
  {
    date: "24 December 2026", sort: "2026-12-24", area: "UK, FCA",
    status: "Consultation",
    text: "Comments close on CP26/38, proposed updates to the Financial Crime Guide.",
    source: { label: "FCA: CP26/38", url: "https://www.fca.org.uk/publications/consultation-papers/cp26-38-financial-crime-guide-updates" }
  },
  {
    date: "1 January 2027", sort: "2027-01-01", area: "UK, PRA",
    status: "Final",
    text: "Basel 3.1 rules take effect. The internal model approach for market risk follows on 1 January 2028.",
    source: { label: "Bank of England: PS1/26", url: "https://www.bankofengland.co.uk/prudential-regulation/publication/2026/january/implementation-of-the-basel-3-1-final-rules-policy-statement" }
  },
  {
    date: "1 January 2027", sort: "2027-01-01", area: "US, Colorado",
    status: "Final",
    text: "Key duties under SB 26-189 on automated decision-making technology begin, including developer documentation.",
    note: "The act was signed on 14 May 2026. One law-firm note says pending litigation could delay these dates; this is not confirmed on an official page.",
    source: { label: "Colorado General Assembly: SB26-189", url: "https://leg.colorado.gov/bills/sb26-189" }
  },
  {
    date: "19 January 2027", sort: "2027-01-19", area: "US, FinCEN",
    status: "Proposal",
    text: "Comments due on the proposed customer due diligence rule.",
    source: { label: "Federal Register", url: "https://www.federalregister.gov/documents/2026/11/19/2026-23614/customer-due-diligence-requirements-for-covered-financial-institutions" }
  },
  {
    date: "22 January 2027", sort: "2027-01-22", area: "UK, PRA and FCA",
    status: "Consultation",
    text: "Comments close on the Senior Managers and Certification Regime Phase 2 consultations (PRA CP14/26 and FCA CP26/37).",
    source: { label: "Bank of England: CP14/26", url: "https://www.bankofengland.co.uk/prudential-regulation/publication/2026/october/review-of-the-smcr-phase-two-consultation-paper" }
  },
  {
    date: "1 February 2027", sort: "2027-02-01", area: "EU, EBA",
    status: "Consultation",
    text: "Feedback due on technical package v4.4 for the revised supervisory reporting framework.",
    source: { label: "EBA press release, 18 December 2026", url: "https://www.eba.europa.eu/publications-and-media/press-releases/eba-delivers-simpler-smarter-and-more-proportionate-reporting-requirements" }
  },
  {
    date: "16 February 2027", sort: "2027-02-16", area: "US, New York DFS",
    status: "Consultation",
    text: "Responses due on the request for information on consumer-facing agentic AI.",
    source: { label: "NYDFS industry letter, 3 December 2026", url: "https://www.dfs.ny.gov/industry-guidance/industry-letters/il20261203-Request-for-Information-Regarding-Consumer-Facing-Agentic-AI" }
  },
  {
    date: "18 February 2027", sort: "2027-02-18", area: "UK, PRA",
    status: "Consultation",
    text: "Responses due on CP16/26, proposed changes to the PRA's O-SII buffer statement of policy.",
    source: { label: "Bank of England: CP16/26", url: "https://www.bankofengland.co.uk/prudential-regulation/publication/2026/november/clarifying-the-pra-approach-to-the-implementation-of-the-o-sii-buffer-consultation-paper" }
  },
  {
    date: "26 February 2027", sort: "2027-02-26", area: "UK, PRA, FCA and Bank of England",
    status: "Consultation",
    text: "Joint consultation on cyber risk and resilience management (CP17/26, GC26/9) closes.",
    source: { label: "Bank of England: CP17/26", url: "https://www.bankofengland.co.uk/prudential-regulation/publication/2026/november/cyber-risk-and-resilience-management-consultation-paper" }
  },
  {
    date: "19 March 2027", sort: "2027-03-19", area: "EU, AMLA",
    status: "Consultation",
    text: "Responses due, by 23:59 CET, on the draft guidelines on money laundering and terrorist financing risk factors.",
    source: { label: "AMLA consultation", url: "https://www.amla.europa.eu/policy/public-consultations/consultation-draft-guidelines-risk-factors_en" }
  },
  {
    date: "First half of 2027", sort: "2027-06-30", area: "EU, Commission",
    status: "Expected",
    text: "Commission expected to adopt the revised supervisory reporting ITS. First revised reference date is 31 December 2027.",
    source: { label: "EBA press release, 18 December 2026", url: "https://www.eba.europa.eu/publications-and-media/press-releases/eba-delivers-simpler-smarter-and-more-proportionate-reporting-requirements" }
  },
  {
    date: "First half of 2027", sort: "2027-06-30", area: "UK, FCA",
    status: "Expected",
    text: "Final cyber risk and resilience guidance expected, as a joint PRA and Bank of England supervisory statement and FCA finalised guidance.",
    source: { label: "FCA: GC26/9", url: "https://www.fca.org.uk/publications/guidance-consultations/gc26-9-cyber-risk-resilience-management" }
  },
  {
    date: "2 December 2027", sort: "2027-12-02", area: "EU AI Act",
    status: "Final",
    text: "Obligations for high-risk AI systems listed in Annex III apply.",
    source: { label: "EUR-Lex: Regulation (EU) 2026/1744", url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng/xhtml" }
  },
  {
    date: "1 January 2028", sort: "2028-01-01", area: "US, Fed, OCC and FDIC",
    status: "Final",
    text: "Final regulatory capital rules issued on 10 December 2026 take effect, with transition periods for certain provisions.",
    source: { label: "Federal Reserve press release", url: "https://www.federalreserve.gov/newsevents/pressreleases/bcreg20261210a.htm" }
  },
  {
    date: "2 August 2028", sort: "2028-08-02", area: "EU AI Act",
    status: "Final",
    text: "Obligations for high-risk AI systems covered by the sectoral legislation in Annex I apply.",
    source: { label: "EUR-Lex: Regulation (EU) 2026/1744", url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng/xhtml" }
  }
];
