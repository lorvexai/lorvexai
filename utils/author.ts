import fs from "fs";
import path from "path";

// Add a square photo at public/about/portrait.jpg and it appears on the About and book pages. Without it, neither shows a gap.
const PORTRAIT = "/about/portrait.jpg";

export function getPortrait(): string | null {
  const exists = fs.existsSync(path.join(process.cwd(), "public", PORTRAIT));
  return exists ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${PORTRAIT}` : null;
}
