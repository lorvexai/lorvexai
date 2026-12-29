import { CALENDAR, calendarId, hasExactDate, toIcs } from "@/utils/calendar";

export const dynamic = "force-static";
export const dynamicParams = false;

const dated = CALENDAR.filter(hasExactDate);

// One calendar file per date, plus all.ics.
export function generateStaticParams() {
  const files = [...dated.map((e) => `${calendarId(e)}.ics`), "all.ics"];
  if (new Set(files).size !== files.length) throw new Error("Two calendar entries share the same date and area. Make the area text differ.");
  return files.map((file) => ({ file }));
}

export function GET(_: Request, { params }: { params: { file: string } }) {
  const entries = params.file === "all.ics" ? dated : dated.filter((e) => `${calendarId(e)}.ics` === params.file);
  return new Response(toIcs(entries), { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
}
