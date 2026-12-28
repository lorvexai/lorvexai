import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BookCard from "@/components/BookCard";
import JsonLd from "@/components/JsonLd";
import { BOOK_SUMMARY } from "@/utils/book-readers";
import { CHEATSHEETS, cheatsheetKind } from "@/utils/cheatsheets";
import { LEARN_PATHS, getLearnSteps } from "@/utils/learn";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return LEARN_PATHS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const path = LEARN_PATHS.find((p) => p.slug === params.slug);
  if (!path) return {};
  const url = `/learn/${path.slug}`;
  return {
    title: `${path.title}: Learning Path | LorvexAI`,
    description: path.summary,
    alternates: { canonical: url },
    openGraph: { title: `${path.title} | Learn | LorvexAI`, description: path.summary, url, type: "website", images: ["/og-image.png"] }
  };
}

export default function LearnPathPage({ params }: Props) {
  const path = LEARN_PATHS.find((p) => p.slug === params.slug);
  if (!path) notFound();
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const steps = getLearnSteps(path);
  const sheets = CHEATSHEETS.filter((c) => c.path === path.slug);
  const others = LEARN_PATHS.filter((p) => p !== path);
  const link = "text-xl leading-snug text-heading underline-offset-4 hover:underline";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `${path.title} learning path`,
          url: `https://lorvexai.com/learn/${path.slug}/`,
          itemListElement: steps.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.title,
            url: `https://lorvexai.com${s.href}${s.href.endsWith(".pdf") ? "" : "/"}`
          }))
        }}
      />
      <section className="section">
        <div className="mx-auto w-full max-w-6xl px-6">
          <Link href="/learn" className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">
            All learning paths
          </Link>
          <h1 className="mt-2 text-4xl md:text-5xl">{path.title}</h1>
          <p className="mt-4 max-w-text text-lg leading-relaxed">{path.summary}</p>
          <p className="mt-3 max-w-text">
            <span className="font-semibold text-heading">Who it is for:</span> {path.audience}
          </p>
          {path.diagram && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`${base}${path.diagram.src}`}
              alt={path.diagram.alt}
              width={path.diagram.width}
              height={path.diagram.height}
              className="mt-8 h-auto w-full rounded border border-[var(--line)]"
            />
          )}
          <div className="mt-8 grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,45rem)_minmax(0,1fr)]">
          <div>
          <ol>
            {steps.map((s, i) => (
              <li key={s.href} className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-t border-[var(--line)] py-5">
                <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full border border-primary text-sm font-semibold text-primary">
                  {i + 1}
                </span>
                <div>
                  <h2>
                    {s.href.endsWith(".pdf") ? (
                      <a href={`${base}${s.href}`} className={link}>{s.title}</a>
                    ) : (
                      <Link href={s.href} className={link}>{s.title}</Link>
                    )}
                  </h2>
                  <p className="mt-1 text-sm text-secondary/70">{s.kind}</p>
                  <p className="mt-1">{s.why}</p>
                </div>
              </li>
            ))}
          </ol>
          {path.note && <p className="border-t border-[var(--line)] pt-5 text-secondary/80">{path.note}</p>}
          </div>
          <aside aria-label="More to use with this path">
          {sheets.map((sheet) => (
            <Link key={sheet.slug} href={`/learn/cheatsheets/${sheet.slug}`} className="card-solid group mb-4 block p-5">
              <p className="chip">{cheatsheetKind(sheet)}</p>
              <h2 className="mt-1 text-xl group-hover:underline">{sheet.title}</h2>
              <p className="mt-1">{sheet.summary}</p>
            </Link>
          ))}
            <h2 className="text-xl">Other paths</h2>
            <ul className="mt-1">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link href={`/learn/${p.slug}`} className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
          </div>
        </div>
      </section>
      <section className="feature-band">
        <div className="mx-auto w-full max-w-6xl px-6 py-10 md:py-12">
          <BookCard
            title="Go further with the book"
            cover={{ src: "/books/title_page.jpg", alt: "Cover of AI for Financial Risk, Compliance and Regulatory Reporting" }}
            audience={path.audience}
            inside={BOOK_SUMMARY}
            formats="Paperback, Kindle and Leanpub (ebook)."
            action={{ href: `/books/#${path.bookAnchor}`, label: "Explore the book" }}
          />
        </div>
      </section>
    </>
  );
}
