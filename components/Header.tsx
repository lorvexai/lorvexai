"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import Logo from "@/components/Logo";
import { usePathname } from "next/navigation";

const links = [
  { href: "/books", label: "Books" },
  { href: "/articles", label: "Articles" },
  { href: "/resources", label: "Resources" },
  { href: "/newsletter", label: "Newsletter" },
  { href: "/about", label: "About" }
];

// Pages that belong under the Resources hub, so the nav item stays highlighted on them.
const RESOURCE_PATHS = ["/resources", "/toolkit", "/crosswalk", "/tools", "/model-watch", "/regulatory-calendar", "/radar"];

// "page" when the link is the current page, "location" when the current page sits inside that section,
// for example an article under Articles or the toolkit under Resources.
function currentState(pathname: string | null, href: string): "page" | "location" | undefined {
  const path = (pathname || "/").replace(/\/+$/, "") || "/";
  if (path === href) return "page";
  const children = href === "/resources" ? RESOURCE_PATHS : [href];
  return children.some((p) => path === p || path.startsWith(`${p}/`)) ? "location" : undefined;
}

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-6">
      <div className="glass mx-auto w-full max-w-6xl rounded-2xl px-5 py-2.5 shadow-lg shadow-black/10">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 text-heading" aria-label="LorvexAI home">
            <Logo />
          </Link>

          <div className="flex items-center gap-2">
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              {links.map((item) => {
                const current = currentState(pathname, item.href);
            const active = Boolean(current);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={current}
                    className={`min-h-10 rounded-full px-3 py-2 text-sm transition ${
                      active ? "bg-primary/15 text-heading ring-1 ring-primary/30" : "text-secondary/80 hover:bg-secondary/10 hover:text-heading"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <ThemeToggle />
          </div>
        </div>

        <nav className="mt-3 grid grid-cols-5 gap-1.5 pb-1 lg:hidden" aria-label="Mobile navigation">
          {links.map((item) => {
            const current = currentState(pathname, item.href);
            const active = Boolean(current);
            return (
              <Link
                key={`mobile-${item.href}`}
                href={item.href}
                aria-current={current}
                className={
                  active
                    ? "inline-flex min-h-11 items-center justify-center rounded-full border border-primary/45 bg-primary/20 px-0.5 text-[12px] font-semibold text-heading"
                    : "inline-flex min-h-11 items-center justify-center rounded-full border border-secondary/35 bg-background/30 px-0.5 text-[12px] text-secondary/85"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
