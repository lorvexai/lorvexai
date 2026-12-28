import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Corrections and Updates | LorvexAI",
  description: "A public log of corrections and material updates to LorvexAI articles and briefings.",
  alternates: { canonical: "/corrections" }
};

const LOG: { date: string; page: string; href: string; change: string }[] = [
  {
    date: "27 December 2026",
    page: "What SS1/23 means for LLMs and RAG systems",
    href: "/articles/ss1-23-and-llms-what-model-risk-teams-should-do",
    change:
      "Added the PRA's April 2026 clarification of SS1/23, which the original article did not mention: the expectations are not conditions for internal model approval, and firms with a first internal model permission have 12 months to comply. Added the PRA source."
  },
  {
    date: "28 November 2026",
    page: "Regulatory reference and glossary (book appendices)",
    href: "/books",
    change:
      "Corrected the DORA concentration-risk entry (no percentage limit exists; the 70% figure is a fictional AWB policy), the EU AI Act Annex III classification of AML monitoring, SS1/23 dates and scope, and three capital-rule shortcuts. Replaced a named reporting portal with a general description. The printed book may still contain the earlier wording."
  },
  {
    date: "28 November 2026",
    page: "RegAI Brief, Issue 2",
    href: "/newsletter/2026-11-23-issue-2",
    change:
      "Corrected the headline, which implied AI and quantum guidance sat inside the cyber consultation; they were published alongside it and are not part of the formal consultation. Clarified that the FinCEN proposal would codify existing exemptive relief, and changed the comments deadline to 19 January 2027, because 18 January is a US federal holiday."
  },
  {
    date: "28 November 2026",
    page: "Article citations and cookie policy",
    href: "/cookies",
    change: "Fixed missing publication years in the How to cite lines. Rewrote the cookie policy to match the privacy policy: cookieless Cloudflare Web Analytics, no tracking cookies."
  },
  {
    date: "28 November 2026",
    page: "RAG that cites its sources",
    href: "/articles/rag-that-cites-its-sources",
    change:
      "Labelled the 0.65 confidence threshold and 0.85 faithfulness threshold as illustrative settings for a fictional bank, not recommended standards. Reworded the RAGAS description to say the case study uses four of its measures and that definitions change by version."
  },
  {
    date: "28 November 2026",
    page: "RAG that cites its sources, related articles",
    href: "/articles/rag-that-cites-its-sources",
    change: "Fixed related-article links that pointed to a non-existent path."
  },
  {
    date: "28 November 2026",
    page: "RegAI Brief, Issue 2",
    href: "/newsletter/2026-11-23-issue-2",
    change:
      "Removed an unsupported claim that the UK cyber package was a first, labelled an editorial judgement as the author's view, and added the official EU regulation as the first source on the AI Act item."
  },
  {
    date: "28 November 2026",
    page: "RegAI Brief signup",
    href: "/newsletter",
    change: "Removed the claim that the briefing is sent on Mondays. Issues are weekly, and dates may vary."
  },
  {
    date: "28 November 2026",
    page: "What SS1/23 means for LLMs and RAG systems",
    href: "/articles/ss1-23-and-llms-what-model-risk-teams-should-do",
    change: "Attributed a consultancy's commentary to its source and added a sources list separating primary documents from commentary."
  }
];

export default function CorrectionsPage() {
  return (
    <section className="section pt-12 md:pt-16">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: "Corrections and updates", url: "https://lorvexai.com/corrections/" }} />
      <div className="mx-auto w-full max-w-6xl px-6">
        <h1 className="text-4xl font-bold text-heading md:text-5xl">Corrections and updates</h1>
        <p className="mt-5 max-w-text text-lg leading-relaxed text-secondary/85">
          When a published article or briefing changes in a way that matters, it is recorded here. If you spot an error,
          please <Link href="/contact" className="text-primary underline underline-offset-2">get in touch</Link>.
        </p>
        <ol className="mt-10 border-t border-[var(--line)]">
          {LOG.map((e, i) => (
            <li key={i} className="grid gap-1 border-b border-[var(--line)] py-5 md:grid-cols-[180px_minmax(0,1fr)] md:gap-6">
              <p className="font-semibold text-heading">{e.date}</p>
              <div className="max-w-text">
              <p className="font-semibold text-heading">
                <Link href={e.href} className="hover:text-primary">{e.page}</Link>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-secondary/80">{e.change}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
