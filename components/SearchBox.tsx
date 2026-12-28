"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { search, searchTerms, termPattern, type SearchDoc } from "@/utils/search-match";

const EXAMPLES = ["SS1/23", "Basel 3.1", "human oversight", "agents", "AML"];
const PAGE = 20;

function Marked({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length) return <>{text}</>;
  const parts = text.split(new RegExp(`(${terms.map(termPattern).join("|")})`, "gi"));
  return <>{parts.map((p, i) => (i % 2 ? <mark key={i} className="search-mark">{p}</mark> : p))}</>;
}

/** Search runs in the reader's browser over one small file, so queries are not sent to a search company. */
export default function SearchBox() {
  const [docs, setDocs] = useState<SearchDoc[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const [today, setToday] = useState("");

  useEffect(() => {
    setQuery(new URLSearchParams(window.location.hash.slice(1)).get("q") ?? "");
    setToday(new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" }));
    fetch(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/search-index.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setDocs)
      .catch(() => setFailed(true));
  }, []);

  function change(value: string) {
    setQuery(value);
    setLimit(PAGE);
    // Kept after the # so the words stay in the browser, and the Back button returns to the same results.
    window.history.replaceState(window.history.state, "", value.trim() ? `#${new URLSearchParams({ q: value.trim() })}` : window.location.pathname);
  }

  const terms = useMemo(() => searchTerms(query), [query]);
  const hits = useMemo(() => (docs ? search(docs, query, today) : []), [docs, query, today]);
  const ready = docs !== null && terms.length > 0;

  return (
    <div className="mt-8">
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="site-search" className="block text-sm font-semibold text-heading">What are you looking for?</label>
        <input
          id="site-search"
          type="search"
          value={query}
          onChange={(e) => change(e.target.value)}
          autoComplete="off"
          className="mt-2 min-h-12 w-full max-w-text rounded border border-secondary/40 bg-surface px-4 text-base text-heading"
        />
      </form>
      <p className="mt-3 flex flex-wrap items-center gap-x-4 text-sm text-secondary/80">
        Try:
        {EXAMPLES.map((x) => (
          <button key={x} type="button" onClick={() => change(x)} className="min-h-9 font-semibold text-primary underline underline-offset-4">{x}</button>
        ))}
      </p>
      <p role="status" className="mt-6 text-base text-heading">
        {failed
          ? "Search could not load. Refresh the page, or browse from the menu above."
          : ready
            ? hits.length
              ? `${hits.length} ${hits.length === 1 ? "result" : "results"}`
              : "Nothing found. Try fewer or different words."
            : ""}
      </p>
      {ready && hits.length > 0 && (
        <ol className="mt-4 border-t border-[var(--line)]">
          {hits.slice(0, limit).map((h) => (
            <li key={h.url + h.title + h.summary} className="border-b border-[var(--line)] py-5">
              <p className="chip">{h.kind}</p>
              <h2 className="mt-1 text-xl leading-snug">
                <Link href={h.url} className="hover:underline"><Marked text={h.title} terms={terms} /></Link>
              </h2>
              <p className="mt-1 max-w-text text-base text-secondary/85"><Marked text={h.snippet} terms={terms} /></p>
            </li>
          ))}
        </ol>
      )}
      {ready && hits.length > limit && (
        <button type="button" onClick={() => setLimit(limit + PAGE)} className="btn-outline mt-6 min-h-11 text-sm font-semibold">Show more results</button>
      )}
      <noscript><p className="mt-4">Search needs JavaScript. You can browse everything from the menu above.</p></noscript>
    </div>
  );
}
