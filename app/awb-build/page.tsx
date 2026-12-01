import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { getAllPosts } from "@/utils/posts";
import { NEWSLETTER_NAME } from "@/utils/site";

const SERIES_NAME = "The AWB Build";
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://lorvexai.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "The AWB Build: a regulatory AI assistant a bank can defend | LorvexAI",
  description:
    "A complete six-part series following a fictional UK bank from a convincing RAG demo to citations, agent permissions, human review and audit evidence.",
  alternates: { canonical: "/awb-build" },
  openGraph: {
    title: "The AWB Build | LorvexAI",
    description: "Six parts on building a regulatory AI assistant that a bank can govern, audit and defend.",
    url: "/awb-build",
    type: "website"
  }
};

export default function AwbBuildPage() {
  const parts = getAllPosts()
    .filter((p) => p.series === SERIES_NAME && p.seriesPart)
    .sort((a, b) => (a.seriesPart ?? 0) - (b.seriesPart ?? 0));
  const total = parts[0]?.seriesTotal ?? parts.length;
  const complete = parts.length >= total;
  const minutes = parts.reduce((sum, p) => sum + p.readingTime, 0);

  return (
    <section className="section pt-12 md:pt-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWorkSeries",
          name: SERIES_NAME,
          description: "A six-part series on building a regulatory AI assistant that a bank can govern, audit and defend.",
          url: `${SITE}/awb-build/`,
          inLanguage: "en-GB",
          author: { "@type": "Person", name: "Sreedhara Reddy Kotha", url: `${SITE}/about/` },
          hasPart: parts.map((p) => ({ "@type": "Article", name: p.title, url: `${SITE}/articles/${p.slug}/` }))
        }}
      />
      <div className="mx-auto w-full max-w-4xl px-6">
        <p className="chip">{complete ? `Complete: all ${total} parts published` : `${parts.length} of ${total} parts published`}</p>
        <h1 className="mt-5 text-4xl font-bold leading-tight text-heading md:text-5xl">{SERIES_NAME}</h1>
        <p className="mt-3 text-xl text-secondary/90">A regulatory AI assistant a bank can defend</p>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary/85">
          Follow Avon &amp; Wessex Bank (AWB), a fictional UK bank, as it takes a regulatory AI assistant from a convincing demo
          to something it can govern, audit and defend. Each part looks at one design decision, the controls around it and the
          evidence a validator or auditor would ask for.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="card-solid p-5">
            <h2 className="text-base font-semibold text-heading">Who it is for</h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary/80">
              Technology, risk, compliance and model governance teams in banks and other regulated firms.
            </p>
          </div>
          <div className="card-solid p-5">
            <h2 className="text-base font-semibold text-heading">How to read it</h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary/80">
              In order. Each part builds on the one before. About {minutes} minutes in total.
            </p>
          </div>
          <div className="card-solid p-5">
            <h2 className="text-base font-semibold text-heading">What AWB is</h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary/80">
              A fictional case study from the book. It is not a real institution and the parts are not advice.
            </p>
          </div>
        </div>

        <h2 className="mt-12 text-2xl font-semibold text-heading">The six parts, in reading order</h2>
        <ol className="mt-5 space-y-4">
          {parts.map((p) => (
            <li key={p.slug}>
              <Link href={`/articles/${p.slug}`} className="card-solid group block p-5 md:p-6">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">Part {p.seriesPart}</p>
                <h3 className="mt-1 text-xl font-semibold leading-snug text-heading">{p.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-secondary/80">{p.excerpt}</p>
                <p className="mt-3 flex items-center gap-4 text-sm text-secondary/70">
                  <span className="inline-flex items-center gap-1">
                    <Clock size={13} aria-hidden="true" /> {p.readingTime} min read
                  </span>
                  <span className="ml-auto inline-flex items-center gap-1 font-semibold text-primary">
                    Read <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </p>
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-wrap gap-3">
          {parts[0] && (
            <Link href={`/articles/${parts[0].slug}`} className="btn-primary min-h-11 text-sm">
              Start with Part 1 <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
          <Link href="/books/sample-chapter" className="btn-outline min-h-11 text-sm font-semibold">Read a sample chapter of the book</Link>
          <Link href="/newsletter" className="btn-outline min-h-11 text-sm font-semibold">Read the {NEWSLETTER_NAME}</Link>
        </div>
        <p className="mt-6 text-sm text-secondary/80">
          <Link href="/articles" className="font-semibold text-primary hover:text-heading">All articles</Link>
        </p>
      </div>
    </section>
  );
}
