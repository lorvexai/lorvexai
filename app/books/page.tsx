import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Folder, Github } from "lucide-react";
import { PARTS, REPO } from "@/utils/book-data";
import { BOOK_READERS, BOOK_SUMMARY } from "@/utils/book-readers";
import { getPortrait } from "@/utils/author";
import { BOOK_KINDLE_URL, BOOK_LEANPUB_URL, BOOK_PAPERBACK_URL } from "@/utils/site";

export const metadata: Metadata = {
  title: "Book: AI for Financial Risk, Compliance and Regulatory Reporting | LorvexAI",
  description:
    "Production Systems and Architecture for Modern Banking. 16 chapters, 31 primary AI systems, 11 agentic pipelines and 66,000+ lines of tested Python, engineered to PRA SS1/23, the EU AI Act and DORA.",
  alternates: { canonical: "/books" },
  openGraph: {
    title: "AI for Financial Risk, Compliance and Regulatory Reporting",
    description: "Production Systems and Architecture for Modern Banking.",
    url: "/books",
    type: "book",
    images: ["/books/title_page.jpg"]
  }
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const img = (name: string) => `${basePath}/books/${name}`;

const STATS = [
  ["16", "Chapters"],
  ["31", "Primary AI systems"],
  ["11", "Agentic pipelines"],
  ["66K+", "Lines of Python"],
  ["8", "Regulatory frameworks"],
  ["£12.1M", "Cumulative annual savings (AWB case study)"]
];

const FAILURES = [
  "Failures included, deliberately",
  "A £12M near-miss from an ungrounded RAG query, an £840 overnight agent API bill and a PRA s166 skilled-person review are worked through with the same rigour as the wins."
];

const JOURNEY = [
  ["Business Case", "Three converging pressures, the £3.2M programme case, and the ROI methodology used throughout.", "Ch. 1"],
  ["LLMs & Document Intelligence", "Transformer foundations and the Credit Document Analyser cutting extraction from 90 to 18 minutes.", "Ch. 2"],
  ["Agents & Regulatory RAG", "The Credit Decision Agent and a RAG assistant grounded across 847 regulatory documents.", "Ch. 3–4"],
  ["Risk & Compliance Systems", "Credit, market, operational, liquidity, model risk, regulatory reporting and AML/KYC in production.", "Ch. 6–12"],
  ["Governance & MLOps", "The governance platform, model risk committee, enterprise architecture and CI/CD gates keeping it all trustworthy.", "Ch. 5, 10, 13–15"],
  ["Integrated Platform", "Every system unified into one CRO/CFO dashboard the bank runs on Monday morning.", "Ch. 16"]
];

const APPENDICES = [
  ["A", "Glossary of Terms", "/books/appendices/glossary/"],
  ["B", "UK/EU Regulatory Reference Guide", "/books/appendices/regulatory-reference/"],
  ["C", "Technology Stack Reference", "/books/appendices/tech-stack/"],
  ["D", "AI Model Registry Index", "/books/appendices/model-registry/"]
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Book",
  name: "AI for Financial Risk, Compliance and Regulatory Reporting",
  alternateName: "Production Systems and Architecture for Modern Banking",
  author: { "@type": "Person", name: "Sreedhara Reddy Kotha" },
  datePublished: "2026",
  bookFormat: "https://schema.org/EBook",
  inLanguage: "en",
  url: "https://lorvexai.com/books/",
  image: "https://lorvexai.com/books/title_page.jpg",
  sameAs: [BOOK_PAPERBACK_URL, BOOK_KINDLE_URL, BOOK_LEANPUB_URL]
};

const QUIET = "inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4";

function Ext({ href, children, primary = false }: { href: string; children: React.ReactNode; primary?: boolean }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${primary ? "btn-primary" : "btn-outline"} text-sm`}>
      {children}
      <ExternalLink size={14} aria-hidden="true" />
    </a>
  );
}

function BuyButtons() {
  return (
    <>
      <Ext href={BOOK_PAPERBACK_URL} primary>
        Paperback
      </Ext>
      <Ext href={BOOK_KINDLE_URL}>Kindle</Ext>
      <Ext href={BOOK_LEANPUB_URL}>Leanpub (ebook)</Ext>
    </>
  );
}

/** Buying options between sections, so readers on a phone do not have to scroll back to the top or on to the end. */
function BuyStrip({ text }: { text: string }) {
  return (
    <section className="py-6 md:py-8" aria-label="Buying options">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="feature-band flex flex-col gap-4 p-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-lg font-semibold text-heading">{text}</p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <BuyButtons />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function BooksPage() {
  const portrait = getPortrait();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="section feature-band">
        {/* Phones read title, cover, description, buying options. From md up the cover sits in its own column. */}
        <div className="mx-auto grid w-full max-w-6xl gap-x-10 gap-y-5 px-6 md:grid-cols-[1.4fr_0.6fr] md:grid-rows-[auto_1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">The book</p>
            <h1 className="mt-3 text-3xl font-semibold text-heading sm:text-4xl md:text-5xl">
              AI for Financial Risk, Compliance and Regulatory Reporting
            </h1>
            <p className="mt-3 text-lg text-secondary/70">Production Systems and Architecture for Modern Banking</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img("title_page.jpg")}
            alt="Book cover: AI for Financial Risk, Compliance and Regulatory Reporting"
            width={420}
            height={630}
            className="w-full max-w-[150px] md:col-start-2 md:row-span-2 md:row-start-1 md:max-w-none"
          />
          <div>
            <p className="max-w-text text-lg">{BOOK_SUMMARY}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <BuyButtons />
            </div>
            <p className="mt-3 text-sm text-secondary/75">
              First edition, 2026. Paperback and Kindle are sold by Amazon UK. Current prices are on each store page.
            </p>
            <p className="mt-3 flex flex-wrap gap-x-6 text-sm">
              <Link href="/books/sample-chapter" className={QUIET}>
                Read a sample chapter
              </Link>
              <a href={REPO} target="_blank" rel="noopener noreferrer" className={QUIET}>
                <Github size={14} aria-hidden="true" />
                View on GitHub
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="py-6 md:py-8" id="about-the-book">
        <div className="mx-auto w-full max-w-6xl px-6">
          <h2 className="text-3xl font-semibold text-heading">About the book</h2>
          <p className="mt-4 max-w-text text-secondary/75">
            Built around Avon &amp; Wessex Bank plc (AWB), a fictional £40 billion UK bank regulated by the PRA and FCA, this
            book follows the complete AWB-AI-2026 transformation from business case to production operation. It shows how
            LLMs, AI agents, RAG and predictive models apply across credit, market, liquidity and operational risk, AML/KYC,
            regulatory reporting and model governance.
          </p>
        </div>
      </section>

      <section className="py-6 md:py-8" id="what-you-get">
        <div className="mx-auto w-full max-w-6xl px-6">
          <h2 className="text-3xl font-semibold text-heading">What you get</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Production architectures", "End-to-end designs for credit, market, liquidity and operational risk, AML/KYC and reporting."],
              ["Tested Python", "Working reference implementations in the companion repository, not pseudocode."],
              ["Governance mapping", "PRA SS1/23, EU AI Act, DORA and Consumer Duty controls tied to each system, with human checkpoints and audit trails."],
              ["AWB case study", "One fictional bank, followed from business case to production operation."]
            ].map(([t, d]) => (
              <article key={t} className="card-glow p-5">
                <h3 className="text-lg font-semibold text-heading">{t}</h3>
                <p className="mt-2 text-base leading-relaxed text-secondary/80">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-6 md:py-8">
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">Who it&apos;s for</p>
          <h2 className="mt-3 text-3xl font-semibold text-heading">Where to start, by role</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {BOOK_READERS.map(({ id, who, text, chapters }) => (
              <article key={id} id={id} className="card-glow scroll-mt-6 p-6 target:ring-2 target:ring-primary">
                <h3 className="font-semibold text-heading">{who}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary/75">{text}</p>
                <p className="mt-3 font-mono text-xs text-primary">{chapters}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BuyStrip text="Found your starting chapter? Choose a format." />

      <section className="py-6 md:py-8">
        <div className="mx-auto w-full max-w-6xl px-6">
          <dl className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {STATS.map(([value, label]) => (
              <div key={label} className="card-glow p-4">
                <dt className="text-xs text-secondary/75">{label}</dt>
                <dd className="mt-1 text-2xl font-semibold text-heading">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-text text-xs leading-relaxed text-secondary/70">
            Figures reflect the book&apos;s full AI Model Registry Index (Appendix D): 31 primary systems plus 11 agentic
            governance pipelines built on top of them. Savings are those of the fictional AWB case study.
          </p>
        </div>
      </section>

      <section className="py-6 md:py-8" id="why">
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">Why this book</p>
          <h2 className="mt-3 text-3xl font-semibold text-heading">Built for production, not for a demo day</h2>
          <p className="mt-3 max-w-text text-secondary/70">
            Most AI-in-banking material stops at the proof of concept. This book starts where that ends.
          </p>
          <article className="card-glow mt-6 max-w-text p-6">
            <h3 className="text-lg font-semibold text-heading">{FAILURES[0]}</h3>
            <p className="mt-2 text-base leading-relaxed text-secondary/80">{FAILURES[1]}</p>
          </article>
        </div>
      </section>

      <section className="py-6 md:py-8">
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">The AWB case study</p>
          <h2 className="mt-3 text-3xl font-semibold text-heading">One bank, sixteen chapters, one continuous build</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {JOURNEY.map(([title, text, ch], i) => (
              <li key={title} className="card-glow p-5">
                <div className="flex items-center justify-between">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
                    {i + 1}
                  </span>
                  <span className="font-mono text-xs text-secondary/70">{ch}</span>
                </div>
                <h3 className="mt-3 font-semibold text-heading">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-secondary/70">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-6 md:py-8" id="chapters">
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">Inside the book</p>
          <h2 className="mt-3 text-3xl font-semibold text-heading">Sixteen chapters, five parts</h2>
          <p className="mt-3 max-w-text text-secondary/70">
            Each chapter maps to one or more production AI systems in the AWB model registry. Open a chapter for its summary
            and MR reference, or jump straight to the folder and core file.
          </p>
          <p className="mt-2 max-w-text text-xs text-secondary/70">
            Risk labels are a fictional AWB governance classification used for teaching, not a regulatory rating.
          </p>

          {PARTS.map((p, pi) => (
            <details key={p.part} className="group mt-6 rounded-xl border border-secondary/15 p-5">
              <summary className="cursor-pointer list-none">
                <span className="font-mono text-sm font-semibold uppercase tracking-[0.12em] text-primary">
                  {p.part} · {p.name}
                </span>
                <span className="ml-3 text-sm text-secondary/75">{p.chapters.length} {p.chapters.length === 1 ? "chapter" : "chapters"}</span>
              </summary>
              <p className="mt-3 max-w-text text-base leading-relaxed text-secondary/80">{p.desc}</p>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {p.chapters.map((c) => (
                  <details key={c.num} className="group card-glow p-4 open:border-primary/40">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-sm text-primary">{c.num}</span>
                        <span className="font-semibold text-heading">{c.title}</span>
                      </span>
                      <span className="shrink-0 rounded-full border border-secondary/20 px-2 py-0.5 text-xs uppercase tracking-wide text-secondary/75">
                        {c.risk}
                      </span>
                    </summary>
                    <div className="mt-3 text-sm leading-relaxed text-secondary/75">
                      {c.mr && <p className="font-mono text-xs text-primary">{c.mr}</p>}
                      <p className="mt-2">{c.summary}</p>
                      <div className="mt-3 flex flex-wrap gap-3 text-xs">
                        <a
                          href={`${REPO}/tree/main/${c.folder}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-primary hover:text-heading"
                        >
                          <Folder size={12} aria-hidden="true" /> Folder
                        </a>
                        {c.file && (
                          <a
                            href={`${REPO}/blob/main/${c.file}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-primary hover:text-heading"
                          >
                            {c.file.split("/").pop()}
                          </a>
                        )}
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            </details>
          ))}
        </div>
      </section>

      <BuyStrip text="Read all sixteen chapters in full." />

      <section className="py-6 md:py-8">
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">Appendices</p>
          <h2 className="mt-3 text-3xl font-semibold text-heading">Reference material, kept current</h2>
          <p className="mt-3 max-w-text text-secondary/70">
            These appendices live online so they can be updated as regulations and technology evolve between print editions.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {APPENDICES.map(([letter, title, href]) => (
              <Link
                key={letter}
                href={href}
                className="group card-glow p-5 transition hover:border-primary/45 hover:bg-primary/10"
              >
                <span className="font-mono text-xs text-primary">Appendix {letter}</span>
                <h3 className="mt-2 font-semibold text-heading">{title}</h3>
                <span className="mt-3 inline-flex items-center gap-1 text-sm text-primary group-hover:text-heading">
                  Read <ArrowRight size={13} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-6 md:py-8" id="author">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-start">
          {portrait && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={portrait} alt="Sreedhara Reddy Kotha" width={128} height={128} className="h-32 w-32 shrink-0 rounded-full object-cover" />
          )}
          <div>
            <h2 className="text-3xl font-semibold text-heading">About the author</h2>
            <p className="mt-4 max-w-text text-secondary/80">
              Sreedhara Reddy Kotha has led and contributed to finance, risk and regulatory reporting programmes at global
              banks, including developing solutions that produce the reports required by regulators in the UK, EU, US and Hong Kong.
              He works on both the architecture and the code.
            </p>
            <Link href="/about" className={`${QUIET} mt-2 text-sm`}>
              More about the author
            </Link>
          </div>
        </div>
      </section>


      <section className="py-6 md:py-8">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="card-glow p-8 text-center">
            <h2 className="text-3xl font-semibold text-heading">Get the book</h2>
            <p className="mx-auto mt-3 max-w-text text-sm text-secondary/75">
              Sixteen chapters, one fictional bank, and Python you can run. Choose the format that suits you.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <BuyButtons />
              <Ext href={REPO}>GitHub</Ext>
            </div>
          </div>
          <p className="mt-8 max-w-text text-xs leading-relaxed text-secondary/70">
            Avon and Wessex Bank plc (AWB) is entirely fictional. Nothing on this page or in the book constitutes regulatory or
            legal advice. The companion code is published under the MIT License.
          </p>
        </div>
      </section>
    </>
  );
}
