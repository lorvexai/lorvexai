import type { Metadata } from "next";
import Link from "next/link";
import { Linkedin, Mail } from "lucide-react";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About Sreedhara Reddy Kotha | Finance and AI Practitioner | LorvexAI",
  description: "Sreedhara Reddy Kotha has over 20 years in finance, risk and regulatory technology and writes LorvexAI, an independent publication on governed AI for banking.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Sreedhara Reddy Kotha | LorvexAI",
    description: "Twenty years of finance technology in banking, and why LorvexAI looks at AI through sources, dates and accountability.",
    url: "/about",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "LorvexAI" }]
  }
};


const PERSPECTIVE = [
  [
    "AI and automation in practice",
    "More recently I have worked on generative AI, RAG and agentic workflows, alongside forecasting, anomaly detection and cloud data architecture."
  ],
  [
    "From prototype to operating model",
    "I'm interested in AI that moves beyond an impressive demonstration: systems with clear ownership, sound data, appropriate validation, human oversight and evidence that a business, auditor or regulator can understand."
  ]
];

const QUESTIONS = [
  "Is the data suitable and governed?",
  "Can the output be explained and challenged?",
  "Who remains accountable for decisions?",
  "What evidence will be available when something goes wrong?",
  "Can the system be monitored, improved, paused or retired responsibly?"
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: { "@type": "Person", name: "Sreedhara Reddy Kotha", url: "https://lorvexai.com/about/", jobTitle: "Finance and AI consultant and author", sameAs: ["https://www.linkedin.com/in/sreekotha/"] } }} />
      <section className="section pb-0 pt-12 md:pt-16">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6">
          <div>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              <span className="text-heading">About Sreedhara Reddy Kotha</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-secondary/85">
              I'm Sree. I've spent more than 20 years working on finance technology in banking, including reconciliation,
              liquidity risk and regulatory reporting. That work shapes how I look at AI. When an assistant gives an answer
              about a regulation, I want to see the source, know whether the rule applied on the date in question, and
              understand who will review the answer before anyone relies on it.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-secondary/80">
              I started LorvexAI to explore those questions with people who build, use and challenge AI in banks. In my book
              and articles I use Avon &amp; Wessex Bank, a fictional UK bank, to work through the decisions in detail. You can
              follow the same team as it builds a regulatory assistant, decides when a person should step in and records the
              evidence an auditor would need.
            </p>
            <div className="mt-6 max-w-2xl rounded-2xl border border-primary/25 bg-primary/10 p-5">
              <p className="font-semibold text-heading">How would you record a regulatory assistant in an AI model inventory?</p>
              <p className="mt-2 text-base leading-relaxed text-secondary/85">
                See how the fictional bank records six use cases, including who owns each one, how it is used and where human
                oversight sits.{" "}
                <Link href="/articles/how-to-fill-in-an-ai-model-inventory-awb-example" className="font-semibold text-primary hover:text-heading">
                  Read the worked example
                </Link>
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/books" className="btn-outline min-h-11 text-sm font-semibold">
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
        </div>
      </section>

      <section className="section py-8 md:py-10">
        <div className="mx-auto w-full max-w-6xl px-6">
          <h2 className="text-3xl font-semibold text-heading">How I approach AI</h2>
          <div className="mt-5 max-w-3xl space-y-5">
            {PERSPECTIVE.map(([t, d]) => (
              <p key={t} className="text-base leading-relaxed text-secondary/85">
                <strong className="text-heading">{t}. </strong>
                {d}
              </p>
            ))}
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

      <section className="section pt-2 md:pt-4">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="rounded-2xl border border-primary/25 bg-primary/10 p-6 md:p-8">
            <h2 className="text-xl font-semibold text-heading">Independence</h2>
            <p className="mt-2 max-w-3xl text-base leading-relaxed text-secondary/85">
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
