"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { PostMeta } from "@/utils/posts";
import { AWB_BUILD_SERIES } from "@/utils/site";

const TOPICS = ["All", "Series", "RAG", "Agents", "Governance", "RegTech"] as const;

/** Newest first, with each series kept together in reading order at the date of its latest part. */
function keepSeriesTogether(posts: PostMeta[]) {
  const latest = (p: PostMeta) =>
    p.series ? posts.filter((x) => x.series === p.series).reduce((d, x) => (x.publishedAt > d ? x.publishedAt : d), "") : p.publishedAt;
  return [...posts].sort(
    (a, b) =>
      latest(b).localeCompare(latest(a)) ||
      (b.series ?? "").localeCompare(a.series ?? "") ||
      (a.seriesPart ?? 0) - (b.seriesPart ?? 0)
  );
}

export default function ArticleList({ posts }: { posts: PostMeta[] }) {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("All");
  const available = TOPICS.filter(
    (t) => t === "All" || posts.some((p) => (t === "Series" ? Boolean(p.series) : p.topic === t))
  );
  const filtered = posts.filter((p) =>
    topic === "All" ? true : topic === "Series" ? Boolean(p.series) : p.topic === topic
  );
  const shown =
    topic === "Series" ? [...filtered].sort(
          (a, b) =>
            // The AWB Build first, then any other series, each in reading order.
            Number(b.series === AWB_BUILD_SERIES) - Number(a.series === AWB_BUILD_SERIES) ||
            (a.series ?? "").localeCompare(b.series ?? "") ||
            (a.seriesPart ?? 0) - (b.seriesPart ?? 0)
        ) : keepSeriesTogether(filtered);
  const startHere = posts.find((p) => p.series === AWB_BUILD_SERIES && p.seriesPart === 1);

  return (
    <>
      <div role="group" aria-label="Filter articles by topic" className="mt-8 flex flex-wrap gap-2">
        {available.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={topic === t}
            onClick={() => setTopic(t)}
            className={`min-h-11 rounded border px-4 text-sm font-semibold transition ${
              topic === t
                ? "border-primary bg-primary text-[var(--on-primary)]"
                : "border-secondary/20 bg-panel text-secondary hover:border-primary/50"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      {startHere && topic !== "Series" && (
        <p className="mt-6 text-sm text-secondary/80">
          New here? Start the series with{" "}
          <Link href={`/articles/${startHere.slug}`} className="font-semibold text-primary hover:text-heading">
            Part 1: {startHere.title}
          </Link>
          .
        </p>
      )}
      <div className="mt-8">
        {shown.map((post) => (
          <Link
            key={post.slug}
            href={`/articles/${post.slug}`}
            className="group block border-t border-[var(--line)] py-6"
          >
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">
              {post.series ? `${post.series === AWB_BUILD_SERIES ? "Series" : post.series} · Part ${post.seriesPart} of ${post.seriesTotal}${post.series === AWB_BUILD_SERIES && post.seriesPart === 1 ? " · Start here" : ""}` : post.topic || post.tags[0]}
            </p>
            <h2 className="mt-2 text-2xl leading-snug group-hover:underline">{post.title}</h2>
            <p className="mt-2 max-w-text text-base leading-relaxed text-secondary/80">{post.excerpt}</p>
            <p className="flex items-center gap-4 pt-3 text-sm text-secondary/70">
              <span>{post.date}</span>
              <span className="inline-flex items-center gap-1">
                <Clock size={13} aria-hidden="true" /> {post.readingTime} min read
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-primary">
                Read <ArrowRight size={14} aria-hidden="true" />
              </span>
            </p>
          </Link>
        ))}
      </div>
    </>
  );
}
