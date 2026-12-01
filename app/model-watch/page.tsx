import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { getAllPosts } from "@/utils/posts";
import { isModelWatch } from "@/utils/modelWatch";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://lorvexai.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Model Watch: AI model changes read as a bank would | LorvexAI",
  description:
    "Major model releases, retirements and terms changes from Anthropic, OpenAI and Google, explained for banks' model inventories, validation and deprecation planning.",
  alternates: { canonical: "/model-watch" },
  openGraph: {
    title: "Model Watch | LorvexAI",
    description: "Major AI model changes from Anthropic, OpenAI and Google, read as a regulated bank would read them.",
    url: "/model-watch",
    type: "website"
  }
};

export default function ModelWatchPage() {
  const posts = getAllPosts()
    .filter(isModelWatch)
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

  return (
    <section className="section pt-12 md:pt-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Model Watch | LorvexAI",
          url: `${SITE}/model-watch/`,
          description: "Major AI model changes from Anthropic, OpenAI and Google, read as a regulated bank would read them."
        }}
      />
      <div className="mx-auto w-full max-w-4xl px-6">
        <p className="chip">Model Watch</p>
        <h1 className="mt-5 text-4xl font-bold leading-tight text-heading md:text-5xl">
          AI model changes, read as a bank would
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary/85">
          Models change underneath the systems that use them. A model is retired, a version is routed to a newer one, or a
          retention term changes, and a bank has to decide whether its inventory, validation and approvals still hold. Model
          Watch records the changes from Anthropic, OpenAI and Google that are likely to matter to a regulated bank, with
          links to each vendor&apos;s own notes.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="card-solid p-5">
            <h2 className="text-base font-semibold text-heading">What counts as major</h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary/80">
              A new model family, version or tier. The retirement or deprecation of a widely used model. A change to safety,
              retention or data-handling terms that affects enterprise use. Minor point updates, pricing tweaks and feature
              flags are left out unless they change behaviour or terms.
            </p>
          </div>
          <div className="card-solid p-5">
            <h2 className="text-base font-semibold text-heading">How each entry works</h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary/80">
              What changed, from the vendor&apos;s own pages. What it means for a bank&apos;s model inventory and revalidation.
              A short checklist. Anything not confirmed from a primary page is left out or listed as a limit.
            </p>
          </div>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-secondary/80">
          The drafting assistant is Claude, made by Anthropic, one of the vendors covered. Coverage of Claude, OpenAI and
          Gemini follows the same template, and entries do not rank models or compare benchmarks. They are personal opinion,
          not professional advice.
        </p>

        <h2 className="mt-12 text-2xl font-semibold text-heading">Latest entries</h2>
        {posts.length === 0 ? (
          <p className="mt-4 text-base text-secondary/80">The first entry is on its way.</p>
        ) : (
          <ul className="mt-5 space-y-4">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/articles/${p.slug}`} className="card-solid group block p-5 md:p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">{p.date}</p>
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
          </ul>
        )}

        <p className="mt-8 text-sm text-secondary/80">
          <Link href="/articles" className="font-semibold text-primary hover:text-heading">All articles</Link>
        </p>
      </div>
    </section>
  );
}
