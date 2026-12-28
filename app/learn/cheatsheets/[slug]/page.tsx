import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CHEATSHEETS, cheatsheetDownload, cheatsheetKind } from "@/utils/cheatsheets";
import { LEARN_PATHS } from "@/utils/learn";
import { getAllPosts } from "@/utils/posts";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return CHEATSHEETS.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const sheet = CHEATSHEETS.find((c) => c.slug === params.slug);
  if (!sheet) return {};
  const url = `/learn/cheatsheets/${sheet.slug}`;
  return {
    title: `${sheet.title}: Cheatsheet | LorvexAI`,
    description: sheet.summary,
    alternates: { canonical: url },
    openGraph: { title: `${sheet.title} | Cheatsheet | LorvexAI`, description: sheet.summary, url, type: "website", images: ["/og-image.png"] }
  };
}

const LINK = "font-semibold text-primary underline underline-offset-4";

export default function CheatsheetPage({ params }: Props) {
  const sheet = CHEATSHEETS.find((c) => c.slug === params.slug);
  if (!sheet) notFound();
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const path = LEARN_PATHS.find((p) => p.slug === sheet.path);
  const article = getAllPosts().find((p) => p.slug === sheet.article);
  if (!path || !article) throw new Error(`Cheatsheet "${sheet.slug}" points to a missing path or article`);

  const related = CHEATSHEETS.filter((c) => c.path === sheet.path && c.slug !== sheet.slug);

  return (
    <section className="section">
      <div className="mx-auto w-full max-w-6xl px-6">
        <p><Link href="/learn" className={`${LINK} inline-flex min-h-11 items-center text-sm`}>Back to Learn</Link></p>
        <p className="chip mt-2">{cheatsheetKind(sheet)}</p>
        <h1 className="mt-2 text-4xl md:text-5xl">{sheet.title}</h1>
        <p className="mt-4 max-w-text text-lg leading-relaxed">{sheet.summary}</p>
        <a href={`${base}${cheatsheetDownload(sheet)}`} className="btn-primary mt-6 min-h-11 text-sm">
          {sheet.template ? "Download the Excel template" : "Download the PDF (1 page)"}
        </a>

        {/* A real table. On phones each row stacks, with the column name shown above each value. */}
        <table className="mt-8 block w-full text-left text-base md:table">
          <thead className="sr-only md:not-sr-only md:table-header-group">
            <tr className="border-b-2 border-[rgb(var(--color-heading-rgb))]">
              {sheet.columns.map((c) => (
                <th key={c} scope="col" className="py-2 pr-6 font-semibold text-heading">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {sheet.rows.map((row) => (
              <tr key={row[0]} className="block border-t border-[var(--line)] py-4 md:table-row md:border-b md:border-t-0">
                <th scope="row" className="block pb-1 text-lg font-semibold leading-snug text-heading md:table-cell md:w-1/4 md:py-4 md:pr-6 md:align-top md:text-base">{row[0]}</th>
                {row.slice(1).map((cell, i) => (
                  <td key={i} className="block pt-2 md:table-cell md:py-4 md:pr-6 md:align-top">
                    <span className="block text-sm font-semibold text-primary md:hidden" aria-hidden="true">{sheet.columns[i + 1]}</span>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {sheet.lists.map((l) => (
            <div key={l.title} className="card-solid p-5">
              <h2 className="text-xl">{l.title}</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {l.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-6 max-w-text text-sm text-secondary/80">
          {sheet.note}{" "}
          {sheet.source && (
            <>Source: <a href={sheet.source.url} target="_blank" rel="noopener noreferrer" className={LINK}>{sheet.source.label}</a>.{" "}</>
          )}
          Personal opinion for education, not legal, regulatory or professional advice.
        </p>

        <div className="feature-band mt-8 p-6">
          <h2 className="text-xl">Next steps</h2>
          <ul className="mt-2 space-y-2">
            <li>Read the article: <Link href={`/articles/${article.slug}`} className={LINK}>{article.title}</Link></li>
            {related.map((c) => (
              <li key={c.slug}>Use it with: <Link href={`/learn/cheatsheets/${c.slug}`} className={LINK}>{c.title}</Link></li>
            ))}
            <li>Follow the path: <Link href={`/learn/${path.slug}`} className={LINK}>{path.title}</Link></li>
          </ul>
          <Link href={`/books/#${path.bookAnchor}`} className="btn-primary mt-5 min-h-11 text-sm">Explore the book</Link>
        </div>
      </div>
    </section>
  );
}
