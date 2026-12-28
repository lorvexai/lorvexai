import type { Metadata } from "next";
import SearchBox from "@/components/SearchBox";

export const metadata: Metadata = {
  title: "Search | LorvexAI",
  description: "Search LorvexAI articles, RegAI Brief issues, templates, regulation dates and the book.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true }
};

export default function SearchPage() {
  return (
    <section className="section pt-12 md:pt-16">
      <div className="mx-auto w-full max-w-6xl px-6">
        <h1 className="text-4xl font-bold text-heading md:text-5xl">Search</h1>
        <p className="mt-4 max-w-text text-lg text-secondary/85">
          Find articles, RegAI Brief issues, templates, regulation dates and book chapters.
        </p>
        <SearchBox />
      </div>
    </section>
  );
}
