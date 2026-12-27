// The reader groups shown on /books/ and, in compact form, on the home page.
// `id` is the anchor on /books/, so keep it stable once published.
export type BookReader = { id: string; who: string; text: string; chapters: string };

export const BOOK_READERS: BookReader[] = [
  {
    id: "for-risk-compliance",
    who: "Risk & Compliance Professionals",
    text: "Start with the regulatory map in Chapter 1, then the governance platform (Ch. 5), model risk framework (Ch. 10) and regulatory reporting automation (Ch. 11).",
    chapters: "Ch. 1, 5, 10, 11"
  },
  {
    id: "for-developers",
    who: "Software Developers & ML Engineers",
    text: "Chapters 2–4 and 14 are the technical core: document extraction, the LangGraph agentic pattern, RAG evaluation with RAGAS and the CI/CD gates.",
    chapters: "Ch. 2, 3, 4, 14"
  },
  {
    id: "for-architects",
    who: "Enterprise & Solution Architects",
    text: "Chapters 13, 15 and 16 cover the shared awb_commons library, multi-cloud DORA resilience, the BCBS 239-aligned data platform and the orchestration layer.",
    chapters: "Ch. 13, 15, 16"
  },
  {
    id: "for-model-risk",
    who: "Model Risk Managers & Validators",
    text: "Chapters 1, 5 and 10 walk through the full PRA SS1/23 lifecycle: registration, independent validation and ongoing monitoring.",
    chapters: "Ch. 1, 5, 10"
  },
  {
    id: "for-leaders",
    who: "CROs, CCOs, CTOs & Transformation Leaders",
    text: "Chapter 1 for the business case, the risk-domain chapters (6–10) for what each system saves, and Chapter 16 for the integrated CRO/CFO dashboard.",
    chapters: "Ch. 1, 6–10, 16"
  }
];

export const BOOK_SUMMARY =
  "16 chapters covering 31 AI systems across financial risk, compliance, regulatory reporting and model governance.";
