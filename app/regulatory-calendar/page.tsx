import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import UpcomingDates from "@/components/UpcomingDates";
import { CALENDAR, CALENDAR_REVIEWED } from "@/utils/calendar";

export const metadata: Metadata = {
  title: "AI and Financial Regulation Calendar: EU AI Act, PRA, FCA, FinCEN | LorvexAI",
  description:
    "Upcoming dates for AI and financial regulation: EU AI Act milestones, UK PRA and FCA consultations, US rules. Each date links to a source.",
  alternates: { canonical: "/regulatory-calendar" },
  openGraph: {
    title: "AI and Financial Regulation Calendar | LorvexAI",
    description: "Upcoming EU, UK and US dates for AI and financial regulation, each with a source.",
    url: "/regulatory-calendar",
    type: "website"
  }
};

export default function CalendarPage() {
  // Checked at build time, then again in the browser by UpcomingDates.
  const today = new Date().toISOString().slice(0, 10);
  const entries = CALENDAR.filter((e) => e.sort >= today);
  return (
    <section className="section pt-12 md:pt-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "AI and Financial Regulation Calendar",
          url: "https://lorvexai.com/regulatory-calendar/"
        }}
      />
      <div className="mx-auto w-full max-w-6xl px-6">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">Last reviewed {CALENDAR_REVIEWED}</p>
        <h1 className="mt-3 text-4xl font-bold text-heading md:text-5xl">AI and financial regulation calendar</h1>
        <p className="mt-5 max-w-text text-lg leading-relaxed text-secondary/85">
          Dates that matter to risk, model governance and regulatory reporting teams across the EU, UK and US. Each date links
          to the source, and the page is reviewed as new dates are confirmed.
        </p>
        <ol className="mt-8 border-t border-[var(--line)]">
          <UpcomingDates dates={entries.map((e) => e.sort)}>
          {entries.map((e) => (
            <li
              key={e.sort + e.area + e.text}
              className="grid gap-1 border-b border-[var(--line)] py-5 text-base md:grid-cols-[170px_170px_minmax(0,1fr)_110px] md:gap-6"
            >
              <time dateTime={e.sort} className="font-semibold text-heading">{e.date}</time>
              <span>{e.area}</span>
              <div className="max-w-text">
                <p>{e.text}</p>
                {e.note && <p className="mt-1 text-sm text-secondary/75">{e.note}</p>}
                <a
                  href={e.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-primary underline underline-offset-4"
                >
                  {e.source.label}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
              <span className="mt-1 justify-self-start self-start rounded-sm border border-current px-2 text-xs font-semibold leading-6 md:mt-0 md:justify-self-end">{e.status}</span>
            </li>
          ))}
          </UpcomingDates>
        </ol>
        <p className="mt-10 max-w-text text-xs leading-relaxed text-secondary/70">
          Personal opinion and a summary of public sources. Not legal, regulatory or investment advice. Dates can change, so
          confirm against the primary document. How to cite: Kotha, S. R. (2026). AI and financial regulation calendar. LorvexAI. https://lorvexai.com/regulatory-calendar/. See also the{" "}
          <Link href="/radar" className="text-primary underline underline-offset-2">RegTech and AI Radar</Link>.
        </p>
      </div>
    </section>
  );
}
