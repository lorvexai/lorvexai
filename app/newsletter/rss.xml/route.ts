import { issueToHtml } from "@/utils/issue-html";
import { getIssues } from "@/utils/newsletter";
import { rssResponse } from "@/utils/rss";
import { NEWSLETTER_NAME } from "@/utils/site";

export const dynamic = "force-static";

// The newsletter only, with the full text of every issue.
export function GET() {
  return rssResponse({
    title: NEWSLETTER_NAME,
    description: "A weekly briefing on AI in banking, risk and regulation.",
    page: "/newsletter/",
    self: "/newsletter/rss.xml",
    items: getIssues()
      .filter((i) => i.status === "published")
      .map((i) => ({
        title: `${NEWSLETTER_NAME} #${i.number}: ${i.headline.title}`,
        path: `/newsletter/${i.slug}/`,
        date: i.date,
        summary: i.summary,
        html: issueToHtml(i)
      }))
  });
}
