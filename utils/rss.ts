import { escapeXml } from "@/utils/issue-html";

const SITE = "https://lorvexai.com";

export type FeedItem = { title: string; path: string; date: string; summary: string; html?: string };

/** RSS 2.0. Items carry a summary, plus the full text when `html` is given. */
export function rssResponse(feed: { title: string; description: string; page: string; self: string; items: FeedItem[] }) {
  const pubDate = (d: string) => new Date(d).toUTCString();
  const items = [...feed.items].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${escapeXml(feed.title)}</title>
<link>${SITE}${feed.page}</link>
<description>${escapeXml(feed.description)}</description>
<language>en-GB</language>
<atom:link href="${SITE}${feed.self}" rel="self" type="application/rss+xml"/>
${items
  .map(
    (i) => `<item>
<title>${escapeXml(i.title)}</title>
<link>${SITE}${i.path}</link>
<guid isPermaLink="true">${SITE}${i.path}</guid>
<pubDate>${pubDate(i.date)}</pubDate>
<dc:creator>Sreedhara Reddy Kotha</dc:creator>
<description>${escapeXml(i.summary)}</description>${
      i.html ? `\n<content:encoded><![CDATA[${i.html.replace(/]]>/g, "]]]]><![CDATA[>")}]]></content:encoded>` : ""
    }
</item>`
  )
  .join("\n")}
</channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
