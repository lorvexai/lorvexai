import { getIssues } from "@/utils/newsletter";
import { getAllPosts } from "@/utils/posts";
import { rssResponse } from "@/utils/rss";
import { NEWSLETTER_NAME } from "@/utils/site";

export const dynamic = "force-static";

// Everything published on the site: articles and newsletter issues, as summaries.
export function GET() {
  return rssResponse({
    title: "LorvexAI",
    description: "Articles and a weekly briefing on AI that banks can govern, audit and defend.",
    page: "/",
    self: "/rss.xml",
    items: [
      ...getAllPosts().map((p) => ({ title: p.title, path: `/articles/${p.slug}/`, date: p.publishedAt, summary: p.excerpt })),
      ...getIssues()
        .filter((i) => i.status === "published")
        .map((i) => ({
          title: `${NEWSLETTER_NAME} #${i.number}: ${i.headline.title}`,
          path: `/newsletter/${i.slug}/`,
          date: i.date,
          summary: i.summary
        }))
    ]
  });
}
