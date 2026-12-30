import Link from "next/link";

const columns: [string, [string, string][]][] = [
  ["Insights", [["/articles", "All articles"], ["/start-here", "Start here"], ["/newsletter", "RegAI Brief"], ["/rss.xml", "RSS feed"]]],
  ["Learn", [["/learn", "Reading paths"], ["/learn#templates", "Templates"], ["/downloads/regulatory-rag-evidence-checklist.pdf", "Evidence checklist"]]],
  ["Regulation", [["/regulatory-calendar", "Calendar"], ["/radar", "Radar"]]],
  ["Book", [["/books", "About the book"], ["/books/sample-chapter", "Sample chapter"]]],
  ["About", [["/about", "Author"], ["/contact", "Contact"], ["/corrections", "Corrections"]]]
];

const legal: [string, string][] = [["/privacy", "Privacy"], ["/cookies", "Cookies"], ["/disclaimers", "Disclaimer"], ["/terms", "Terms"]];

const linkClass = "inline-flex min-h-9 items-center text-sm text-secondary/80 hover:text-primary";

export default function Footer() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="mx-auto w-full max-w-6xl px-6 py-10">
        <nav aria-label="Footer" className="grid grid-cols-2 gap-6 md:grid-cols-5">
          {columns.map(([title, links]) => (
            <div key={title}>
              <p className="text-sm font-semibold text-heading">{title}</p>
              <ul className="mt-1">
                {links.map(([href, label]) => (
                  <li key={href}>
                    {/\.(pdf|xml)$/.test(href) ? (
                      <a href={`${base}${href}`} className={linkClass}>{label}</a>
                    ) : (
                      <Link href={href} className={linkClass}>{label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="mt-8 flex flex-wrap gap-x-5">
          {legal.map(([href, label]) => (
            <Link key={href} href={href} className={linkClass}>{label}</Link>
          ))}
        </div>
        <p className="mt-3 text-sm text-secondary/70">
          &copy; {new Date().getFullYear()} Sreedhara Reddy Kotha. Educational content, not legal, regulatory or investment advice.
        </p>
      </div>
    </footer>
  );
}
