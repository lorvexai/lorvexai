import fs from "fs";
import path from "path";
import data from "@/content/learn/cheatsheets.json";

export type Cheatsheet = {
  slug: string;
  /** Slug of the matching path in utils/learn.ts */
  path: string;
  title: string;
  summary: string;
  columns: string[];
  rows: string[][];
  lists: { title: string; items: string[] }[];
  note: string;
  source?: { label: string; url: string };
  /** Article to read next */
  article: string;
};

export const CHEATSHEETS: Cheatsheet[] = data;

/** Public path of the PDF. After editing the JSON, run scripts/cheatsheets/build_pdfs.py to refresh it. */
export function cheatsheetPdf(slug: string) {
  const file = `/downloads/cheatsheets/${slug}.pdf`;
  if (!fs.existsSync(path.join(process.cwd(), "public", file))) throw new Error(`Missing cheatsheet PDF: ${file}`);
  return file;
}
