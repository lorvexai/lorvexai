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
  /** Excel file in public/downloads/templates. When set, this is the download in place of a PDF. */
  template?: string;
};

export const CHEATSHEETS: Cheatsheet[] = data;

/**
 * Public path of the download: an Excel template or a one-page PDF. After editing the JSON, run
 * scripts/cheatsheets/build_pdfs.py to refresh the PDFs. scripts/templates/build_templates.py makes the Excel files.
 */
export function cheatsheetDownload(sheet: Cheatsheet) {
  const file = sheet.template ? `/downloads/templates/${sheet.template}` : `/downloads/cheatsheets/${sheet.slug}.pdf`;
  if (!fs.existsSync(path.join(process.cwd(), "public", file))) throw new Error(`Missing cheatsheet download: ${file}`);
  return file;
}

export function cheatsheetKind(sheet: Cheatsheet) {
  return sheet.template ? "Cheatsheet with Excel template" : "Cheatsheet";
}
