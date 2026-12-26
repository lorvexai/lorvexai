import Link from "next/link";
import { BOOK_LEANPUB_URL, BOOK_PAPERBACK_URL, NEWSLETTER_NAME, NEWSLETTER_URL } from "@/utils/site";

/** End-of-article prompts: the book first, then the newsletter. Shown on every article. */
export default function ArticleEndCard() {
  return (
    <aside className="card-glow mt-10 p-6 md:p-8" aria-label="The book and the newsletter">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">The book</p>
          <p className="mt-2 text-lg font-semibold leading-snug text-heading">
            AI for Financial Risk, Compliance and Regulatory Reporting
          </p>
          <p className="mt-2 text-sm text-secondary/80">
            The full architecture, controls and case study behind this series, with companion code.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={BOOK_PAPERBACK_URL} target="_blank" rel="noopener noreferrer" className="btn-primary min-h-11 text-sm">
              Paperback
            </a>
            <a href={BOOK_LEANPUB_URL} target="_blank" rel="noopener noreferrer" className="btn-outline min-h-11 text-sm">
              Leanpub (PDF)
            </a>
            <Link href="/books/sample-chapter" className="btn-outline min-h-11 text-sm">
              Read a sample chapter
            </Link>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">{NEWSLETTER_NAME}</p>
          <p className="mt-2 text-lg font-semibold leading-snug text-heading">One short weekly briefing</p>
          <p className="mt-2 text-sm text-secondary/80">
            Finance regulation, AI regulation and technology, with dates and sources. Free. Unsubscribe at any time.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={NEWSLETTER_URL} target="_blank" rel="noopener noreferrer" className="btn-primary min-h-11 text-sm">
              Subscribe
            </a>
            <Link href="/newsletter" className="btn-outline min-h-11 text-sm">
              Read the latest issue
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
