export type SearchDoc = { kind: string; title: string; url: string; date?: string; expires?: string; summary: string; text: string };
export type SearchHit = SearchDoc & { snippet: string };

const norm = (t: string) => t.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "");
const escape = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const SMALL = new Set(["a", "an", "and", "the", "of", "for", "to", "in", "on", "is", "are", "what", "how", "do", "does", "with"]);

export function searchTerms(query: string) {
  const all = norm(query).split(/[^a-z0-9./£%-]+/).map((t) => t.replace(/^[.\-/]+|[.\-/]+$/g, "")).filter(Boolean);
  const useful = all.filter((t) => !SMALL.has(t));
  return [...new Set(useful.length ? useful : all)].slice(0, 8);
}

/** Matches the start of a word, so "valid" finds "validation" but "rag" does not find "storage". */
export const termPattern = (term: string) => `${/^[a-z0-9]/.test(term) ? "\\b" : ""}${escape(term)}`;

function snippetFor(text: string, terms: string[]) {
  const at = Math.min(...terms.map((t) => norm(text).search(new RegExp(termPattern(t)))).filter((n) => n >= 0));
  if (!Number.isFinite(at)) return "";
  const start = at < 70 ? 0 : text.indexOf(" ", at - 60) + 1;
  const end = text.length <= start + 200 ? text.length : text.lastIndexOf(" ", start + 200);
  return `${start ? "... " : ""}${text.slice(start, end)}${end < text.length ? " ..." : ""}`;
}

/** Every word must appear somewhere. Titles count most, then summaries, then the full text. */
export function search(docs: SearchDoc[], query: string, today: string): SearchHit[] {
  const terms = searchTerms(query);
  if (!terms.length) return [];
  const phrase = norm(query).trim();
  return docs
    .filter((d) => !d.expires || d.expires >= today)
    .map((d) => {
      const [title, summary, text] = [norm(d.title), norm(d.summary), norm(d.text)];
      let score = 0;
      for (const t of terms) {
        const re = new RegExp(termPattern(t), "g");
        const s = (title.match(re) ? 12 : 0) + (summary.match(re) ? 5 : 0) + Math.min(text.match(re)?.length ?? 0, 5);
        if (!s) return null;
        score += s;
      }
      if (terms.length > 1) score += title.includes(phrase) ? 15 : summary.includes(phrase) || text.includes(phrase) ? 6 : 0;
      const inSummary = terms.some((t) => new RegExp(termPattern(t)).test(summary));
      return { doc: d, score, snippet: inSummary || !d.text ? d.summary : snippetFor(d.text, terms) || d.summary };
    })
    .filter((x): x is { doc: SearchDoc; score: number; snippet: string } => x !== null)
    .sort((a, b) => b.score - a.score || (b.doc.date ?? "").localeCompare(a.doc.date ?? ""))
    .map((x) => ({ ...x.doc, snippet: x.snippet }));
}
