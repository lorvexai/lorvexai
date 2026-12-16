// Your newsletter subscribe page (Substack, Beehiiv, Buttondown...). Set it here, or via the
// NEXT_PUBLIC_NEWSLETTER_URL build variable. If empty, sign-up points to the contact page.
export const NEWSLETTER_URL: string = process.env.NEXT_PUBLIC_NEWSLETTER_URL || "https://lorvexai.substack.com/subscribe";
export const NEWSLETTER_NAME = "RegAI Brief";
export const BOOK_PAPERBACK_URL = "https://www.amazon.co.uk/dp/B0HBR8JG9V";
export const BOOK_KINDLE_URL = "https://www.amazon.co.uk/dp/B0HD2KSJJB";

// Cloudflare Web Analytics (cookieless). Paste the site token from Cloudflare dashboard > Analytics & Logs > Web Analytics,
// or set NEXT_PUBLIC_CF_ANALYTICS_TOKEN at build time. While empty, no analytics script is loaded.
export const CF_ANALYTICS_TOKEN: string = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN || "";

// On the GitHub Pages project build the site lives under /lorvexai. Next.js adds that prefix to <Link> but not to plain
// <a> and <img> paths, so use this for public files such as downloads and images.
export const BASE_PATH: string = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const assetPath = (path: string) => `${BASE_PATH}${path}`;
