import type { Metadata } from "next";
import Link from "next/link";
import { Download, Mail } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import SubscribeForm from "@/components/SubscribeForm";
import { NEWSLETTER_NAME, assetPath } from "@/utils/site";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://lorvexai.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "AI governance toolkit: three Excel templates for banks | LorvexAI",
  description:
    "Free Excel templates for an AI model inventory, use-case risk tiering and a vendor model change log, with sample rows for the fictional bank AWB.",
  alternates: { canonical: "/toolkit" },
  openGraph: {
    title: "Toolkit | LorvexAI",
    description: "Three Excel templates for AI model inventory, risk tiering and vendor model changes. No sign-up needed.",
    url: "/toolkit",
    type: "website",
    images: [{ url: "/toolkit/og-toolkit.png", width: 1200, height: 630, alt: "LorvexAI AI governance toolkit: preview of the AI model inventory template" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Toolkit | LorvexAI",
    description: "Three Excel templates for AI model inventory, risk tiering and vendor model changes. No sign-up needed.",
    images: ["/toolkit/og-toolkit.png"]
  }
};

const VERSION = "1.0";
const UPDATED = "1 December 2026"; // keep in step with VERSION_LINE in scripts/toolkit/build_templates.py

const XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

const TEMPLATES = [
  {
    id: "ai-model-inventory",
    title: "AI model inventory",
    file: "awb-ai-model-inventory.xlsx",
    preview: "awb-ai-model-inventory.png",
    previewWidth: 1533,
    previewHeight: 264,
    previewAlt: "Preview of the AI model inventory sheet showing six fictional AWB entries with columns for owner, process, model type, data, oversight and tier.",
    guide: { href: "/articles/how-to-fill-in-an-ai-model-inventory-awb-example", label: "Worked example: six AWB entries" },
    what: "A minimum useful register of the AI models, tools and workflows a bank uses: owner, process, model and version, data, output, human oversight, tier, approval status and review dates.",
    inside: [
      "Six sample rows for AWB, from a credit scorecard to a retired chatbot",
      "Drop-downs for tool type and approval status",
      "Next review date worked out from the tier"
    ],
    useWhen: "You need one place to see what AI is in use, who owns it and when it was last reviewed."
  },
  {
    id: "use-case-risk-tiering",
    title: "Use-case risk tiering worksheet",
    file: "awb-use-case-risk-tiering-worksheet.xlsx",
    preview: "awb-use-case-risk-tiering-worksheet.png",
    previewWidth: 1543,
    previewHeight: 262,
    previewAlt: "Preview of the tiering worksheet showing five fictional AWB use cases scored on nine factors, with impact score, complexity score and suggested tier.",
    guide: { href: "/articles/tier-an-ai-use-case-awb-worked-example", label: "Worked example: five AWB use cases" },
    what: "Scores a use case on nine factors and suggests a materiality tier from an impact and complexity matrix, with space to record an override and who challenged it.",
    inside: [
      "Five scored AWB use cases, including one override with a written reason",
      "Plain-language scoring scales for each factor",
      "An editable tier matrix"
    ],
    useWhen: "You want governance depth to follow business impact, and you want the reasoning written down."
  },
  {
    id: "vendor-model-change-log",
    title: "Vendor model change log",
    file: "awb-vendor-model-change-log.xlsx",
    preview: "awb-vendor-model-change-log.png",
    previewWidth: 1534,
    previewHeight: 236,
    previewAlt: "Preview of the vendor model change log showing four fictional AWB entries with change type, dates, summary and affected inventory IDs.",
    guide: { href: "/articles/log-a-vendor-model-change-awb-worked-example", label: "Worked example: four AWB entries" },
    what: "A log of vendor releases, retirements and terms changes, linked to inventory rows, with an assessment outcome, an owner and a status.",
    inside: [
      "Four sample AWB entries using fictional vendors",
      "Outcomes from no action to migrate or exit",
      "Days open calculated for each entry"
    ],
    useWhen: "A vendor can change or retire a model underneath you and you need to show what you did about it."
  }
];

export default function ToolkitPage() {
  return (
    <section className="section pt-12 md:pt-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Toolkit | LorvexAI",
          url: `${SITE}/toolkit/`,
          description: "Three Excel templates for AI model inventory, risk tiering and vendor model changes.",
          hasPart: TEMPLATES.map((t) => ({
            "@type": "DigitalDocument",
            name: t.title,
            encodingFormat: XLSX,
            url: `${SITE}/downloads/${t.file}`
          }))
        }}
      />
      <div className="mx-auto w-full max-w-5xl px-6">
        <p className="chip">Toolkit</p>
        <h1 className="mt-5 text-4xl font-bold leading-tight text-heading md:text-5xl">AI governance toolkit</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary/85">
          Three Excel templates for teams that need to keep track of AI in a bank: what is in use, how much governance it
          needs and what to do when a vendor changes a model. They are plain workbooks with simple formulas, so you can adapt
          them to your own policy.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-secondary/80">
          Each one comes with sample rows for Avon &amp; Wessex Bank (AWB), the fictional bank from{" "}
          <Link href="/awb-build" className="text-primary underline underline-offset-2">The AWB Build</Link> series. Delete the
          sample rows and add your own. There is no sign-up and nothing is gated.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {TEMPLATES.map((t) => (
            <article key={t.file} id={t.id} className="card-solid scroll-mt-28 flex flex-col p-6">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">Excel template</p>
              <h2 className="mt-2 text-xl font-semibold leading-snug text-heading">{t.title}</h2>
              <p className="mt-1 text-xs text-secondary/70">Version {VERSION}. Updated {UPDATED}.</p>
              <a
                href={assetPath(`/toolkit/${t.preview}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                aria-label={`Open the full-size preview of ${t.title} in a new tab`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(`/toolkit/${t.preview}`)}
                  alt={t.previewAlt}
                  width={t.previewWidth}
                  height={t.previewHeight}
                  loading="lazy"
                  className="w-full rounded-lg border border-secondary/20 bg-white"
                />
                <span className="mt-1 block text-xs text-secondary/70">Select the image to view it full size.</span>
              </a>
              <p className="mt-3 text-sm leading-relaxed text-secondary/80">{t.what}</p>
              <h3 className="mt-4 text-sm font-semibold text-heading">Inside</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-secondary/80">
                {t.inside.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <h3 className="mt-4 text-sm font-semibold text-heading">Use it when</h3>
              <p className="mt-1 text-sm leading-relaxed text-secondary/80">{t.useWhen}</p>
              <p className="mt-4 text-sm">
                <Link href={t.guide.href} className="font-semibold text-primary hover:text-heading">{t.guide.label}</Link>
              </p>
              <a
                href={assetPath(`/downloads/${t.file}`)}
                download
                className="btn-primary mt-5 min-h-11 self-start text-sm"
                aria-label={`Download ${t.title} (Excel, .xlsx)`}
              >
                <Download size={15} aria-hidden="true" />
                Download (.xlsx)
              </a>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="card-solid p-6">
            <h2 className="text-lg font-semibold text-heading">How the three fit together</h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary/80">
              The inventory is the register. The tiering worksheet suggests the tier that goes in it. The change log uses the
              inventory ID to show which entries a vendor change touches. The AWB sample rows use the same IDs across all
              three, so you can see the links. You can also try the method in the{" "}
              <Link href="/tools" className="text-primary underline underline-offset-2">tiering calculator</Link>, or see how
              five frameworks treat these themes in the{" "}
              <Link href="/crosswalk" className="text-primary underline underline-offset-2">crosswalk</Link>.
            </p>
          </div>
          <div className="card-solid p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-heading">
              <Mail size={16} aria-hidden="true" /> Optional: get the {NEWSLETTER_NAME}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary/80">
              If you would like a weekly note on AI and financial regulation, you can subscribe. You do not need to, and the
              downloads above work either way.
            </p>
            <div className="mt-4">
              <SubscribeForm id="toolkit-subscribe-email" />
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-secondary/25 p-6">
          <h2 className="text-base font-semibold text-heading">Not professional advice</h2>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-secondary/80">
            These templates are educational. They are not legal, regulatory, model validation or other professional advice, and
            they do not show that any firm meets a regulatory expectation. The sample rows, tiers, scores and review intervals
            are illustrations for a fictional bank and are not a standard. Set your own criteria in line with your own policies,
            and check them with your risk, compliance and legal teams before relying on them. See the{" "}
            <Link href="/disclaimers" className="text-primary underline underline-offset-2">disclaimers</Link>.
          </p>
        </div>

        <p className="mt-6 text-sm text-secondary/80">
          <Link href="/resources" className="font-semibold text-primary hover:text-heading">All resources</Link>
        </p>
      </div>
    </section>
  );
}
