// Scoring scales and tier matrix for the browser tiering calculator. Keep in step with the Scales sheet in
// public/downloads/awb-use-case-risk-tiering-worksheet.xlsx (built by scripts/toolkit/build_templates.py).
// Illustrative only. These are not a regulatory standard.

export type FactorGroup = "impact" | "complexity";

export type Factor = {
  id: string;
  label: string;
  group: FactorGroup;
  low: string;
  mid: string;
  high: string;
};

export const FACTORS: Factor[] = [
  { id: "financial", label: "Financial impact", group: "impact", low: "Negligible effect on income, cost or capital", mid: "Moderate effect that a business line could absorb", high: "Material effect on income, cost or capital" },
  { id: "customer", label: "Customer or conduct impact", group: "impact", low: "No customer-facing effect", mid: "Indirect effect, or customers can easily seek redress", high: "Directly affects customer outcomes, pricing or access" },
  { id: "reporting", label: "Regulatory reporting impact", group: "impact", low: "No effect on regulatory returns", mid: "Supports preparation of a return, with manual checks", high: "Figures flow into a regulatory submission" },
  { id: "prudential", label: "Prudential or operational risk impact", group: "impact", low: "Little effect on capital, liquidity, credit, market or operational risk", mid: "Informs a risk view that others also check", high: "Drives a risk measure, limit or control" },
  { id: "automation", label: "Degree of automation", group: "complexity", low: "A person makes every decision", mid: "A person approves each output", high: "Acts without a person in the loop" },
  { id: "explainability", label: "Complexity and explainability", group: "complexity", low: "Simple and easy to explain", mid: "Some opacity, explainable with effort", high: "Hard to explain or to test fully" },
  { id: "data", label: "Data sensitivity", group: "complexity", low: "Public or non-sensitive data", mid: "Internal or confidential business data", high: "Personal, customer or special category data" },
  { id: "thirdparty", label: "Third-party dependency", group: "complexity", low: "Built and run in-house", mid: "Relies on a vendor with a working alternative", high: "Relies on a vendor with no practical alternative" },
  { id: "reversibility", label: "Reversibility of errors", group: "complexity", low: "Errors are caught and fixed with little cost", mid: "Errors take effort to unwind", high: "Errors are hard or impossible to reverse" }
];

export type Tier = "Tier 1" | "Tier 2" | "Tier 3";

// Rows: impact 1 to 3. Columns: complexity 1 to 3.
export const MATRIX: Tier[][] = [
  ["Tier 1", "Tier 1", "Tier 2"],
  ["Tier 2", "Tier 2", "Tier 3"],
  ["Tier 3", "Tier 3", "Tier 3"]
];

export const TIER_NOTES: Record<Tier, string> = {
  "Tier 1": "Might allow lightweight registration and basic rules.",
  "Tier 2": "Might need a documented evidence pack, testing and periodic review.",
  "Tier 3": "Might trigger formal model risk governance, validation, senior approval and tighter monitoring."
};

// Spreadsheet ROUND() rounds halves away from zero, which Math.round also does for positive numbers.
export function score(values: Record<string, number>) {
  const impact = FACTORS.filter((f) => f.group === "impact").map((f) => values[f.id]);
  const complexity = FACTORS.filter((f) => f.group === "complexity").map((f) => values[f.id]);
  if (impact.some((v) => !v) || complexity.some((v) => !v)) return null;
  const impactScore = Math.max(...impact);
  const complexityScore = Math.round(complexity.reduce((a, b) => a + b, 0) / complexity.length);
  return { impactScore, complexityScore, tier: MATRIX[impactScore - 1][complexityScore - 1] };
}
