import type { Metadata } from "next";
import Link from "next/link";
import { getIssues, formatIssueDate } from "@/utils/newsletter";
import { getAllPosts } from "@/utils/posts";
import BookCard from "@/components/BookCard";
import UpcomingDates from "@/components/UpcomingDates";
import EvidenceFlow from "@/components/EvidenceFlow";
import { BOOK_READERS, BOOK_SUMMARY } from "@/utils/book-readers";
import { CALENDAR, CALENDAR_REVIEWED } from "@/utils/calendar";
import { AWB_BUILD_SERIES, NEWSLETTER_NAME, NEWSLETTER_URL } from "@/utils/site";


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

const WRAP = "mx-auto w-full max-w-6xl px-6";
const RULE = "border-b border-[var(--line)]";
const MORE = "text-sm font-semibold text-primary underline underline-offset-4";

const GOALS = [
  { href: "/books", title: "Read the book", text: "See what is inside, who it is for and where to buy it." },
  { href: "/learn", title: "Learn step by step", text: "Free reading paths for risk teams, builders and senior leaders." },
  { href: "/learn#templates", title: "Get a template", text: "Excel templates and one-page cheatsheets you can adapt at work." },
  { href: "/regulatory-calendar", title: "Track regulation", text: "EU, UK and US dates for AI and financial regulation, each with a source." }
];

export default function HomePage() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const issue = getIssues().find((i) => i.status === "published");
  const posts = getAllPosts();
  const seriesParts = posts
    .filter((p) => p.series === AWB_BUILD_SERIES && p.seriesPart)
    .sort((x, y) => (x.seriesPart ?? 0) - (y.seriesPart ?? 0));
  const watch = posts.find((p) => p.title.startsWith("Model Watch"));
  const article = posts.find((p) => p.slug === "ss1-23-and-llms-what-model-risk-teams-should-do") ?? posts.find((p) => p !== watch);
  const side = [watch && { label: "Model Watch", post: watch }, article && { label: "Article", post: article }].filter(
    (x): x is { label: string; post: (typeof posts)[number] } => Boolean(x)
  );
  // Built with spare dates, so UpcomingDates can still show three after some have passed.
  const today = new Date().toISOString().slice(0, 10);
  const ahead = CALENDAR.filter((e) => e.sort >= today).slice(0, 12);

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
              By Sreedhara Reddy Kotha, author and practitioner in finance, risk and regulatory reporting at global banks.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/books" className="btn-primary min-h-11 text-sm">
                Explore the book
              </Link>
              <Link href={issue ? `/newsletter/${issue.slug}` : "/newsletter"} className="btn-outline min-h-11 text-sm font-semibold">
                Read this week&apos;s Brief
              </Link>
            </div>
            <p className="mt-4 text-sm">
              New here? <Link href="/start-here" className={MORE}>Start here</Link>
            </p>
          </div>
          <EvidenceFlow />
        </div>
      </section>

      <section className={RULE}>
        <div className={`${WRAP} py-10`}>
          <h2 className="text-2xl md:text-3xl">What would you like to do?</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GOALS.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="card-solid group block h-full p-5">
                  <h3 className="text-xl group-hover:underline">{g.title}</h3>
                  <p className="mt-1 text-base">{g.text}</p>
                </Link>
              </li>
            ))}
          </ul>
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
        <div className={`${WRAP} py-10 md:py-12`}>
          <BookCard
            title="AI for Financial Risk, Compliance and Regulatory Reporting"
            cover={{ src: "/books/title_page.jpg", alt: "Cover of AI for Financial Risk, Compliance and Regulatory Reporting" }}
            audience="Risk, compliance and model risk teams, engineers, architects and senior leaders in banking."
            inside={BOOK_SUMMARY}
            formats="Paperback, Kindle and Leanpub (ebook)."
            action={{ href: "/books", label: "Explore the book" }}
            secondary={{ href: "/books/sample-chapter", label: "Read a sample chapter" }}
          />
          <h3 className="mt-9 text-xl md:text-2xl">Which path is yours?</h3>
          <ul className="mt-3 grid gap-x-8 md:grid-cols-2">
            {BOOK_READERS.map((r) => (
              <li key={r.id} className="border-t border-[var(--line)]">
                {/* A plain link, so the browser scrolls to the matching entry and highlights it. */}
                <a href={`${base}/books/#${r.id}`} className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 py-2 text-base hover:underline">
                  <span className="font-semibold text-heading">{r.who}</span>
                  <span className="text-sm text-primary">{r.chapters}</span>
                </a>
              </li>
            ))}
          </ul>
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
            <UpcomingDates dates={ahead.map((e) => e.sort)} limit={3}>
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
            </UpcomingDates>
          </ul>
          <p className="mt-2 text-sm text-secondary/70">Calendar last reviewed {CALENDAR_REVIEWED}</p>
        </div>
      </section>

      <section className={RULE}>
        <div className={`${WRAP} py-12`}>
          <h2 className="text-3xl md:text-4xl">The AWB Build</h2>
          <p className="mt-3 max-w-text text-secondary/80">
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
          <p className="mt-3 max-w-text">
            Sreedhara Reddy Kotha has led and contributed to finance, risk and regulatory reporting programmes at global banks, and wrote the book above.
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
