import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import SubscribeForm from "@/components/SubscribeForm";
import { NEWSLETTER_NAME } from "@/utils/site";
import { formatIssueDate, getIssue, getIssues, type Item } from "@/utils/newsletter";

export function generateStaticParams() {
  return getIssues().map((i) => ({ slug: i.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const issue = getIssue(params.slug);
  if (!issue) return {};
  const socialTitle = `${NEWSLETTER_NAME} #${issue.number}: ${issue.headline.title}`;
  return {
    title: `${NEWSLETTER_NAME} #${issue.number}: ${issue.title} | LorvexAI`,
    description: issue.summary,
    alternates: { canonical: `/newsletter/${issue.slug}` },
    openGraph: {
      title: socialTitle,
      description: issue.summary,
      url: `/newsletter/${issue.slug}/`,
      type: "article",
      publishedTime: issue.date,
      authors: ["Sreedhara Reddy Kotha"]
    },
    twitter: { card: "summary_large_image", title: socialTitle, description: issue.summary },
    robots: issue.status === "preview" ? { index: false, follow: false } : undefined
  };
}

function Sources({ sources }: { sources: Item["sources"] }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {sources.map((s) => (
        <a
          key={s.url}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full border border-secondary/20 px-3 py-1 text-xs text-secondary/75 transition hover:border-primary/50 hover:text-primary"
        >
          {s.label}
          <ArrowUpRight size={11} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

/** Shows "[verify]" in issue text as a pill. Text without the marker is returned as it is. */
function Marked({ text }: { text: string }) {
  const parts = text.split("[verify]");
  if (parts.length === 1) return <>{text}</>;
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <span className="inline-block whitespace-nowrap rounded-full border border-[var(--warn)] px-2 align-middle font-mono text-xs font-semibold uppercase leading-5 tracking-wide text-[var(--warn)]">
              verify
            </span>
          )}
          {part}
        </Fragment>
      ))}
    </>
  );
}

function Refs({ refs }: { refs: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2" aria-label="References">
      {refs.map((r) => (
        <li key={r} className="rounded border border-[var(--line)] bg-panel2 px-2 py-0.5 font-mono text-xs text-secondary">
          {r}
        </li>
      ))}
    </ul>
  );
}

const RADAR_TONE = {
  Now: "text-primary",
  Building: "text-secondary",
  Watch: "text-[var(--warn)]"
};

export default function IssuePage({ params }: { params: { slug: string } }) {
  const issue = getIssue(params.slug);
  if (!issue) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: issue.title,
          description: issue.summary,
          datePublished: issue.date,
          author: { "@type": "Person", name: "Sreedhara Reddy Kotha" },
          publisher: { "@type": "Organization", name: "LorvexAI", url: "https://lorvexai.com/" },
          mainEntityOfPage: `https://lorvexai.com/newsletter/${issue.slug}/`
        }}
      />
      <section className="section pb-6 pt-12 md:pt-16">
        <div className="mx-auto w-full max-w-6xl px-6">
          <Link href="/newsletter" className="inline-flex items-center gap-2 text-sm text-primary hover:text-heading">
            <ArrowLeft size={14} aria-hidden="true" /> All issues
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="chip">
              {NEWSLETTER_NAME} · Issue {issue.number}
            </span>
            {issue.masthead ? (
              <span className="text-sm text-secondary/75">{issue.masthead.strapline}</span>
            ) : (
              <span className="font-mono text-xs text-secondary/75">{formatIssueDate(issue.date)}</span>
            )}
            {issue.status === "preview" && (
              <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-300">
                Preview: publishes {formatIssueDate(issue.date)}
              </span>
            )}
          </div>
          <h1 className="mt-5 text-3xl font-bold leading-tight md:text-5xl">{issue.title}</h1>
          <p className="mt-4 max-w-text text-lg text-secondary/75">{issue.summary}</p>
          {issue.masthead && (
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1 border-y border-[var(--line)] py-3 font-mono text-xs uppercase tracking-wide text-secondary" aria-label="Issue details">
              {issue.masthead.ticker.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
          <nav className="mt-6 flex flex-wrap gap-2 text-xs" aria-label="In this issue">
            {issue.headline.soWhatTitle && (
              <a href="#takeaways" className="btn-outline !px-4 !py-1.5 text-xs">
                {issue.headline.soWhatTitle}
              </a>
            )}
            {issue.sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="btn-outline !px-4 !py-1.5 text-xs">
                {s.title}
              </a>
            ))}
            {issue.radar && (
              <a href="#radar" className="btn-outline !px-4 !py-1.5 text-xs">
                Technology radar
              </a>
            )}
            {issue.comingUp && issue.comingUp.length > 0 && (
              <a href="#coming-up" className="btn-outline !px-4 !py-1.5 text-xs">
                {issue.comingUpTitle ?? "Coming up"}
              </a>
            )}
            {!issue.headline.soWhatTitle && (
              <a href="#takeaways" className="btn-outline !px-4 !py-1.5 text-xs">
                Practitioner takeaways
              </a>
            )}
          </nav>
        </div>
      </section>

      {issue.numbers && issue.numbers.length > 0 && (
        <section className="pb-6" aria-label="Headline numbers">
          <div className="mx-auto grid w-full max-w-6xl gap-4 px-6 sm:grid-cols-3">
            {issue.numbers.map((n) => (
              <div key={n.value} className="card-glow p-5">
                <p className="text-3xl font-bold text-primary">{n.value}</p>
                <p className="mt-2 text-sm leading-relaxed text-secondary/75">{n.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="pb-6">
        <div className="mx-auto w-full max-w-6xl px-6">
          <article className="card-glow p-7 md:p-9">
            <div className={issue.headline.soWhatTitle || issue.headline.why ? "grid gap-x-10 gap-y-6 lg:grid-cols-2" : "max-w-text"}>
            <div>
            {issue.headline.label ? (
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">{issue.headline.label}</p>
            ) : (
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">Headline · {issue.headline.region}</p>
            )}
            <h2 className="mt-3 text-2xl font-semibold leading-snug md:text-3xl">{issue.headline.title}</h2>
            {issue.headline.body.map((p) => (
              <p key={p.slice(0, 30)} className="mt-4 leading-relaxed text-secondary/80">
                {p}
              </p>
            ))}
            {issue.headline.refs && <Refs refs={issue.headline.refs} />}
            <Sources sources={issue.headline.sources} />
            </div>
            {issue.headline.why && (
              <p className="self-start rounded-xl border border-primary/25 bg-primary/10 p-5 text-base leading-relaxed text-heading/90">
                <strong className="text-primary">Why it matters. </strong>
                {issue.headline.why}
              </p>
            )}
            {issue.headline.soWhatTitle && (
              <div id="takeaways" className="self-start scroll-mt-28 rounded-xl border border-primary/25 bg-primary/10 p-5">
                <h3 className="text-xl font-semibold">{issue.headline.soWhatTitle}</h3>
                <ol className="mt-3 list-decimal space-y-3 pl-5 marker:font-semibold marker:text-primary">
                  {issue.takeaways.map((t) => (
                    <li key={t} className="pl-1 text-sm leading-relaxed text-heading/90">
                      {t}
                    </li>
                  ))}
                </ol>
              </div>
            )}
            </div>
          </article>
        </div>
      </section>

      {issue.sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-28 py-8">
          <div className="mx-auto w-full max-w-6xl px-6">
            <h2 className="text-2xl font-semibold md:text-3xl">{section.title}</h2>
            {section.intro && <p className="mt-2 text-sm text-secondary/75">{section.intro}</p>}
            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              {section.items.map((item) => (
                <article key={item.title} className="card-glow p-6 lg:last:odd:col-span-2">
                  <span className="chip"><Marked text={item.region} /></span>
                  <h3 className="mt-3 text-xl font-semibold leading-snug"><Marked text={item.title} /></h3>
                  {item.refs && <Refs refs={item.refs} />}
                  <p className="mt-3 text-sm leading-relaxed text-secondary/80 md:text-base"><Marked text={item.body} /></p>
                  <p className="mt-4 text-sm leading-relaxed text-secondary/85">
                    <strong className="text-primary">Why it matters. </strong>
                    <Marked text={item.why} />
                  </p>
                  <Sources sources={item.sources} />
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      {issue.radar && issue.radar.length > 0 && (
        <section id="radar" className="scroll-mt-28 py-8">
          <div className="mx-auto w-full max-w-6xl px-6">
            <h2 className="text-2xl font-semibold md:text-3xl">Technology radar</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {issue.radar.map((t) => (
                <li key={t.title} className="card-glow p-5">
                  <span className={`inline-block rounded-full border border-current px-2.5 font-mono text-xs font-semibold uppercase leading-6 tracking-wide ${RADAR_TONE[t.status]}`}>
                    {t.status}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold leading-snug">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-secondary/80">{t.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {issue.comingUp && issue.comingUp.length > 0 && (
        <section id="coming-up" className="scroll-mt-28 py-8">
          <div className="mx-auto w-full max-w-6xl px-6">
            <h2 className="text-2xl font-semibold md:text-3xl">{issue.comingUpTitle ?? "Coming up"}</h2>
            <ol className="mt-5 border-t border-[var(--line)]">
              {issue.comingUp.map((c) => (
                <li key={c.date + c.text.slice(0, 20)} className="grid gap-1 border-b border-[var(--line)] py-4 text-base leading-relaxed text-secondary/85 md:grid-cols-[170px_minmax(0,1fr)] md:gap-6">
                  <span className={`font-semibold ${c.major ? "text-[var(--warn)]" : "text-heading"}`}>{c.date}</span>
                  <span className="max-w-text">{c.text}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs text-secondary/70">
              Full list on the <Link href="/regulatory-calendar" className="text-primary hover:text-heading">regulatory calendar</Link>.
            </p>
          </div>
        </section>
      )}

      {issue.sourceList && issue.sourceList.length > 0 && (
        <section id="sources" className="scroll-mt-28 py-8">
          <div className="mx-auto w-full max-w-6xl px-6">
            <h2 className="text-2xl font-semibold md:text-3xl">Sources</h2>
            <ol className="mt-5 list-decimal gap-x-12 space-y-2 pl-6 text-sm leading-relaxed text-secondary/85 md:columns-2">
              {issue.sourceList.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:text-heading">
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
            {issue.method && <p className="mt-5 max-w-text text-sm leading-relaxed text-secondary/75">{issue.method}</p>}
          </div>
        </section>
      )}

      <section id={issue.headline.soWhatTitle ? undefined : "takeaways"} className="scroll-mt-28 py-8">
        <div className="mx-auto w-full max-w-6xl px-6">
          {!issue.headline.soWhatTitle && (
            <div className="card-glow p-7">
              <h2 className="text-2xl font-semibold">Practitioner takeaways</h2>
              <p className="mt-1 text-xs text-secondary/70">The author&apos;s own view, not regulatory advice.</p>
              <ul className="mt-5 space-y-3">
                {issue.takeaways.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm leading-relaxed text-secondary/85">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {issue.related && issue.related.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-semibold text-heading">Related reading</h2>
              <ul className="mt-3 space-y-2">
                {issue.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-heading">
                      {r.label} <ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div id="subscribe" className={`card-glow scroll-mt-28 p-6 md:p-7${issue.headline.soWhatTitle ? "" : " mt-8"}`}>
            <h2 className="text-2xl font-semibold">Get {NEWSLETTER_NAME} by email</h2>
            <p className="mb-5 mt-2 text-sm leading-relaxed text-secondary/80">
              One short weekly briefing on finance regulation, AI regulation and technology.
            </p>
            <SubscribeForm />
            <p className="mt-3 text-sm text-secondary/75">
              Free. You confirm your address on Substack, which sends the emails. Unsubscribe at any time.
            </p>
          </div>
          {issue.disclaimer && <p className="mt-8 max-w-text text-sm leading-relaxed text-secondary/80">{issue.disclaimer}</p>}
          <p className="mt-8 max-w-text text-xs leading-relaxed text-secondary/70">
            Educational content, not legal, regulatory or investment advice. Facts are drawn from the linked sources and should
            be checked against the primary documents. The weekly drafting is assisted by AI and reviewed by the author before
            publication.
          </p>
          <Link href="/books" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-heading">
            Go deeper in the book <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
