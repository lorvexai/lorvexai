import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://lorvexai.com";
const normalizedSiteUrl = siteUrl.replace(/\/$/, "");
const socialImageUrl = `${normalizedSiteUrl}/og-image.png`;

// Fonts are served from the repository, so a build never depends on Google Fonts.
const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap"
});

const mono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-mono",
  weight: "100 800",
  display: "swap"
});

const space = localFont({
  src: "./fonts/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space",
  weight: "300 700",
  display: "swap"
});

const serif = localFont({
  src: "./fonts/source-serif-4-latin-wght-normal.woff2",
  variable: "--font-serif",
  weight: "200 900",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(`${normalizedSiteUrl}/`),
  title: "LorvexAI | Governed AI for Banking, Risk and Regulatory Reporting",
  description:
    "A book, practical articles and a weekly briefing on building AI that banks can govern, audit and defend: RAG, agents, model risk and regulation.",
  authors: [{ name: "Sreedhara Reddy Kotha" }],
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/lorvex_icon.png", type: "image/png" }],
    apple: "/lorvex_icon.png"
  },
  openGraph: {
    title: "LorvexAI | Governed AI for Banking, Risk and Regulatory Reporting",
    description:
      "A book, practical articles and a weekly briefing on AI that banks can govern, audit and defend.",
    url: siteUrl,
    siteName: "LorvexAI",
    images: [
      {
        url: socialImageUrl,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "LorvexAI"
      }
    ],
    locale: "en_GB",
    type: "website"
  },
  twitter: {
    // Title, description and image come from each page's openGraph.
    card: "summary_large_image"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${serif.variable} ${space.variable}`} suppressHydrationWarning>
      <head>
        <link rel="alternate" type="application/rss+xml" title="LorvexAI: articles and briefings" href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/rss.xml`} />
        <link rel="alternate" type="application/rss+xml" title="RegAI Brief" href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/newsletter/rss.xml`} />
        {/* Apply a saved theme before first paint so there is no flash of the wrong theme. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light"){document.documentElement.setAttribute("data-theme",t)}}catch(e){}`
          }}
        />
      </head>
      <body className="relative">
        <a href="#main" className="sr-only-focusable focus:fixed rounded-md bg-primary px-4 py-2 text-[var(--on-primary)]" style={{ left: 8, top: 8, zIndex: 100 }}>Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        {/* Ask launcher hidden until the RAG integration is finished */}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
