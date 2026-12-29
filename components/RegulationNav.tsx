import Link from "next/link";

const PAGES = [
  { href: "/regulatory-calendar", label: "Calendar", text: "dates and deadlines" },
  { href: "/radar", label: "Radar", text: "what is live, being built and worth watching" }
];

/** Links the two Regulation pages to each other, above the page title. */
export default function RegulationNav({ current }: { current: "/regulatory-calendar" | "/radar" }) {
  return (
    <nav aria-label="Regulation pages" className="mb-8 flex flex-wrap gap-x-8 border-b border-[var(--line)]">
      {PAGES.map((p) => (
        <Link
          key={p.href}
          href={p.href}
          aria-current={p.href === current ? "page" : undefined}
          className={`-mb-px inline-flex min-h-11 items-center border-b-[3px] text-base ${
            p.href === current ? "border-primary font-semibold text-primary" : "border-transparent text-secondary hover:text-primary"
          }`}
        >
          {p.label}
          <span className="ml-2 hidden text-sm font-normal text-secondary/75 sm:inline">{p.text}</span>
        </Link>
      ))}
    </nav>
  );
}
