export type CalendarEntry = {
  date: string; // display
  sort: string; // ISO for ordering
  area: string;
  text: string;
  note?: string;
  source: { label: string; url: string };
};

export const CALENDAR_REVIEWED = "1 December 2026";

export const CALENDAR: CalendarEntry[] = [
  {
    date: "2 December 2026", sort: "2026-12-02", area: "EU AI Act",
    text: "New Article 5 prohibition on AI that generates non-consensual intimate content or child sexual abuse material applies, and the grace period for Article 50(2) marking of AI-generated content ends for systems already on the market.",
    note: "Set by Regulation (EU) 2026/1744, which amends the AI Act.",
    source: { label: "Regulation (EU) 2026/1744, EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng" }
  },
  {
    date: "1 January 2027", sort: "2027-01-01", area: "US, Colorado",
    text: "Colorado SB 26-189 on automated decision-making technology starts to apply.",
    note: "Signed on 14 May 2026. The official bill summary also gives 1 January 2027 for the Attorney General's rules.",
    source: { label: "Colorado General Assembly: SB26-189", url: "https://leg.colorado.gov/bills/sb26-189" }
  },
  {
    date: "19 January 2027", sort: "2027-01-19", area: "US, FinCEN",
    text: "Comments due on the proposed customer due diligence rule, 60 days after Federal Register publication.",
    note: "The public inspection copy leaves the date blank and gives 19 November 2026 as the scheduled publication date. Sixty days after that is 18 January 2027, a US federal holiday, so 19 January is expected but unconfirmed. Check the published Federal Register notice.",
    source: { label: "Federal Register public inspection", url: "https://public-inspection.federalregister.gov/2026-23614.pdf" }
  },
  {
    date: "18 February 2027", sort: "2027-02-18", area: "UK, PRA",
    text: "Responses due on CP16/26, proposed changes to the PRA's O-SII buffer statement of policy.",
    source: { label: "Bank of England: CP16/26", url: "https://www.bankofengland.co.uk/prudential-regulation/publication/2026/november/clarifying-the-pra-approach-to-the-implementation-of-the-o-sii-buffer-consultation-paper" }
  },
  {
    date: "26 February 2027", sort: "2027-02-26", area: "UK, PRA, FCA and Bank of England",
    text: "Joint consultation on cyber risk and resilience management (CP17/26, GC26/9) closes.",
    source: { label: "Bank of England: CP17/26", url: "https://www.bankofengland.co.uk/prudential-regulation/publication/2026/november/cyber-risk-and-resilience-management-consultation-paper" }
  },
  {
    date: "First half of 2027", sort: "2027-06-30", area: "UK, FCA",
    text: "The FCA expects to publish final cyber risk and resilience guidance (GC26/9) in the first half of 2027.",
    source: { label: "FCA: GC26/9", url: "https://www.fca.org.uk/publications/guidance-consultations/gc26-9-cyber-risk-resilience-management" }
  },
  {
    date: "2 December 2027", sort: "2027-12-02", area: "EU AI Act",
    text: "Obligations for high-risk AI systems listed in Annex III apply.",
    source: { label: "Regulation (EU) 2026/1744, EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng" }
  },
  {
    date: "2 August 2028", sort: "2028-08-02", area: "EU AI Act",
    text: "Obligations for high-risk AI systems covered by the sectoral legislation in Annex I apply.",
    source: { label: "Regulation (EU) 2026/1744, EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng" }
  }
];
