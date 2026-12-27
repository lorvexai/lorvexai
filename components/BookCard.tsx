import Link from "next/link";

type BookCardProps = {
  /** The book title, or a heading that leads to it when the cover already shows the title. */
  title: string;
  cover: { src: string; alt: string };
  audience: string;
  inside: string;
  formats: string;
  action: { href: string; label: string };
  /** Optional quieter link beside the main button. */
  secondary?: { href: string; label: string };
};

/** A book at a glance, with one main button. `cover.src` is a path under /public. */
export default function BookCard({ title, cover, audience, inside, formats, action, secondary }: BookCardProps) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const facts = [
    ["Who it is for", audience],
    ["What is inside", inside],
    ["Formats", formats]
  ];
  return (
    <article className="grid grid-cols-[90px_1fr] items-start gap-x-5 gap-y-4 md:grid-cols-[180px_1fr] md:gap-x-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${base}${cover.src}`} alt={cover.alt} width={240} height={360} className="w-full md:row-span-2" />
      <div className="self-center md:self-start">
        <p className="chip">The book</p>
        <h2 className="mt-1 text-xl md:text-3xl">{title}</h2>
      </div>
      <div className="col-span-2 md:col-span-1">
        <dl className="grid gap-3 text-base">
          {facts.map(([label, text]) => (
            <div key={label} className="md:grid md:grid-cols-[130px_1fr] md:gap-4">
              <dt className="font-semibold text-heading">{label}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href={action.href} className="btn-primary min-h-11 text-sm">{action.label}</Link>
          {secondary && (
            <Link href={secondary.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
