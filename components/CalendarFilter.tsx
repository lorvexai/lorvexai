"use client";

import { Children, useEffect, useState, type ReactNode } from "react";
import { CALENDAR_TOPICS, type CalendarTopic } from "@/utils/calendar";

/**
 * Topic buttons above the regulation list. Dates that have passed are dropped in the reader's browser,
 * because the site is built once and served as static files. `items` must match the children, in order.
 */
export default function CalendarFilter({ items, children }: { items: { sort: string; topic: CalendarTopic }[]; children: ReactNode }) {
  const [today, setToday] = useState("");
  const [topic, setTopic] = useState<"All" | CalendarTopic>("All");
  useEffect(() => setToday(new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" })), []);
  const current = (i: number) => items[i].sort >= today;
  const count = (t: "All" | CalendarTopic) => items.filter((x, i) => current(i) && (t === "All" || x.topic === t)).length;
  const options = (["All", ...CALENDAR_TOPICS] as const).filter((t) => t === "All" || t === topic || count(t) > 0);
  const shown = Children.toArray(children).filter((_, i) => current(i) && (topic === "All" || items[i].topic === topic));

  return (
    <>
      <div role="group" aria-label="Filter dates by topic" className="mt-8 flex flex-wrap gap-2">
        {options.map((t) => (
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
            {t} <span className="font-normal">({count(t)})</span>
          </button>
        ))}
      </div>
      <ol className="mt-6 border-t border-[var(--line)]">{shown}</ol>
    </>
  );
}
