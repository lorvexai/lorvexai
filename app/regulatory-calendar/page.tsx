import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarPlus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import CalendarFilter from "@/components/CalendarFilter";
import RegulationNav from "@/components/RegulationNav";
import { CALENDAR, CALENDAR_REGIONS, CALENDAR_REVIEWED, CALENDAR_TOPICS, calendarId, calendarRegion, googleCalendarUrl, hasExactDate } from "@/utils/calendar";

export const metadata: Metadata = {
  title: "AI and Financial Regulation Calendar: EU AI Act, PRA, FCA, FinCEN | LorvexAI",
  description:
    "Upcoming dates for AI and financial regulation: EU AI Act milestones, UK PRA and FCA consultations, US rules. Each date links to a source.",
  alternates: { canonical: "/regulatory-calendar" },
  openGraph: {
    title: "AI and Financial Regulation Calendar | LorvexAI",
    description: "Upcoming EU, UK and US dates for AI and financial regulation, each with a source.",
    url: "/regulatory-calendar",
    type: "website",
    images: ["/og-image.png"]
  }
};

const LINK = "font-semibold text-primary underline underline-offset-4";

export default function CalendarPage() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  // Checked at build time, then again in the browser by CalendarFilter.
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
        <RegulationNav current="/regulatory-calendar" />
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">Last reviewed {CALENDAR_REVIEWED}</p>
        <h1 className="mt-3 text-4xl font-bold text-heading md:text-5xl">AI and financial regulation calendar</h1>
        <p className="mt-5 max-w-text text-lg leading-relaxed text-secondary/85">
          Dates that matter to risk, model governance and regulatory reporting teams across the EU, UK and US. Each date links
          to the source, and the page is reviewed as new dates are confirmed.
        </p>
        <p className="mt-3 max-w-text text-sm text-secondary/80">
          The &quot;What to do&quot; lines are the author&apos;s suggestions, not regulatory advice.{" "}
          <a href={`${base}/regulatory-calendar/files/all.ics`} download className={LINK}>Download every date as a calendar file</a>
        </p>
        <CalendarFilter
          items={entries.map((e) => ({ sort: e.sort, topic: e.topic, region: calendarRegion(e), exact: hasExactDate(e), added: e.added }))}
          topics={CALENDAR_TOPICS}
          regions={CALENDAR_REGIONS}
        >
          {entries.map((e) => (
            <div key={calendarId(e) + e.text} className="grid gap-1 text-base md:grid-cols-[170px_170px_minmax(0,1fr)_110px] md:gap-6">
              <time dateTime={e.sort} className="font-semibold text-heading">{e.date}</time>
              <span>{e.area}</span>
              <div className="max-w-text">
                <p>{e.text}</p>
                {e.note && <p className="mt-1 text-sm text-secondary/75">{e.note}</p>}
                <p className="mt-2 border-l-[3px] border-primary pl-3">
                  <strong className="text-heading">What to do:</strong> {e.action}
                </p>
                <div className="mt-2 flex flex-wrap items-start gap-x-6 text-sm">
                  <a href={e.source.url} target="_blank" rel="noopener noreferrer" className={`${LINK} inline-flex min-h-9 items-center gap-1`}>
                    {e.source.label}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                  {hasExactDate(e) && (
                    <details>
                      <summary className="flex min-h-9 cursor-pointer list-none items-center gap-1 font-semibold text-primary">
                        <CalendarPlus size={14} aria-hidden="true" />
                        <span className="underline underline-offset-4">Add to my calendar</span>
                        <span className="sr-only">: {e.area}, {e.date}</span>
                      </summary>
                      <p className="flex flex-wrap gap-x-4 pb-1">
                        <a href={`${base}/regulatory-calendar/files/${calendarId(e)}.ics`} download className={`${LINK} inline-flex min-h-9 items-center`}>
                          Outlook or Apple
                        </a>
                        <a href={googleCalendarUrl(e)} target="_blank" rel="noopener noreferrer" className={`${LINK} inline-flex min-h-9 items-center`}>
                          Google
                        </a>
                      </p>
                    </details>
                  )}
                </div>
              </div>
              <span className="mt-1 justify-self-start self-start rounded-sm border border-current px-2 text-xs font-semibold leading-6 md:mt-0 md:justify-self-end">{e.status}</span>
            </div>
          ))}
        </CalendarFilter>
        <p className="mt-10 max-w-text text-xs leading-relaxed text-secondary/70">
          Personal opinion and a summary of public sources. Not legal, regulatory or investment advice. Dates can change, so
          confirm against the primary document. How to cite: Kotha, S. R. (2026). AI and financial regulation calendar. LorvexAI. https://lorvexai.com/regulatory-calendar/. See also the{" "}
          <Link href="/radar" className="text-primary underline underline-offset-2">RegTech and AI Radar</Link>.
        </p>
      </div>
    </section>
  );
}
