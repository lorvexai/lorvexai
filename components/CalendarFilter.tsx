"use client";

import { Children, useEffect, useState, type ReactNode } from "react";
import type { CalendarRegion, CalendarTopic } from "@/utils/calendar";

type Item = { sort: string; topic: CalendarTopic; region: CalendarRegion; exact: boolean; added?: string };
type Props = { items: Item[]; topics: readonly CalendarTopic[]; regions: readonly CalendarRegion[]; children: ReactNode };

const DAY = 86_400_000;
const days = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / DAY);

/** "Tomorrow", "In 5 days", "In 3 weeks". Nothing beyond four weeks. */
function countdown(today: string, item: Item) {
  const n = days(today, item.sort);
  if (!item.exact || n < 0 || n > 28) return null;
  if (n === 0) return "Today";
  if (n === 1) return "Tomorrow";
  return n < 14 ? `In ${n} days` : `In ${Math.floor(n / 7)} weeks`;
}

function Buttons<T extends string>({ label, all, options, value, count, onChange }: {
  label: string; all: string; options: readonly T[]; value: T | "All"; count: (v: T | "All") => number; onChange: (v: T | "All") => void;
}) {
  return (
    <div role="group" aria-label={`Filter dates by ${label.toLowerCase()}`} className="flex flex-wrap items-center gap-2">
      <span className="w-full text-sm font-semibold text-heading md:w-16" aria-hidden="true">{label}</span>
      {(["All", ...options] as (T | "All")[]).map((o) => {
        const n = count(o);
        return (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            disabled={n === 0 && value !== o}
            onClick={() => onChange(o)}
            className={`min-h-11 rounded border px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
              value === o
                ? "border-primary bg-primary text-[var(--on-primary)]"
                : "border-secondary/20 bg-panel text-secondary enabled:hover:border-primary/50"
            }`}
          >
            {o === "All" ? all : o} <span className="font-normal">({n})</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Topic and region buttons above the regulation list, plus the labels that depend on today's date.
 * These run in the reader's browser, because the site is built once and served as static files.
 * `items` must match the children, in order.
 */
export default function CalendarFilter({ items, topics, regions, children }: Props) {
  const [today, setToday] = useState("");
  const [topic, setTopic] = useState<"All" | CalendarTopic>("All");
  const [region, setRegion] = useState<"All" | CalendarRegion>("All");
  useEffect(() => setToday(new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" })), []);

  const match = (x: Item, t: "All" | CalendarTopic, r: "All" | CalendarRegion) =>
    x.sort >= today && (t === "All" || x.topic === t) && (r === "All" || x.region === r);
  const count = (t: "All" | CalendarTopic, r: "All" | CalendarRegion) => items.filter((x) => match(x, t, r)).length;
  const rows = Children.toArray(children);

  return (
    <>
      <div className="mt-8 space-y-4">
        <Buttons label="Topic" all="All" options={topics} value={topic} count={(t) => count(t, region)} onChange={setTopic} />
        <Buttons label="Region" all="All" options={regions} value={region} count={(r) => count(topic, r)} onChange={setRegion} />
      </div>
      <p className="sr-only" role="status">{count(topic, region)} dates shown</p>
      <ol className="mt-6 border-t border-[var(--line)]">
        {items.map((item, i) => {
          if (!match(item, topic, region)) return null;
          const soon = today ? countdown(today, item) : null;
          const isNew = Boolean(today && item.added && days(item.added, today) >= 0 && days(item.added, today) < 7);
          return (
            <li key={i} className="border-b border-[var(--line)] py-5">
              {(soon || isNew) && (
                <p className="mb-2 flex flex-wrap gap-2 text-xs font-semibold leading-6">
                  {soon && <span className="rounded-sm border border-current px-2 text-[var(--warn)]">{soon}</span>}
                  {isNew && <span className="rounded-sm bg-primary/10 px-2 text-primary">Added this week</span>}
                </p>
              )}
              {rows[i]}
            </li>
          );
        })}
      </ol>
    </>
  );
}
