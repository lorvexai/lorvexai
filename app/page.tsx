import type { Metadata } from "next";
import Link from "next/link";
import { getIssues, formatIssueDate } from "@/utils/newsletter";
import { getAllPosts } from "@/utils/posts";
import { CALENDAR, CALENDAR_REVIEWED } from "@/utils/calendar";
import { NEWSLETTER_NAME, NEWSLETTER_URL } from "@/utils/site";


export const metadata: Metadata = {
  alternates: { canonical: "/" }
};

const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "LorvexAI",
      url: "https://lorvexai.com/",
      description: "Books, articles and a weekly briefing on governed AI for banking, finance and risk."
    },
    {
      "@type": "Person",
      name: "Sreedhara Reddy Kotha",
      url: "https://lorvexai.com/about/",
      jobTitle: "Finance and AI consultant and author",
      sameAs: ["https://www.linkedin.com/in/sreekotha/"]
    }
  ]
};

const FLOW = [
  ["Regulatory question", "Scope and entity"],
  ["Retrieve rule and evidence", "Only versions in force"],
  ["Verify evidence", "Does the passage support the claim?"],
  ["Answer with citations", "A reviewer signs off"]
];

const WRAP = "mx-auto w-full max-w-6xl px-6";
const RULE = "border-b border-[var(--line)]";
const MORE = "text-sm font-semibold text-primary underline underline-offset-4";

export default function HomePage() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const issue = getIssues().find((i) => i.status === "published");
  const posts = getAllPosts();
  const seriesParts = posts
    .filter((p) => p.series && p.seriesPart)
    .sort((x, y) => (x.seriesPart ?? 0) - (y.seriesPart ?? 0));
  const watch = posts.find((p) => p.title.startsWith("Model Watch"));
  const article = posts.find((p) => p.slug === "ss1-23-and-llms-what-model-risk-teams-should-do") ?? posts.find((p) => p !== watch);
  const side = [watch && { label: "Model Watch", post: watch }, article && { label: "Article", post: article }].filter(
    (x): x is { label: string; post: (typeof posts)[number] } => Boolean(x)
  );
  // Evaluated at build time: the site is a static export.
  const today = new Date().toISOString().slice(0, 10);
  const ahead = CALENDAR.filter((e) => e.sort >= today).slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON_LD) }} />

      <section className={RULE}>
        <div className={`${WRAP} grid gap-10 py-12 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-16`}>
          <div>
            <p className="chip">Governed AI for banking, risk and regulatory reporting</p>
            <h1 className="mt-4 text-4xl leading-[1.12] md:text-6xl">AI you can govern, audit and defend.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">
              Independent insights and practical designs for AI in banking, financial risk, compliance and regulatory reporting.
            </p>
            <p className="mt-3 max-w-xl text-base text-secondary/75">
              By Sreedhara Reddy Kotha, author and practitioner with over 20 years in banking and financial technology.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={issue ? `/newsletter/${issue.slug}` : "/newsletter"} className="btn-primary min-h-11 text-sm">
                Read this week&apos;s Brief
              </Link>
              <Link href={seriesParts[0] ? `/articles/${seriesParts[0].slug}` : "/articles"} className="btn-outline min-h-11 text-sm font-semibold">
                Explore the AWB Build
              </Link>
            </div>
            <p className="mt-4 text-sm">
              New here? <Link href="/start-here" className={MORE}>Start here</Link>
            </p>
          </div>
          <figure aria-label="How a question becomes a cited answer">
            <ol>
              {FLOW.map(([title, text], i) => (
                <li key={title} className="relative mb-4 flex gap-4 rounded border border-[var(--line)] bg-surface p-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-primary text-sm font-semibold text-primary">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-semibold leading-snug text-heading">{title}</span>
                    <span className="block text-sm text-secondary/75">{text}</span>
                  </span>
                  {i < FLOW.length - 1 && <span aria-hidden="true" className="absolute left-[27px] top-full h-4 border-l-2 border-primary" />}
                </li>
              ))}
            </ol>
            <p className="rounded border-2 border-dashed border-amber-700 p-3 text-sm dark:border-amber-400">
              <strong className="block text-heading">Not enough evidence at step 3?</strong>
              Refuse and pass to a person, with the reason logged.
            </p>
          </figure>
        </div>
      </section>

      <section className={RULE}>
        <div className={`${WRAP} py-12`}>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-3xl md:text-4xl">Latest</h2>
            <Link href="/articles" className={MORE}>View all insights</Link>
          </div>
          <div className="mt-5 grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
            {issue && (
              <article className="border-t-[3px] border-[rgb(var(--color-heading-rgb))] pt-4">
                <p className="text-sm text-secondary/70">
                  {NEWSLETTER_NAME} {issue.number} · {formatIssueDate(issue.date)}
                </p>
                <h3 className="mt-2 text-2xl leading-tight md:text-3xl">
                  <Link href={`/newsletter/${issue.slug}`} className="hover:underline">{issue.title}</Link>
                </h3>
                <p className="mt-3">{issue.summary}</p>
              </article>
            )}
            <ul>
              {side.map(({ label, post }) => (
                <li key={post.slug} className="border-t border-[var(--line)] py-4">
                  <p className="text-sm text-secondary/70">{label} · {post.date}</p>
                  <h3 className="mt-1 text-xl leading-snug">
                    <Link href={`/articles/${post.slug}`} className="hover:underline">{post.title}</Link>
                  </h3>
                  <p className="mt-1 line-clamp-3 text-base">{post.excerpt}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="feature-band">
        <div className={`${WRAP} grid grid-cols-[90px_1fr] items-start gap-4 py-7 md:grid-cols-[120px_1fr] md:items-center md:gap-7`}>
          <Link href="/books" aria-label="About the book">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${base}/books/title_page.jpg`} alt="Cover of AI for Financial Risk, Compliance and Regulatory Reporting" width={240} height={360} className="w-full" />
          </Link>
          <div>
            <p className="chip">The book</p>
            <h2 className="mt-1 text-xl md:text-2xl">AI for Financial Risk, Compliance and Regulatory Reporting</h2>
            <p className="mt-1 text-base">Production Systems and Architecture for Modern Banking.</p>
            <p className="mt-2 hidden text-base md:block">
              16 chapters covering 31 AI systems across financial risk, compliance, regulatory reporting and model governance.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/books/sample-chapter" className="btn-primary min-h-11 text-sm">Read a sample chapter</Link>
              <Link href="/books" className="btn-outline min-h-11 text-sm font-semibold">Explore the book</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={RULE}>
        <div className={`${WRAP} py-12`}>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-3xl md:text-4xl">Dates ahead</h2>
            <p className="flex gap-4">
              <Link href="/regulatory-calendar" className={MORE}>Calendar</Link>
              <Link href="/radar" className={MORE}>Radar</Link>
            </p>
          </div>
          <ul className="mt-4">
            {ahead.map((e) => (
              <li key={`${e.sort}-${e.area}`} className="grid gap-1 border-b border-[var(--line)] py-4 text-base md:grid-cols-[160px_140px_1fr_auto] md:gap-4">
                <span className="font-semibold text-heading">{e.date}</span>
                <span>{e.area}</span>
                <span>
                  {e.text}
                  <a href={e.source.url} target="_blank" rel="noopener noreferrer" className={`${MORE} block`}>{e.source.label}</a>
                </span>
                <span className="justify-self-start self-start rounded-sm border border-current px-2 text-xs font-semibold leading-6">{e.status}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-secondary/70">Calendar last reviewed {CALENDAR_REVIEWED}</p>
        </div>
      </section>

      <section className={RULE}>
        <div className={`${WRAP} py-12`}>
          <h2 className="text-3xl md:text-4xl">The AWB Build</h2>
          <p className="mt-3 max-w-2xl text-secondary/80">
            Follow a fictional UK bank as it develops a regulatory AI assistant, from an early prototype to a controlled system
            with citations, permissions, human oversight and audit evidence.
          </p>
          <ol className="mt-6 grid gap-x-6 md:grid-cols-3">
            {seriesParts.map((p) => (
              <li key={p.slug} className="border-t-2 border-primary pb-5 pt-3">
                <span className="block text-xs font-semibold text-primary">Part {p.seriesPart}</span>
                <Link href={`/articles/${p.slug}`} className="text-heading hover:underline">{p.title}</Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={RULE}>
        <div className={`${WRAP} grid gap-4 py-8 md:grid-cols-[1fr_auto] md:items-center md:gap-10`}>
          <div>
            <h2 className="text-2xl">Stay informed on AI and regulation in banking</h2>
            <p className="mt-1">One weekly email covering what changed, why it matters and what banking teams should consider doing next.</p>
          </div>
          <div>
            <p className="flex flex-wrap items-center gap-4">
              <a href={NEWSLETTER_URL} target="_blank" rel="noopener noreferrer" className="btn-primary min-h-11 text-sm">Subscribe on Substack</a>
              <Link href="/newsletter" className={MORE}>All issues</Link>
            </p>
            <p className="mt-2 text-sm text-secondary/70">Free. Unsubscribe at any time.</p>
          </div>
        </div>
      </section>

      <section>
        <div className={`${WRAP} py-12`}>
          <h2 className="text-2xl md:text-3xl">Who writes this</h2>
          <p className="mt-3 max-w-3xl">
            Sreedhara Reddy Kotha has over 20 years in finance technology, risk and regulatory reporting, and wrote the book above.
          </p>
          <p className="mt-1 text-sm text-secondary/70">LorvexAI is independent and does not represent any employer, client or regulator.</p>
          <p className="mt-3 flex gap-4">
            <Link href="/about" className={MORE}>About the author</Link>
            <a href="https://www.linkedin.com/in/sreekotha/" target="_blank" rel="noopener noreferrer" className={MORE}>LinkedIn</a>
          </p>
        </div>
      </section>
    </>
  );
}
