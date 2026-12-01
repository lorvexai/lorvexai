import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://lorvexai.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Resources for AI governance in banks | LorvexAI",
  description:
    "Templates, a regulatory calendar, a RegTech and AI radar and a model change tracker for risk, compliance and model governance teams in banks.",
  alternates: { canonical: "/resources" },
  openGraph: {
    title: "Resources | LorvexAI",
    description: "Templates, a crosswalk, a calculator and trackers for AI governance, model risk and regulatory reporting teams.",
    url: "/resources",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "LorvexAI" }]
  }
};

type Resource = { title: string; blurb: string; href?: string; cta?: string };

// Items without an href are shown as coming soon and listed last.
const RESOURCES: Resource[] = [
  {
    title: "Toolkit",
    blurb: "Three Excel templates: an AI model inventory, a use-case risk tiering worksheet and a vendor model change log. Free to download.",
    href: "/toolkit",
    cta: "Open the toolkit"
  },
  {
    title: "Regulatory calendar",
    blurb: "Dates for AI and financial regulation across the EU, UK and US, each linked to a source.",
    href: "/regulatory-calendar",
    cta: "See the calendar"
  },
  {
    title: "RegTech Radar",
    blurb: "What is live, what is being built and what to watch in AI and RegTech for banks.",
    href: "/radar",
    cta: "See the radar"
  },
  {
    title: "Model Watch",
    blurb: "Major model releases, retirements and terms changes from AI vendors, read as a regulated bank would read them.",
    href: "/model-watch",
    cta: "Read Model Watch"
  },
  {
    title: "Crosswalk",
    blurb: "Seven governance themes mapped across PRA SS1/23, US SR 26-2, the EU AI Act, NIST AI RMF and ISO/IEC 42001, with links to primary sources.",
    href: "/crosswalk",
    cta: "Open the crosswalk"
  },
  {
    title: "Tools",
    blurb: "A browser calculator that scores a use case on nine factors and suggests a risk tier. Nothing is stored.",
    href: "/tools",
    cta: "Open the calculator"
  }
];

export default function ResourcesPage() {
  return (
    <section className="section pt-12 md:pt-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Resources | LorvexAI",
          url: `${SITE}/resources/`,
          description: "Templates, a crosswalk, a calculator and trackers for AI governance, model risk and regulatory reporting teams."
        }}
      />
      <div className="mx-auto w-full max-w-6xl px-6">
        <p className="chip">Resources</p>
        <h1 className="mt-5 text-4xl font-bold leading-tight text-heading md:text-5xl">Resources</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary/85">
          Working material for risk, compliance and model governance teams. Some of it is a template you can download and adapt.
          Some of it is a tracker that is updated as sources change. Each item says what it is and what it is not.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {RESOURCES.map((r) => {
            const body = (
              <>
                <h2 className="text-xl font-semibold text-heading">{r.title}</h2>
                <p className="mt-2 text-base leading-relaxed text-secondary/80">{r.blurb}</p>
                {r.href ? (
                  <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    {r.cta} <ArrowRight size={14} aria-hidden="true" />
                  </p>
                ) : (
                  <p className="mt-4 font-mono text-xs uppercase tracking-[0.12em] text-secondary/80">Coming soon</p>
                )}
              </>
            );
            return r.href ? (
              <Link key={r.title} href={r.href} className="card-solid group block p-6">
                {body}
              </Link>
            ) : (
              <div key={r.title} className="rounded-2xl border border-dashed border-secondary/40 bg-background/40 p-6">
                {body}
              </div>
            );
          })}
        </div>

        <p className="mt-12 max-w-3xl text-xs leading-relaxed text-secondary/70">
          Educational material and personal opinion, based on public sources. Not legal, regulatory, model validation or other
          professional advice. See the <Link href="/disclaimers" className="text-primary underline underline-offset-2">disclaimers</Link>.
        </p>
      </div>
    </section>
  );
}
