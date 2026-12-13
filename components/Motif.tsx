// The LorvexAI identity system: four elements, reused everywhere.
// Source page, highlighted passage, check point, escalation branch.
const PATHS = {
  page: <path d="M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6" />,
  passage: <><path d="M4 7h16 M4 17h10" /><rect x="3" y="10" width="18" height="4" fill="currentColor" stroke="none" opacity=".35" /></>,
  check: <path d="M12 3l9 9-9 9-9-9z M8.5 12l2.5 2.5 4.5-5" />,
  branch: <path d="M3 12h7l5-6h6 M10 12l5 6h6 M18 3l3 3-3 3" />
};

export type MotifName = keyof typeof PATHS;

export function MotifIcon({ name, className = "h-5 w-5" }: { name: MotifName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={`shrink-0 ${className}`}>
      {PATHS[name]}
    </svg>
  );
}

export function MotifRule() {
  return (
    <div aria-hidden="true" className="flex max-w-xs items-center gap-3 text-primary">
      {(Object.keys(PATHS) as MotifName[]).map((name, i) => (
        <span key={name} className="contents">
          {i > 0 && <span className="h-px flex-1 bg-[var(--line)]" />}
          <MotifIcon name={name} />
        </span>
      ))}
    </div>
  );
}
