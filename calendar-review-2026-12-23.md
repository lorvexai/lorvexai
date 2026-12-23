# Regulatory calendar review, 23 December 2026 (second pass)

Calendar file: utils/calendar.ts on main (CALENDAR_REVIEWED = "13 December 2026"). 11 entries, all dated today or later.

The first pass this morning could not open any page. This pass could. One caveat: the fetch tool returned stored copies of pages, with retrieval times between 12 and 23 December for most, so a very recent edit by a regulator could be missed. Nothing was committed or edited in the repo.

## Confirmed

| Entry | Exact wording on the primary page |
|---|---|
| 24 Dec 2026, FCA CP26/38 | "Please send us your feedback by 24 December 2026." (FCA page) |
| 1 Jan 2027, PRA Basel 3.1 | "will take effect on Friday 1 January 2027" (PS1/26, para 1.23) |
| 1 Jan 2028, IMA market risk (inside the Basel entry) | "will come into effect on Saturday, 1 January 2028" (PS1/26, para 1.24) |
| 22 Jan 2027, PRA CP14/26 | "invites responses to the proposals set out in this CP by 22 January 2027." |
| 18 Feb 2027, PRA CP16/26 | "invites responses ... by Thursday 18 February 2027." |
| 26 Feb 2027, PRA CP17/26 | "The consultation will close on Friday 26 February 2027." |
| 26 Feb 2027, FCA GC26/9 | "Send us your views by Friday 26 February 2027." |
| First half of 2027, FCA GC26/9 | "We expect to publish final guidance in the first half of 2027." (FCA page; the PRA CP17/26 page states no timing) |
| 2 Dec 2027, EU AI Act Annex III | "2 December 2027 as regards AI systems classified as high-risk pursuant to Article 6(2) and Annex III." |
| 2 Aug 2028, EU AI Act Annex I | "2 August 2028 as regards AI systems classified as high-risk pursuant to Article 6(1) and Annex I." |
| 1 Jan 2028, US capital rules | Rules "take effect on January 1, 2028, with transition periods for certain provisions." Issued 10 December 2026. |

Not checked on this pass: the FCA CP26/37 part of the 22 January entry (only the PRA CP14/26 page was read).

## Changed

None of the dates have moved. Two entries need rewording or a better source:

1. **Colorado SB 26-189 (1 January 2027).** The official page (leg.colorado.gov/bills/sb26-189) shows the governor signed it on 14 May 2026 and gives 05/14/2026 as the effective date. It appears to give 1 January 2027 as the start of specific duties (developer documentation for covered automated decision-making technology) and the Attorney General's rule deadline. This is the fetch tool's summary, not a quotation, so please check the bill text before using the wording below. The existing entry says the law "takes effect" on 1 January 2027, which looks imprecise. Its note, "pending litigation could delay it", rests on one law-firm article. I found no delay on the official page, but I did not search court dockets, so I cannot rule it out.
2. **EUR-Lex source URL.** The URL in the entry (`.../oj/eng`) returns metadata only. The full text, including both dates, is at `https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng/xhtml`.

Suggested replacement for the Colorado entry (wording to be checked against the bill text):

```ts
  {
    date: "1 January 2027", sort: "2027-01-01", area: "US, Colorado",
    status: "Final",
    text: "SB 26-189 on automated decision-making technology: developer documentation duties start, and the Attorney General's deadline for rules on post-adverse-outcome disclosures falls.",
    note: "The act was signed on 14 May 2026. One law-firm note says pending litigation could delay these dates; I could not confirm that on an official page.",
    source: { label: "Colorado General Assembly: SB26-189", url: "https://leg.colorado.gov/bills/sb26-189" }
  },
```

## Proposed new entries

All four are from primary pages opened and read in full, with the wording quoted. Insert them in date order.

```ts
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
```

Quotes behind them: "by 1 February 2027" (EBA); "DFS seeks responses by February 16, 2027" (NYDFS); "Deadline 19 March 2027, 23:59 (CET)" (AMLA); "expected to adopt them in the first half of 2027" and "reference date of 31 December 2027" (EBA).

Optional, lower relevance: OCC Bulletin 2026-65 (14 December 2026) says the OCC "is now accepting applications and waiver requests" for GENIUS Act stablecoin issuers and gives 18 January 2027 for the start of the Prior Approval Requirement (https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-65.html). I have not drafted an entry because the date's wording needs checking in context.

## Could not verify

- **19 January 2027, FinCEN CDD proposal (existing entry).** The Federal Register page is blocked from here (client error), and I did not work around it. The Federal Register public inspection PDF has an unfilled placeholder in its DATES section: "[INSERT DATE 60 DAYS AFTER PUBLICATION IN THE FEDERAL REGISTER]". The fincen.gov PDF and regulations.gov were also blocked. 60 days after 19 November 2026 would be 18 January 2027, which is my arithmetic and not a stated date, so the entry's 19 January is unconfirmed either way. Please check the date on federalregister.gov yourself.
- **Regulatory Initiatives Grid.** The Bank of England page was blocked by robots.txt. A search result suggests a new edition exists, but I opened no primary page.
- **OCC model risk management guidance** (bulletin 2026-13) and OCC news release nr-occ-2026-29 appeared in search results. I did not open them, and their dates are unknown. This looks relevant to model risk and is worth a manual look.
- **Candidates seen but only paraphrased, not quoted, so not proposed:** EBA/CP/2026/20 on data requests (deadline reported as 31 January 2027, application 1 April 2027; document dated 7 December); FCA CP26/42 (comments by 11 January 2027; mainly complaints data, relevance to banks unclear); PRA CP18/26 on depositor protection (responses by 8 March 2027; published 8 December; marginal relevance).
- **Last-7-days scan is incomplete.** No primary page was opened for ECB banking supervision, ESMA, SEC, FDIC (blocked), the Regulatory Initiatives Grid or state laws other than Colorado, and the Bank of England news page gave no usable listing. No new date from 16 to 23 December was found on a primary page beyond the items above, but that is not proof that none exist.
- **PRA SS1/23 update (LIAF01/26, 23 April 2026).** The page was opened: it took effect on 23 April 2026, and firms first granted internal-model permission have 12 months from the grant to comply with SS1/23 expectations. This is the tool's summary, not a quotation, and there is no fixed calendar date, so I have not drafted an entry.
- **Basel 3.1 go-live on a PRA page.** Resolved: PS1/26 states 1 January 2027 (see Confirmed).
