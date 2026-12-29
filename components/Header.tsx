"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import Logo from "@/components/Logo";
import { NEWSLETTER_URL } from "@/utils/site";

const links = [
  { href: "/articles", label: "Insights" },
  { href: "/learn", label: "Learn" },
  { href: "/newsletter", label: "RegAI Brief" },
  { href: "/regulatory-calendar", label: "Regulation" },
  { href: "/books", label: "Book" },
  { href: "/about", label: "About" }
];

export default function Header() {
  const pathname = usePathname() || "/";
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname]);

  const items = (className: string) =>
    links.map((item) => {
      const active = pathname.startsWith(item.href);
      return (
        <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}
          className={`${className} ${active ? "font-semibold text-primary" : "text-secondary hover:text-primary"}`}>
          {item.label}
        </Link>
      );
    });

  return (
    <header className="relative z-50 border-b border-[var(--line)]">
      <div className="mx-auto flex min-h-[68px] w-full max-w-6xl items-center gap-2 px-6 sm:gap-4">
        <Link href="/" className="mr-auto flex min-h-11 items-center text-heading" aria-label="LorvexAI home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {items("inline-flex min-h-11 items-center text-[15px]")}
        </nav>
        <Link
          href="/search"
          aria-label="Search this site"
          title="Search this site"
          aria-current={pathname.startsWith("/search") ? "page" : undefined}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-[var(--line)] text-secondary/85 transition hover:border-primary/50 hover:text-heading"
        >
          <Search size={18} aria-hidden="true" />
        </Link>
        <ThemeToggle />
        <div className="hidden lg:block">
          <a href={NEWSLETTER_URL} target="_blank" rel="noopener noreferrer" className="btn-primary min-h-11 py-2 text-sm">
            Subscribe
          </a>
        </div>
        <details ref={menu} className="lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center rounded border border-[var(--line)] px-4 text-sm font-semibold text-heading">
            Menu
          </summary>
          <nav aria-label="Mobile navigation" className="absolute inset-x-0 top-full flex flex-col border-b border-[var(--line)] bg-surface px-6 py-3">
            {items("flex min-h-11 items-center")}
            <a href={NEWSLETTER_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-2 min-h-11 text-sm">
              Subscribe
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
