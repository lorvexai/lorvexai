import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { CROSSWALK_CHECKED, FRAMEWORKS, OTHER_US, THEMES } from "@/utils/crosswalk";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://lorvexai.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "AI governance crosswalk: PRA SS1/23, US SR 26-2, EU AI Act, NIST, ISO 42001 | LorvexAI",
  description:
    "Seven themes mapped across PRA SS1/23, US SR 26-2, the EU AI Act, NIST AI RMF and ISO/IEC 42001, with status notes and links to primary sources.",
  alternates: { canonical: "/crosswalk" },
  openGraph: {
    title: "AI governance crosswalk | LorvexAI",
    description: "How five AI governance frameworks treat inventory, tiering, validation, vendors and generative AI.",
    url: "/crosswalk",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "LorvexAI" }]
  }
};

export default function CrosswalkPage() {
  return (
    <section className="section pt-12 md:pt-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "AI governance crosswalk | LorvexAI",
          url: `${SITE}/crosswalk/`,
          description: "Seven governance themes mapped across five AI and model risk frameworks."
        }}
      />
      <div className="mx-auto w-full max-w-5xl px-6">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">Last checked against sources {CROSSWALK_CHECKED}</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight text-heading md:text-5xl">AI governance crosswalk</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-secondary/85">
          How five frameworks treat the same seven questions a model governance team has to answer: inventory, tiering,
          governance, validation, vendors, monitoring and generative AI. Each cell paraphrases the framework. Where I have not
          checked the primary text, the cell says so.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="card-solid p-5">
            <h2 className="text-base font-semibold text-heading">How to read it</h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary/80">
              This is my indicative reading, not an official mapping by any regulator or standards body. The frameworks differ in
              status: two are supervisory guidance, one is law, one is voluntary and one is a certifiable standard. Lining up
              the same theme shows where they agree, not that meeting one means meeting another.
            </p>
          </div>
          <div className="card-solid p-5">
            <h2 className="text-base font-semibold text-heading">Two changes to note</h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary/80">
              In the US, SR 26-2 replaced SR 11-7 in April 2026, and it puts generative and agentic AI outside its scope. In the
              EU, the Digital Omnibus moved the Annex III high-risk date to 2 December 2027. Older material may still cite the
              previous position.
            </p>
          </div>
        </div>

        <h2 className="mt-12 text-2xl font-semibold text-heading">The five frameworks</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {FRAMEWORKS.map((f) => (
            <article key={f.id} className="card-solid p-5">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">{f.region}</p>
              <h3 className="mt-1 text-lg font-semibold text-heading">{f.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary/80">{f.status}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {f.sources.map((s) => (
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
            </article>
          ))}
        </div>

        <h2 className="mt-14 text-2xl font-semibold text-heading">Seven themes</h2>
        <div className="mt-5 space-y-6">
          {THEMES.map((t) => (
            <article key={t.id} id={t.id} className="card-solid p-6">
              <h3 className="text-xl font-semibold text-heading">{t.title}</h3>
              <p className="mt-1 text-sm text-secondary/70">{t.question}</p>
              <dl className="mt-4 grid gap-4 md:grid-cols-2">
                {FRAMEWORKS.map((f) => (
                  <div key={f.id}>
                    <dt className="text-sm font-semibold text-heading">{f.name}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-secondary/80">{t.cells[f.id]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <h2 className="mt-14 text-2xl font-semibold text-heading">Other US sources</h2>
        <p className="mt-1 text-sm text-secondary/75">
          Narrower items that US banks and other financial firms may come across. State laws such as Colorado&apos;s are tracked
          on the <Link href="/radar" className="text-primary underline underline-offset-2">radar</Link>.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {OTHER_US.map((o) => (
            <article key={o.title} className="card-solid p-5">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">{o.date}</p>
              <h3 className="mt-1 text-lg font-semibold text-heading">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary/80">{o.text}</p>
              <a
                href={o.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 rounded-full border border-secondary/20 px-3 py-1 text-xs text-secondary/75 transition hover:border-primary/50 hover:text-primary"
              >
                {o.source.label}
                <ArrowUpRight size={11} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-secondary/25 p-6">
          <h2 className="text-base font-semibold text-heading">Limits and not professional advice</h2>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-secondary/80">
            This page summarises public sources and gives personal opinion. It is not legal, regulatory, model validation or
            other professional advice, and it does not show that any firm meets any requirement. Summaries can miss detail:
            check paragraph references, scope and dates against the primary documents before you act, and note that the PRA
            paragraph references were taken from a copy of SS1/23 and should be confirmed in the PRA Rulebook. Sources change.
            If you find an error, please <Link href="/contact" className="text-primary underline underline-offset-2">get in touch</Link>. Changes that matter are recorded on the <Link href="/corrections" className="text-primary underline underline-offset-2">corrections page</Link>.
            See also the <Link href="/regulatory-calendar" className="text-primary underline underline-offset-2">regulatory calendar</Link> and the{" "}
            <Link href="/disclaimers" className="text-primary underline underline-offset-2">disclaimers</Link>.
          </p>
        </div>
        <p className="mt-6 text-sm text-secondary/80">
          <Link href="/resources" className="font-semibold text-primary hover:text-heading">All resources</Link>
        </p>
      </div>
    </section>
  );
}
