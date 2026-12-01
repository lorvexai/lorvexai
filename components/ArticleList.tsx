"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { PostMeta } from "@/utils/posts";

const SERIES_NAME = "The AWB Build";
const MODEL_WATCH = "Model Watch";
const TOPICS = ["All", SERIES_NAME, MODEL_WATCH, "RAG", "Agents", "Governance", "Architecture", "RegTech"] as const;
const isModelWatch = (p: PostMeta) => /^model watch\b/i.test(p.title) || p.tags.some((t) => t.toLowerCase() === "model watch");
const inTopic = (p: PostMeta, t: string) =>
  t === "All" ? true : t === SERIES_NAME ? Boolean(p.series) : t === MODEL_WATCH ? isModelWatch(p) : p.topic === t;

export default function ArticleList({ posts }: { posts: PostMeta[] }) {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("All");
  const available = TOPICS.filter((t) => t === "All" || posts.some((p) => inTopic(p, t)));
  const filtered = posts.filter((p) => inTopic(p, topic));
  const shown =
    topic === SERIES_NAME ? [...filtered].sort((a, b) => (a.seriesPart ?? 0) - (b.seriesPart ?? 0)) : filtered;
  const seriesPosts = posts.filter((p) => p.series).sort((a, b) => (a.seriesPart ?? 0) - (b.seriesPart ?? 0));
  const otherPosts = posts.filter((p) => !p.series);
  const complete = seriesPosts.length > 0 && seriesPosts.length >= (seriesPosts[0]?.seriesTotal ?? 0);

  const renderCard = (post: PostMeta) => (
    <Link key={post.slug} href={`/articles/${post.slug}`} className="card-solid group flex flex-col p-6">
      <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">
        {post.series ? `${post.series} · Part ${post.seriesPart} of ${post.seriesTotal}${post.seriesPart === 1 ? " · Start here" : ""}` : post.topic || post.tags[0]}
      </p>
      <h3 className="mt-3 text-2xl font-semibold leading-snug text-heading">{post.title}</h3>
      <p className="mt-3 text-base leading-relaxed text-secondary/80">{post.excerpt}</p>
      <p className="mt-auto flex items-center gap-4 pt-5 text-sm text-secondary/70">
        <span>{post.date}</span>
        <span className="inline-flex items-center gap-1">
          <Clock size={13} aria-hidden="true" /> {post.readingTime} min read
        </span>
        <span className="ml-auto inline-flex items-center gap-1 font-semibold text-primary">
          Read <ArrowRight size={14} aria-hidden="true" />
        </span>
      </p>
    </Link>
  );

  return (
    <>
      <div role="group" aria-label="Filter articles by topic" className="mt-8 flex flex-wrap gap-2">
        {available.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={topic === t}
            onClick={() => setTopic(t)}
            className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition ${
              topic === t
                ? "border-primary bg-primary text-[var(--on-primary)]"
                : "border-secondary/20 bg-panel text-secondary hover:border-primary/50"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      {topic === "All" ? (
        <>
          <div className="mt-8 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-2xl font-semibold text-heading">The AWB Build, in reading order</h2>
            <p className="text-sm font-semibold text-primary">
              {complete ? `Complete: all ${seriesPosts.length} parts published` : `${seriesPosts.length} of ${seriesPosts[0]?.seriesTotal ?? seriesPosts.length} parts published`}{" "}
              <Link href="/awb-build" className="ml-2 underline hover:text-heading">About the series</Link>
            </p>
          </div>
          <div className="mt-4 grid gap-6 md:grid-cols-2">{seriesPosts.map((post) => renderCard(post))}</div>
          {otherPosts.length > 0 && (
            <>
              <h2 className="mt-14 text-2xl font-semibold text-heading">More articles</h2>
              <p className="mt-2 text-sm text-secondary/80">Standalone pieces on governance, RegTech and agents. Most can be read on their own.</p>
              <div className="mt-4 grid gap-6 md:grid-cols-2">{otherPosts.map((post) => renderCard(post))}</div>
            </>
          )}
        </>
      ) : (
        <>
          {topic === MODEL_WATCH && (
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-secondary/80">
              Short notes on major model releases and changes from Anthropic, OpenAI and Google, read as a regulated bank would
              read them: what changed, and what it means for model inventory and revalidation.
            </p>
          )}
        <div className="mt-8 grid gap-6 md:grid-cols-2">{shown.map((post) => renderCard(post))}</div>
        </>
      )}
    </>
  );
}
