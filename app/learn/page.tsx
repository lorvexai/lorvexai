import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { CHEATSHEETS } from "@/utils/cheatsheets";
import { LEARN_PATHS } from "@/utils/learn";

const DESCRIPTION =
  "Free guided paths on governed AI in banking, for risk and compliance teams, builders and senior leaders. No sign-up.";

export const metadata: Metadata = {
  title: "Learn: Guided Paths on Governed AI in Banking | LorvexAI",
  description: DESCRIPTION,
  alternates: { canonical: "/learn" },
  openGraph: { title: "Learn | LorvexAI", description: DESCRIPTION, url: "/learn", type: "website", images: ["/og-image.png"] }
};

export default function LearnPage() {
  return (
    <section className="section">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Learn", description: DESCRIPTION, url: "https://lorvexai.com/learn/" }} />
      <div className="mx-auto w-full max-w-6xl px-6">
        <h1 className="text-4xl md:text-5xl">Learn</h1>
        <p className="mt-4 max-w-text text-lg leading-relaxed">
          Short reading paths on AI that a bank can govern, audit and defend. Pick the one closest to your job and follow the
          steps in order. Everything is free, with no sign-up.
        </p>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {LEARN_PATHS.map((p) => (
            <li key={p.slug}>
              <Link href={`/learn/${p.slug}`} className="card-solid group flex h-full flex-col p-6">
                <h2 className="text-2xl group-hover:underline">{p.title}</h2>
                <p className="mt-2 text-base">{p.summary}</p>
                <p className="mt-auto pt-4 text-sm font-semibold text-primary">{p.steps.length} steps</p>
              </Link>
            </li>
          ))}
        </ul>
        <h2 id="templates" className="mt-12 scroll-mt-6 text-3xl">Cheatsheets and templates</h2>
        <p className="mt-2 max-w-text">Read each one online. Three come as a one-page PDF, and three come with an Excel template you can adapt.</p>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {CHEATSHEETS.map((c) => (
            <li key={c.slug}>
              <Link href={`/learn/cheatsheets/${c.slug}`} className="card-solid group block h-full p-6">
                <p className="chip">{c.template ? "Excel template" : "PDF"}</p>
                <h3 className="mt-1 text-xl group-hover:underline">{c.title}</h3>
                <p className="mt-2 text-base">{c.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          Looking for something specific?{" "}
          <Link href="/articles" className="font-semibold text-primary underline underline-offset-4">Browse all articles</Link>
        </p>
      </div>
    </section>
  );
}
