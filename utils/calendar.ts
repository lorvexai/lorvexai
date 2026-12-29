// The buttons on /regulatory-calendar/, in this order. Every entry needs one.
export const CALENDAR_TOPICS = ["AI", "Capital and reporting", "Financial crime", "Conduct, resilience and payments"] as const;
export type CalendarTopic = (typeof CALENDAR_TOPICS)[number];

export type CalendarEntry = {
  topic: CalendarTopic;
  date: string; // display
  sort: string; // ISO for ordering
  area: string;
  text: string;
  /** The author's suggested next step. One plain sentence. */
  action: string;
  /** ISO date the entry was added. Shows an "Added this week" label for seven days. */
  added?: string;
  status: "Consultation" | "Proposal" | "Final" | "Expected";
  note?: string;
  source: { label: string; url: string };
};

export const CALENDAR_REVIEWED = "29 December 2026";

export const CALENDAR: CalendarEntry[] = [
  {
    topic: "AI",
    date: "First quarter of 2027", sort: "2027-03-31", area: "UK, FCA",
    action: "When it is published, compare the findings with how you test and monitor your own AI.",
    added: "2026-12-29",
    status: "Expected",
    text: "The FCA expects to publish its evaluation report on AI Live Testing, where firms try out AI in real conditions with FCA support.",
    source: { label: "FCA press release, 21 April 2026", url: "https://www.fca.org.uk/news/press-releases/fca-announces-second-cohort-ai-live-testing" }
  },
  {
    topic: "AI",
    date: "Spring 2027", sort: "2027-05-31", area: "UK, ICO",
    action: "List any AI agents that use personal data, and who is accountable for each one.",
    added: "2026-12-29",
    status: "Expected",
    text: "The ICO aims to publish guidance on agentic AI and data protection.",
    source: { label: "ICO strategy update, December 2026", url: "https://ico.org.uk/about-the-ico/our-information/our-strategies-and-plans/artificial-intelligence-and-biometrics-strategy/ai-and-biometrics-strategy-update-december-2026/" }
  },
  {
    topic: "AI",
    date: "Spring 2027", sort: "2027-05-31", area: "UK, ICO",
    action: "Check whether any of your AI makes significant decisions about people without meaningful human involvement, and decide who will respond.",
    added: "2026-12-29",
    status: "Expected",
    text: "The ICO aims to consult on its statutory code of practice on AI and automated decision-making.",
    source: { label: "ICO strategy update, December 2026", url: "https://ico.org.uk/about-the-ico/our-information/our-strategies-and-plans/artificial-intelligence-and-biometrics-strategy/ai-and-biometrics-strategy-update-december-2026/" }
  },
  {
    topic: "Capital and reporting",
    date: "31 December 2026", sort: "2026-12-31", area: "EU, EBA",
    action: "Write down the calculation basis you will use from 1 January, and who signed it off.",
    added: "2026-12-28",
    status: "Final",
    text: "The transitional treatment for some sovereign exposures under Article 500a of the CRR ends. An EBA no-action letter covers the gap.",
    source: { label: "EBA press release, 21 December 2026", url: "https://www.eba.europa.eu/publications-and-media/press-releases/eba-publishes-no-action-letter-transitional-treatment-sovereign-exposures-issued-non-domestic" }
  },
  {
    topic: "Capital and reporting",
    date: "31 December 2026", sort: "2026-12-31", area: "UK, PRA",
    action: "Check which of your templates and definitions change on 31 December before your next submission.",
    added: "2026-12-28",
    status: "Final",
    text: "The first of the PRA's December low-impact amendments (LIAF03/26) take effect. Most follow on 1 January 2027.",
    source: { label: "Bank of England: LIAF03/26", url: "https://www.bankofengland.co.uk/prudential-regulation/publication/2026/december/low-impact-amendments-finalisation-december-2026" }
  },
  {
    topic: "Conduct, resilience and payments",
    date: "18 January 2027", sort: "2027-01-18", area: "US, OCC",
    action: "If you issue a stablecoin in the US, or plan to, check whether you need approval or a waiver.",
    added: "2026-12-28",
    status: "Final",
    text: "The GENIUS Act takes effect. Issuing a payment stablecoin in the US generally needs prior approval from this date.",
    source: { label: "OCC Bulletin 2026-65", url: "https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-65.html" }
  },
  {
    topic: "Financial crime",
    date: "5 February 2027", sort: "2027-02-05", area: "EU, AMLA",
    action: "Consider joining if the risk factors would change how you score customers.",
    added: "2026-12-28",
    status: "Consultation",
    text: "Public hearing on the draft guidelines on risk factors, 09:30 to 12:30 CET.",
    source: { label: "AMLA consultation", url: "https://www.amla.europa.eu/policy/public-consultations/consultation-draft-guidelines-risk-factors_en" }
  },
  {
    topic: "Financial crime",
    date: "10 February 2027", sort: "2027-02-10", area: "EU, AMLA",
    action: "List the anti-money laundering checks that third parties do for you, so you can judge the effect.",
    added: "2026-12-28",
    status: "Consultation",
    text: "Public hearing on the draft guidelines on reliance, outsourcing and third-party arrangements.",
    source: { label: "AMLA press release", url: "https://www.amla.europa.eu/press-release-amla-consults-draft-guidelines-reliance-outsourcing-and-third-party-arrangements_en" }
  },
  {
    topic: "Capital and reporting",
    date: "23 February 2027", sort: "2027-02-23", area: "EU, EBA",
    action: "Ask your capital and treasury teams whether to attend.",
    added: "2026-12-28",
    status: "Consultation",
    text: "Public hearing on prior permission to reduce own funds and eligible liabilities. Register by 16 February.",
    source: { label: "EBA press release, 22 December 2026", url: "https://www.eba.europa.eu/publications-and-media/press-releases/eba-consults-streamlining-prior-permission-process-reducing-own-funds-and-eligible-liabilities-and" }
  },
  {
    topic: "Financial crime",
    date: "26 February 2027", sort: "2027-02-26", area: "UK, JMLSG",
    action: "Compare the draft wording with your onboarding controls.",
    added: "2026-12-28",
    status: "Consultation",
    text: "Comments close on the JMLSG consultation on its anti-money laundering guidance.",
    source: { label: "JMLSG consultation", url: "https://www.jmlsg.org.uk/consultations/jmlsg-consultation-december-2026/" }
  },
  {
    topic: "Capital and reporting",
    date: "15 March 2027", sort: "2027-03-15", area: "EU, EBA",
    action: "If you have an MREL requirement, ask your resolution planning team to estimate the effect.",
    added: "2026-12-28",
    status: "Consultation",
    text: "Comments close on changes to how Pillar 2 and buffer requirements are estimated when setting MREL.",
    source: { label: "EBA press release", url: "https://www.eba.europa.eu/publications-and-media/press-releases/eba-consults-amendments-rts-expanding-scope-methodology-estimating-p2r-and-cbr-mrel-setting" }
  },
  {
    topic: "Conduct, resilience and payments",
    date: "18 March 2027", sort: "2027-03-18", area: "UK, PRA and FCA",
    action: "Test your incident thresholds and reporting steps, and prepare your list of material third parties.",
    added: "2026-12-28",
    status: "Final",
    text: "New rules on reporting operational incidents and material third-party arrangements take effect (PRA PS7/26 and FCA PS26/2).",
    source: { label: "Bank of England: PS7/26", url: "https://www.bankofengland.co.uk/prudential-regulation/publication/2026/march/operational-incident-and-third-party-reporting-policy-statement" }
  },
  {
    topic: "Capital and reporting",
    date: "19 March 2027", sort: "2027-03-19", area: "EU, EBA",
    action: "Compare the proposals with your planned calls and buybacks before you reply.",
    added: "2026-12-28",
    status: "Consultation",
    text: "Comments close on prior permission to reduce own funds and eligible liabilities.",
    source: { label: "EBA press release, 22 December 2026", url: "https://www.eba.europa.eu/publications-and-media/press-releases/eba-consults-streamlining-prior-permission-process-reducing-own-funds-and-eligible-liabilities-and" }
  },
  {
    topic: "Capital and reporting",
    date: "1 April 2027", sort: "2027-04-01", area: "EU, EBA",
    action: "Re-run your entity classification, and measure the 0.25% threshold against Tier 1 capital.",
    added: "2026-12-28",
    status: "Final",
    text: "Amended guidelines on limits for exposures to shadow banking entities apply.",
    source: { label: "EBA press release, 22 December 2026", url: "https://www.eba.europa.eu/publications-and-media/press-releases/eba-publishes-amended-guidelines-limits-exposures-shadow-banking-entities" }
  },
  {
    topic: "Financial crime",
    date: "10 July 2027", sort: "2027-07-10", area: "EU, AML Regulation",
    action: "Compare your customer due diligence procedures with the Regulation, and list the gaps.",
    added: "2026-12-28",
    status: "Final",
    text: "The Anti-Money Laundering Regulation (EU) 2024/1624 applies to most firms in scope.",
    source: { label: "EUR-Lex: Regulation (EU) 2024/1624", url: "https://eur-lex.europa.eu/eli/reg/2024/1624/oj" }
  },
  {
    topic: "Capital and reporting",
    date: "1 January 2027", sort: "2027-01-01", area: "UK, PRA",
    action: "Finish your last checks on data lineage, templates and definitions.",
    status: "Final",
    text: "Basel 3.1 rules take effect. The internal model approach for market risk follows on 1 January 2028.",
    source: { label: "Bank of England: PS1/26", url: "https://www.bankofengland.co.uk/prudential-regulation/publication/2026/january/implementation-of-the-basel-3-1-final-rules-policy-statement" }
  },
  {
    topic: "AI",
    date: "1 January 2027", sort: "2027-01-01", area: "US, Colorado",
    action: "List any AI that helps make decisions about people in Colorado, and ask your legal team whether it is covered.",
    status: "Final",
    text: "SB 26-189 on automated decision-making technology takes effect.",
    note: "The Attorney General's page states no delay. One law-firm note says pending litigation could delay it.",
    source: { label: "Colorado Attorney General", url: "https://coag.gov/resources/ai/" }
  },
  {
    topic: "Financial crime",
    date: "19 January 2027", sort: "2027-01-19", area: "US, FinCEN",
    action: "Compare the proposal with your current due diligence steps, then decide whether to comment.",
    status: "Proposal",
    text: "Comments due on the proposed customer due diligence rule.",
    source: { label: "Federal Register", url: "https://www.federalregister.gov/documents/2026/11/19/2026-23614/customer-due-diligence-requirements-for-covered-financial-institutions" }
  },
  {
    topic: "Conduct, resilience and payments",
    date: "22 January 2027", sort: "2027-01-22", area: "UK, PRA and FCA",
    action: "Agree with HR, compliance and legal which proposals affect your senior manager roles.",
    status: "Consultation",
    text: "Comments close on the Senior Managers and Certification Regime Phase 2 consultations (PRA CP14/26 and FCA CP26/37).",
    source: { label: "Bank of England: CP14/26", url: "https://www.bankofengland.co.uk/prudential-regulation/publication/2026/october/review-of-the-smcr-phase-two-consultation-paper" }
  },
  {
    topic: "Capital and reporting",
    date: "1 February 2027", sort: "2027-02-01", area: "EU, EBA",
    action: "Ask your reporting and data teams to compare the draft package with your current templates.",
    status: "Consultation",
    text: "Feedback due on technical package v4.4 for the revised supervisory reporting framework.",
    source: { label: "EBA press release, 18 December 2026", url: "https://www.eba.europa.eu/publications-and-media/press-releases/eba-delivers-simpler-smarter-and-more-proportionate-reporting-requirements" }
  },
  {
    topic: "AI",
    date: "16 February 2027", sort: "2027-02-16", area: "US, New York DFS",
    action: "If you offer customer-facing AI agents in New York, gather examples of your controls before you reply.",
    status: "Consultation",
    text: "Responses due on the request for information on consumer-facing agentic AI.",
    source: { label: "NYDFS industry letter, 3 December 2026", url: "https://www.dfs.ny.gov/industry-guidance/industry-letters/il20261203-Request-for-Information-Regarding-Consumer-Facing-Agentic-AI" }
  },
  {
    topic: "Capital and reporting",
    date: "18 February 2027", sort: "2027-02-18", area: "UK, PRA",
    action: "If your firm is an O-SII, check how the changes could affect your buffer planning.",
    status: "Consultation",
    text: "Responses due on CP16/26, proposed changes to the PRA's O-SII buffer statement of policy.",
    source: { label: "Bank of England: CP16/26", url: "https://www.bankofengland.co.uk/prudential-regulation/publication/2026/november/clarifying-the-pra-approach-to-the-implementation-of-the-o-sii-buffer-consultation-paper" }
  },
  {
    topic: "Conduct, resilience and payments",
    date: "26 February 2027", sort: "2027-02-26", area: "UK, PRA, FCA and Bank of England",
    action: "Compare the draft expectations with your current cyber controls, and note the gaps.",
    status: "Consultation",
    text: "Joint consultation on cyber risk and resilience management (CP17/26, GC26/9) closes.",
    source: { label: "Bank of England: CP17/26", url: "https://www.bankofengland.co.uk/prudential-regulation/publication/2026/november/cyber-risk-and-resilience-management-consultation-paper" }
  },
  {
    topic: "Financial crime",
    date: "19 March 2027", sort: "2027-03-19", area: "EU, AMLA",
    action: "Compare the draft risk factors with your customer risk scoring.",
    status: "Consultation",
    text: "Responses due, by 23:59 CET, on the draft guidelines on money laundering and terrorist financing risk factors.",
    source: { label: "AMLA consultation", url: "https://www.amla.europa.eu/policy/public-consultations/consultation-draft-guidelines-risk-factors_en" }
  },
  {
    topic: "Capital and reporting",
    date: "First half of 2027", sort: "2027-06-30", area: "EU, Commission",
    action: "Start planning system and data changes, because the first reference date follows in December.",
    status: "Expected",
    text: "Commission expected to adopt the revised supervisory reporting ITS. First revised reference date is 31 December 2027.",
    source: { label: "EBA press release, 18 December 2026", url: "https://www.eba.europa.eu/publications-and-media/press-releases/eba-delivers-simpler-smarter-and-more-proportionate-reporting-requirements" }
  },
  {
    topic: "Conduct, resilience and payments",
    date: "First half of 2027", sort: "2027-06-30", area: "UK, FCA",
    action: "Keep your list of gaps open until the final text is published.",
    status: "Expected",
    text: "Final cyber risk and resilience guidance expected, as a joint PRA and Bank of England supervisory statement and FCA finalised guidance.",
    source: { label: "FCA: GC26/9", url: "https://www.fca.org.uk/publications/guidance-consultations/gc26-9-cyber-risk-resilience-management" }
  },
  {
    topic: "AI",
    date: "2 December 2027", sort: "2027-12-02", area: "EU AI Act",
    action: "Confirm which of your AI systems are high risk, and who owns each one.",
    status: "Final",
    text: "Obligations for high-risk AI systems listed in Annex III apply.",
    source: { label: "EUR-Lex: Regulation (EU) 2026/1744", url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng/xhtml" }
  },
  {
    topic: "Capital and reporting",
    date: "1 January 2028", sort: "2028-01-01", area: "US, Fed, OCC and FDIC",
    action: "Estimate the effect on your US entities, including the transition periods.",
    status: "Final",
    text: "Final regulatory capital rules issued on 10 December 2026 take effect, with transition periods for certain provisions.",
    source: { label: "Federal Reserve press release", url: "https://www.federalreserve.gov/newsevents/pressreleases/bcreg20261210a.htm" }
  },
  {
    topic: "AI",
    date: "2 August 2028", sort: "2028-08-02", area: "EU AI Act",
    action: "Check whether any of your AI is part of a product covered by Annex I.",
    status: "Final",
    text: "Obligations for high-risk AI systems covered by the sectoral legislation in Annex I apply.",
    source: { label: "EUR-Lex: Regulation (EU) 2026/1744", url: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng/xhtml" }
  }
].sort((a, b) => a.sort.localeCompare(b.sort)) as CalendarEntry[];

export const CALENDAR_REGIONS = ["UK", "EU", "US"] as const;
export type CalendarRegion = (typeof CALENDAR_REGIONS)[number];

export function calendarRegion(e: CalendarEntry): CalendarRegion {
  const region = CALENDAR_REGIONS.find((r) => e.area.startsWith(r));
  if (!region) throw new Error(`Calendar area must start with ${CALENDAR_REGIONS.join(", ")}: ${e.area}`);
  return region;
}

/** False for entries such as "Spring 2027", which cannot go in a diary. */
export const hasExactDate = (e: CalendarEntry) => /^\d/.test(e.date);

/** Stable id, used for the calendar file name. */
export const calendarId = (e: CalendarEntry) => `${e.sort}-${e.area.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

const nextDay = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};
const compact = (iso: string) => iso.replace(/-/g, "");
const eventTitle = (e: CalendarEntry) => `${e.area}: ${e.text.length > 90 ? `${e.text.slice(0, 87).replace(/\s+\S*$/, "")}...` : e.text}`;
const eventNotes = (e: CalendarEntry) =>
  `${e.text}\n\nWhat to do: ${e.action}\n\nSource: ${e.source.url}\n\nFrom lorvexai.com. Dates can change, so check the source.`;

export function googleCalendarUrl(e: CalendarEntry) {
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: eventTitle(e),
    dates: `${compact(e.sort)}/${compact(nextDay(e.sort))}`,
    details: eventNotes(e)
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}

/** iCalendar text for Outlook, Apple Calendar and others. Lines are folded at 75 bytes, as RFC 5545 asks. */
export function toIcs(entries: CalendarEntry[]) {
  const esc = (t: string) => t.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  const fold = (line: string) => {
    const out: string[] = [];
    let part = "";
    for (const ch of line) {
      if (Buffer.byteLength(part + ch) > (out.length ? 74 : 75)) {
        out.push(part);
        part = "";
      }
      part += ch;
    }
    return [...out, part].join("\r\n ");
  };
  const reviewed = new Date(`${CALENDAR_REVIEWED} UTC`).toISOString().slice(0, 10);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//LorvexAI//Regulatory calendar//EN",
    "CALSCALE:GREGORIAN",
    ...entries.flatMap((e) => [
      "BEGIN:VEVENT",
      `UID:${calendarId(e)}@lorvexai.com`,
      `DTSTAMP:${compact(reviewed)}T000000Z`,
      `DTSTART;VALUE=DATE:${compact(e.sort)}`,
      `DTEND;VALUE=DATE:${compact(nextDay(e.sort))}`,
      `SUMMARY:${esc(eventTitle(e))}`,
      `DESCRIPTION:${esc(eventNotes(e))}`,
      `URL:${e.source.url}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT"
    ]),
    "END:VCALENDAR"
  ];
  return `${lines.map(fold).join("\r\n")}\r\n`;
}
