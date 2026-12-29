import fs from "fs";
import path from "path";
import { PARTS } from "@/utils/book-data";
import { CALENDAR } from "@/utils/calendar";
import { CHEATSHEETS } from "@/utils/cheatsheets";
import { LEARN_PATHS } from "@/utils/learn";
import { getIssues } from "@/utils/newsletter";
import { getAllPosts } from "@/utils/posts";
import { RADAR } from "@/utils/radar";
import type { SearchDoc } from "@/utils/search-match";

const plain = (t: string) =>
  t
    .replace(/<(style|script)[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&[a-z#0-9]+;/g, " ")
    .replace(/[#*`|>]+/g, " ")
    .replace(/:?-{3,}:?/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Everything a reader can find. Built from the content, so new articles and issues are included on the next build. */
export function buildSearchIndex(): SearchDoc[] {
  const read = (...p: string[]) => fs.readFileSync(path.join(process.cwd(), ...p), "utf8");
  const issues = getIssues().filter((i) => i.status === "published");
  const appendices = fs.readdirSync(path.join(process.cwd(), "content", "book")).filter((f) => f.endsWith(".json"));
  return [
    ...getAllPosts().map((p) => ({
      kind: "Article", title: p.title, url: `/articles/${p.slug}/`, date: p.publishedAt, summary: p.excerpt,
      text: plain(`${p.tags.join(", ")}. ${read("blog", `${p.slug}.md`).replace(/^---[\s\S]*?\n---\n/, "").replace(/```[\s\S]*?```/g, " ")}`)
    })),
    ...issues.map((i) => ({
      kind: "RegAI Brief", title: i.title, url: `/newsletter/${i.slug}/`, date: i.date, summary: i.summary,
      text: plain(
        [
          `Issue ${i.number}.`, i.headline.title, ...i.headline.body, i.headline.why ?? "",
          ...i.sections.flatMap((s) => s.items.flatMap((x) => [`${x.title}.`, x.body, x.why])),
          ...i.takeaways
        ].join(" ")
      )
    })),
    ...LEARN_PATHS.map((p) => ({
      kind: "Learning path", title: p.title, url: `/learn/${p.slug}/`, summary: p.summary,
      text: plain([p.audience, ...p.steps.map((s) => s.why)].join(" "))
    })),
    ...CHEATSHEETS.map((c) => ({
      kind: c.template ? "Excel template" : "Cheatsheet", title: c.title, url: `/learn/cheatsheets/${c.slug}/`, summary: c.summary,
      text: plain([...c.rows.flat(), ...c.lists.flatMap((l) => [l.title, ...l.items])].join(". "))
    })),
    ...CALENDAR.map((e) => ({
      kind: "Regulation date", title: `${e.date}: ${e.area}`, url: "/regulatory-calendar/", expires: e.sort, summary: e.text,
      text: plain(`${e.topic}. ${e.status}. ${e.action} ${e.source.label}`)
    })),
    ...RADAR.map((r) => ({ kind: "Radar", title: r.title, url: "/radar/", summary: r.summary, text: r.status })),
    ...PARTS.flatMap((p) =>
      p.chapters.map((c) => ({
        kind: "Book chapter", title: `Chapter ${Number(c.num)}: ${c.title}`, url: "/books/#chapters", summary: plain(c.summary), text: `${p.name} ${c.mr}`
      }))
    ),
    ...appendices.map((f) => {
      const a = JSON.parse(read("content", "book", f)) as { title: string; html: string };
      return { kind: "Book appendix", title: a.title, url: `/books/appendices/${f.replace(/\.json$/, "")}/`, summary: "", text: plain(a.html) };
    }),
    { kind: "Page", title: "AI for Financial Risk, Compliance and Regulatory Reporting", url: "/books/", summary: "The book: what is inside, who it is for and where to buy it.", text: "buy paperback kindle leanpub author" },
    { kind: "Page", title: "Sample chapter: AI Agents for Risk and Compliance Workflows", url: "/books/sample-chapter/", summary: "A preview of Chapter 3 of the book.", text: "agents credit decision agent free preview" },
    { kind: "Page", title: "About Sreedhara Reddy Kotha", url: "/about/", summary: "Who writes LorvexAI, and why.", text: "author background experience linkedin" },
    { kind: "Page", title: "Contact", url: "/contact/", summary: "Send a question or a correction.", text: "email message" },
    { kind: "Page", title: "Start here", url: "/start-here/", summary: "New to LorvexAI? Pick the path that fits.", text: "new beginner guide" }
  ];
}
