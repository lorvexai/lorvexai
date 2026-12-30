import { formatIssueDate, type Issue, type Source } from "@/utils/newsletter";

const SITE = "https://lorvexai.com";

export function escapeXml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// "[verify]" shows as a pill on the site. Feeds and email have no pill, so it becomes plain words.
const text = (s: string) => escapeXml(s.replace(/\[verify\]/g, "(to be verified)"));
const para = (s: string) => `<p>${text(s)}</p>`;
const link = (s: Source) => `<a href="${escapeXml(s.url)}">${text(s.label)}</a>`;
const sources = (list: Source[]) => (list.length ? `<p>${list.length > 1 ? "Sources" : "Source"}: ${list.map(link).join(", ")}</p>` : "");
const refs = (list?: string[]) => (list?.length ? `<p><em>${text(list.join(" · "))}</em></p>` : "");
const list = (items: string[], tag: "ul" | "ol" = "ul") => `<${tag}>${items.map((i) => `<li>${i}</li>`).join("")}</${tag}>`;

/** One issue as plain, unstyled HTML: used by the newsletter feed, which Substack can also import. */
export function issueToHtml(issue: Issue): string {
  const { headline } = issue;
  const out: string[] = [];

  if (issue.numbers?.length) {
    out.push(list(issue.numbers.map((n) => `<strong>${text(n.value)}</strong>: ${text(n.label)}`)));
  }

  // The headline is already the item title, so it is not repeated here.
  out.push("<h2>Lead story</h2>", ...headline.body.map(para));
  if (headline.why) out.push(`<p><strong>Why it matters.</strong> ${text(headline.why)}</p>`);
  out.push(refs(headline.refs), sources(headline.sources));
  const takeaways = `<h3>${text(headline.soWhatTitle ?? "Practitioner takeaways")}</h3>${list(issue.takeaways.map(text), "ol")}`;
  if (headline.soWhatTitle) out.push(takeaways);

  for (const section of issue.sections) {
    out.push(`<h2>${text(section.title)}</h2>`);
    if (section.intro) out.push(para(section.intro));
    for (const item of section.items) {
      out.push(
        `<h3>${text(item.title)}</h3>`,
        `<p><em>${text(item.region)}</em></p>`,
        para(item.body),
        `<p><strong>Why it matters.</strong> ${text(item.why)}</p>`,
        refs(item.refs),
        sources(item.sources)
      );
    }
  }

  if (issue.radar?.length) {
    out.push("<h2>Technology radar</h2>", list(issue.radar.map((r) => `<strong>${text(r.status)}: ${text(r.title)}.</strong> ${text(r.text)}`)));
  }
  if (issue.comingUp?.length) {
    out.push(
      `<h2>${text(issue.comingUpTitle ?? "Coming up")}</h2>`,
      list(issue.comingUp.map((c) => `<strong>${text(c.date)}</strong>: ${text(c.text)}`))
    );
  }
  if (!headline.soWhatTitle) out.push(takeaways);
  if (issue.method) out.push(para(issue.method));
  if (issue.disclaimer) out.push(para(issue.disclaimer));

  out.push(
    `<p>Read Issue ${issue.number} (${formatIssueDate(issue.date)}) on the web: <a href="${SITE}/newsletter/${issue.slug}/">lorvexai.com</a></p>`,
    "<p><em>Educational content, not legal, regulatory or investment advice. Check facts against the primary documents. The weekly drafting is assisted by AI and reviewed by the author before publication.</em></p>"
  );
  return out.filter(Boolean).join("\n");
}
