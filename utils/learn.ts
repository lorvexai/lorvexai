import { getIssues } from "@/utils/newsletter";
import { getAllPosts } from "@/utils/posts";

// Learn paths link to pages that already exist. They never copy an article.
// `slug` is the public address (/learn/<slug>/), so do not change it once published.
type Source =
  | { article: string }
  | { latestIssue: true }
  | { href: string; title: string; kind: string };

type Path = {
  slug: string;
  title: string;
  summary: string;
  audience: string;
  /** Matching reader entry on /books/, from utils/book-readers.ts */
  bookAnchor: string;
  /** Optional diagram under the introduction. `src` is a path under /public. */
  diagram?: { src: string; alt: string; width: number; height: number };
  /** Optional line under the steps, for example about parts still to come. */
  note?: string;
  steps: (Source & { why: string })[];
};

export const LEARN_PATHS: Path[] = [
  {
    slug: "risk-and-compliance",
    title: "Risk and compliance",
    summary: "What to ask for, where people must sign off, and what to watch once an AI system is live.",
    audience: "Model risk, compliance and audit teams who need to review or challenge an AI system.",
    bookAnchor: "for-risk-compliance",
    steps: [
      {
        article: "ss1-23-and-llms-what-model-risk-teams-should-do",
        why: "Start here. It maps each of the PRA's five model risk principles to an AI assistant, so you know what applies."
      },
      {
        href: "/downloads/regulatory-rag-evidence-checklist.pdf",
        title: "Regulatory RAG evidence checklist",
        kind: "PDF",
        why: "Turns those principles into the evidence a validator or auditor will ask for."
      },
      {
        article: "how-to-oversee-ai-you-buy-from-a-vendor",
        why: "Much of your AI will be bought. This covers what to ask the vendor for and what only you can test."
      },
      {
        article: "human-in-the-loop-gates-for-ai-agents",
        why: "Helps you decide which actions need approval, who gives it, and what record it leaves."
      },
      {
        article: "monitoring-llm-systems-in-production",
        why: "A system can pass validation and still get worse later. This covers what to watch after launch."
      },
      {
        href: "/regulatory-calendar",
        title: "Regulatory calendar",
        kind: "Calendar",
        why: "Keeps you ahead of EU, UK and US dates, each with a source."
      }
    ]
  },
  {
    slug: "building-ai-systems",
    title: "Building AI systems",
    summary: "The six-part AWB Build: from a demo that fails review to an assistant with controls and an audit trail.",
    audience: "Engineers, architects and product owners building AI for a regulated bank.",
    bookAnchor: "for-developers",
    steps: [
      {
        article: "why-rag-demos-fail-in-regulated-banks",
        why: "Sets out the five questions your design has to answer before a bank will approve it."
      },
      {
        article: "rag-that-cites-its-sources",
        why: "Shows how to give answers a reviewer can check, and when the system should refuse."
      },
      {
        article: "from-chatbot-to-agent",
        why: "Some questions need several lookups. This adds an agent, and the limits that keep it under control."
      },
      {
        article: "multi-agent-orchestration-without-chaos",
        why: "More agents mean more ways to fail. Learn when to add one and how to contain errors."
      },
      {
        article: "guardrails-sign-off-and-audit-trails",
        why: "Covers the controls, approvals and records that let someone else check the system."
      },
      {
        article: "evaluating-and-monitoring-agents-in-production",
        why: "Launch is not the finish. This covers testing, live monitoring and when to revalidate."
      }
    ]
  },
  {
    slug: "ai-engineering",
    title: "AI engineering",
    summary: "How to build and test each layer of an AI assistant, with small Python examples you can download.",
    audience: "Engineers and technical leads who want to see how the controls work in code.",
    bookAnchor: "for-developers",
    diagram: {
      src: "/diagrams/five-layers-ai-assistant.svg",
      alt: "Five nested layers of an AI assistant: the prompt sits inside the context, inside the harness, inside the loop, inside the graph, with a typical fault for each",
      width: 1200,
      height: 614
    },
    steps: [
      {
        article: "five-layers-of-an-ai-assistant",
        why: "Start here. It helps you find which layer is at fault before you change anything."
      },
      {
        article: "prompt-engineering-a-validator-can-test",
        why: "Shows how to version a prompt, test it and stop a change that breaks something."
      },
      {
        article: "context-engineering-for-regulated-banks",
        why: "Controls what the model may see, so an outdated or restricted document stays out."
      },
      {
        article: "harness-engineering-for-ai-assistants",
        why: "Puts a check in front of every tool, so the model cannot do what the user may not."
      },
      {
        article: "loops-and-graphs-for-ai-agents",
        why: "Decides when an agent stops searching, and makes sure nobody can skip an approval."
      }
    ]
  },
  {
    slug: "senior-leaders",
    title: "Senior leaders",
    summary: "The questions to put to your teams before you approve an AI system, and how to stay up to date.",
    audience: "CROs, CCOs, CTOs and transformation leaders who approve or sponsor AI systems.",
    bookAnchor: "for-leaders",
    steps: [
      {
        article: "why-rag-demos-fail-in-regulated-banks",
        why: "Gives you five questions to ask when a demo looks convincing."
      },
      {
        article: "guardrails-sign-off-and-audit-trails",
        why: "Explains who should sign off what, and the record you should expect to see."
      },
      {
        article: "ss1-23-and-llms-what-model-risk-teams-should-do",
        why: "Sets out what the PRA's model risk principles mean for AI assistants, in plain terms."
      },
      { latestIssue: true, why: "A short weekly briefing on what changed in finance and AI regulation, with sources." }
    ]
  }
];

export type LearnStep = { href: string; title: string; kind: string; why: string };

/** Titles and reading times come from the pages themselves, so they stay in step. Fails the build on a missing page. */
export function getLearnSteps(path: Path): LearnStep[] {
  const posts = getAllPosts();
  return path.steps.map((s) => {
    if ("article" in s) {
      const post = posts.find((p) => p.slug === s.article);
      if (!post) throw new Error(`Learn path "${path.slug}" links to a missing article: ${s.article}`);
      return { href: `/articles/${post.slug}`, title: post.title, kind: `Article, ${post.readingTime} min read`, why: s.why };
    }
    if ("latestIssue" in s) {
      const issue = getIssues().find((i) => i.status === "published");
      return {
        href: issue ? `/newsletter/${issue.slug}` : "/newsletter",
        title: "The latest RegAI Brief",
        kind: issue ? `Newsletter, issue ${issue.number}` : "Newsletter",
        why: s.why
      };
    }
    return s;
  });
}
