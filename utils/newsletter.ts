import fs from "fs";
import path from "path";

export type Source = { label: string; url: string };
// "[verify]" anywhere in an item's region, title, body or why shows as a "verify" pill.
export type Item = { region: string; title: string; body: string; why: string; sources: Source[]; refs?: string[] };
export type Section = { id: string; title: string; intro?: string; items: Item[] };
export type Issue = {
  number: number;
  slug: string;
  date: string;
  status: "preview" | "published";
  title: string;
  summary: string;
  masthead?: { strapline: string; ticker: string[] };
  headline: {
    region: string;
    label?: string;
    title: string;
    body: string[];
    why?: string;
    refs?: string[];
    // When set, the takeaways appear as a panel in the lead story instead of at the end of the issue.
    soWhatTitle?: string;
    sources: Source[];
  };
  sections: Section[];
  takeaways: string[];
  numbers?: { value: string; label: string }[];
  radar?: { status: "Now" | "Building" | "Watch"; title: string; text: string }[];
  comingUpTitle?: string;
  comingUp?: { date: string; text: string; major?: boolean }[];
  sourceList?: Source[];
  method?: string;
  teaser?: string;
  disclaimer?: string;
  related?: { label: string; href: string }[];
};

const dir = path.join(process.cwd(), "content", "newsletter");

export function getIssues(): Issue[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) as Issue)
    .sort((a, b) => b.number - a.number);
}

export function getIssue(slug: string): Issue | undefined {
  return getIssues().find((i) => i.slug === slug);
}

export function formatIssueDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
