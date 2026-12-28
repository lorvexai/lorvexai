"use client";

import { Children, useEffect, useState, type ReactNode } from "react";

/**
 * Shows only the dates that have not passed. The site is built once and served as static files,
 * so the check runs again in the reader's browser. `dates` must match the children, in order.
 */
export default function UpcomingDates({ dates, limit, children }: { dates: string[]; limit?: number; children: ReactNode }) {
  const [today, setToday] = useState("");
  useEffect(() => setToday(new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" })), []);
  const shown = Children.toArray(children).filter((_, i) => dates[i] >= today);
  return <>{limit ? shown.slice(0, limit) : shown}</>;
}
