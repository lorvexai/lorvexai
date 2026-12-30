import { ImageResponse } from "next/og";
import { formatIssueDate, getIssue, getIssues } from "@/utils/newsletter";
import { NEWSLETTER_NAME } from "@/utils/site";

export const dynamic = "force-static";
export const alt = `${NEWSLETTER_NAME} issue`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getIssues().map((i) => ({ slug: i.slug }));
}

// Same card as the articles, with the issue number, date and lead story.
export default function Image({ params }: { params: { slug: string } }) {
  const issue = getIssue(params.slug);
  const title = issue?.headline.title ?? NEWSLETTER_NAME;
  const label = issue ? `${NEWSLETTER_NAME} · Issue ${issue.number} · ${formatIssueDate(issue.date)}` : NEWSLETTER_NAME;
  const fontSize = title.length > 110 ? 48 : title.length > 70 ? 56 : title.length > 45 ? 68 : 80;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#F8FAFC", padding: "64px 72px", borderLeft: "16px solid #0E6982" }}>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 700, color: "#0E6982" }}>{label}</div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", fontSize, fontWeight: 700, lineHeight: 1.1, color: "#0F172A", letterSpacing: -1 }}>
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 30, color: "#334155" }}>
          <div style={{ display: "flex" }}>Sreedhara Reddy Kotha</div>
          <div style={{ display: "flex", fontWeight: 700, color: "#0F172A" }}>
            Lorvex<span style={{ color: "#0E6982" }}>AI</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
