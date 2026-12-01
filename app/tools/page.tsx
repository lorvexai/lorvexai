import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import TieringCalculator from "@/components/TieringCalculator";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://lorvexai.com").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "AI use-case risk tiering calculator | LorvexAI",
  description:
    "Score an AI use case on nine factors and see a suggested materiality tier. Runs in your browser, stores nothing and needs no sign-up.",
  alternates: { canonical: "/tools" },
  openGraph: {
    title: "AI use-case risk tiering calculator | LorvexAI",
    description: "Score nine factors and see a suggested tier. Runs in your browser. Nothing is stored.",
    url: "/tools",
    type: "website",
    images: [{ url: "/toolkit/og-tools.png", width: 1200, height: 630, alt: "LorvexAI risk tiering calculator: illustrative suggested tier result" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "AI use-case risk tiering calculator | LorvexAI",
    description: "Score nine factors and see a suggested tier. Runs in your browser. Nothing is stored.",
    images: ["/toolkit/og-tools.png"]
  }
};

export default function ToolsPage() {
  return (
    <section className="section pt-12 md:pt-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "AI use-case risk tiering calculator",
          url: `${SITE}/tools/`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          inLanguage: "en-GB",
          offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" }
        }}
      />
      <div className="mx-auto w-full max-w-6xl px-6">
        <p className="chip">Tools</p>
        <h1 className="mt-5 text-4xl font-bold leading-tight text-heading md:text-5xl">AI use-case risk tiering calculator</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-secondary/85">
          Score a use case on nine factors and see a suggested tier. It is the same method as the tiering worksheet in the{" "}
          <Link href="/toolkit" className="text-primary underline underline-offset-2">toolkit</Link>: the highest of four impact
          scores, the rounded average of five complexity scores, and a three-by-three matrix.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-secondary/80">
          It runs in your browser. Nothing you select is sent anywhere or stored, and there is no sign-up. The shape is similar to
          the materiality and complexity ratings in PRA SS1/23, but the definitions here are simpler and are not taken from it.
        </p>

        <div className="mt-10">
          <TieringCalculator />
        </div>

        <div className="mt-12 rounded-2xl border border-secondary/25 p-6">
          <h2 className="text-base font-semibold text-heading">Not professional advice</h2>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-secondary/80">
            This calculator is an educational illustration. The scales, the matrix and the tier descriptions are examples, not a
            regulatory standard, and a suggested tier is a starting point for challenge, not a decision. It is not legal,
            regulatory, model validation or other professional advice. Set your own criteria in line with your own policies and
            check them with your risk, compliance and legal teams. See the{" "}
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
