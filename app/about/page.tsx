import type { Metadata } from "next";
import Link from "next/link";
import { Linkedin, Mail } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { getPortrait } from "@/utils/author";

export const metadata: Metadata = {
  title: "About Sreedhara Reddy Kotha | Finance and AI Practitioner | LorvexAI",
  description: "Sreedhara Reddy Kotha has led and contributed to finance, risk and regulatory reporting programmes at global banks. He writes LorvexAI, on AI a bank can defend.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Sreedhara Reddy Kotha | LorvexAI",
    description: "From regulatory reporting at global banks to AI that stands up to the same scrutiny.",
    url: "/about",
    type: "website",
    images: ["/og-image.png"]
  }
};


const PERSPECTIVE = [
  [
    "Finance, risk and regulatory reporting",
    "Basel IV, solutions for regulatory reporting in several jurisdictions, liquidity risk, financial controls, reconciliation and risk data. That includes large automation programmes, and bringing the spreadsheets a bank depends on under proper control."
  ],
  [
    "Hands-on AI engineering",
    "I work on both the architecture and the code: Python, document processing, assistants that answer from approved sources (RAG), AI agents, and machine learning for forecasting and spotting unusual results."
  ],
  [
    "From demo to daily use",
    "A good demo is the easy part. I focus on what comes next: clear ownership, sound data, independent testing, human oversight, and evidence that a business, auditor or regulator can follow."
  ]
];

const QUESTIONS = [
  "Is the data suitable and governed?",
  "Can the output be explained and challenged?",
  "Who remains accountable for decisions?",
  "What evidence will be available when something goes wrong?",
  "Can the system be monitored, improved, paused or retired responsibly?"
];

const REGULATORS = ["Bank of England", "PRA", "EBA", "US Federal Reserve", "HKMA"];

const CREDENTIALS = [
  "Google Cloud Professional Cloud Architect",
  "SAFe Agilist",
  "Scrum Master Certified (SMC)",
  "Alteryx Designer Advanced Certification",
  "MTech, Computer Aided Design"
];

export default function AboutPage() {
  const portrait = getPortrait();
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: { "@type": "Person", name: "Sreedhara Reddy Kotha", url: "https://lorvexai.com/about/", jobTitle: "Finance and AI consultant and author", sameAs: ["https://www.linkedin.com/in/sreekotha/"] } }} />
      <section className="section pb-0 pt-12 md:pt-16">
        <div className="mx-auto grid w-full max-w-6xl items-start gap-x-10 gap-y-8 px-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,45rem)_minmax(0,1fr)]">
            <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:col-span-2">
              <span className="text-heading">From regulatory reporting at global banks to AI that stands up to the same scrutiny.</span>
            </h1>
          <div>
            {portrait && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={portrait} alt="Sreedhara Reddy Kotha" width={160} height={160} className="mb-6 h-40 w-40 rounded-full object-cover" />
            )}
            <p className="max-w-text text-lg leading-relaxed text-secondary/85">
              I work where finance meets AI. I have led and contributed to large finance, risk and regulatory reporting
              programmes at global banks, and I work hands-on with the AI that is changing them.
            </p>
            <p className="mt-4 max-w-text text-base leading-relaxed text-secondary/80">
              In regulatory reporting, every number needs a source, an owner and an explanation. I hold AI to the same
              standard: useful day to day, clear about how it reached an answer, and ready to be questioned.
            </p>
            <p className="mt-4 max-w-text text-base leading-relaxed text-secondary/80">
              LorvexAI is where I publish that perspective, through a book, practical reference material and the weekly
              briefing.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/books" className="btn-primary min-h-11 text-sm">
                Explore the book
              </Link>
              <Link href="/newsletter" className="btn-outline min-h-11 text-sm font-semibold">
                <Mail size={15} aria-hidden="true" />
                Read the weekly briefing
              </Link>
              <a
                href="https://www.linkedin.com/in/sreekotha/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline min-h-11 text-sm font-semibold"
              >
                <Linkedin size={15} aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>
          <div className="card-glow p-6">
            <p className="font-semibold text-heading">The questions I keep coming back to</p>
            <ul className="mt-3 space-y-2.5">
              {QUESTIONS.map((q) => (
                <li key={q} className="flex gap-3 text-base text-secondary/85">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  {q}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section py-8 md:py-10">
        <div className="mx-auto w-full max-w-6xl px-6">
          <h2 className="text-3xl font-semibold text-heading">What I bring</h2>
          <div className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-3">
            {PERSPECTIVE.map(([t, d]) => (
              <article key={t} className="border-t-2 border-primary pt-4">
                <h3 className="text-xl font-semibold leading-snug text-heading">{t}</h3>
                <p className="mt-2 text-base leading-relaxed text-secondary/85">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section py-8 md:py-10">
        <div className="mx-auto grid w-full max-w-6xl gap-x-10 gap-y-8 px-6 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold text-heading">Regulatory reporting experience</h2>
            <p className="mt-4 max-w-text text-base leading-relaxed text-secondary/85">
              I have worked on developing the solutions banks use to produce the reports these regulators require:
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {REGULATORS.map((r) => (
                <li key={r} className="rounded border border-[var(--line)] bg-panel2 px-3 py-1 text-sm font-semibold text-heading">{r}</li>
              ))}
            </ul>
            <p className="mt-4 max-w-text text-sm text-secondary/75">
              The banks submit the reports, not me. None of these regulators endorses LorvexAI or the book.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold text-heading">Credentials</h2>
            <ul className="mt-4 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {CREDENTIALS.map((c) => (
                <li key={c} className="py-2.5 text-base text-secondary/85">{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section py-8 md:py-10">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold text-heading">Why LorvexAI exists</h2>
            <p className="mt-4 text-base leading-relaxed text-secondary/85">
              AI will be most valuable in financial services when it is treated as an operating-model and control challenge
              as well as a technology opportunity. LorvexAI explores that in plain language, with practical examples rather
              than generic AI promises.
            </p>
            <p className="mt-4 text-base leading-relaxed text-secondary/85">
              I'm also the author of <em>AI for Financial Risk, Compliance and Regulatory Reporting: Production Systems and
              Architecture for Modern Banking</em>.
            </p>
          </div>
          <div className="feature-band p-6">
            <h2 className="text-2xl font-semibold text-heading">Independence</h2>
            <p className="mt-3 text-base leading-relaxed text-secondary/85">
              LorvexAI is personal, independent research and publishing. It does not represent the views of any current or
              former employer, client, regulator or other organisation. The material is educational and informational only;
              it is not legal, financial, regulatory, compliance or professional advice.
            </p>
          </div>
        </div>
      </section>

    </>
  );
}
