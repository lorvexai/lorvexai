import { MotifIcon, type MotifName } from "@/components/Motif";

// An illustrative, static example. It works without JavaScript: two radio buttons and CSS.
type Step = { icon: MotifName; title: string; body: React.ReactNode; tone?: "ok" | "warn" };

const FOUND: Step[] = [
  { icon: "page", title: "Regulatory question", body: "Can a material model change go live before independent validation?" },
  { icon: "page", title: "Applicable rule", body: "AWB Model Risk Policy §4.2, version 3, in force" },
  { icon: "passage", title: "Evidence verified", body: <>Quoted from the policy: <mark>“Material changes must be independently validated before use.”</mark></>, tone: "ok" },
  { icon: "check", title: "Cited answer", body: "No. It must be validated first. [§4.2, v3]", tone: "ok" }
];

const MISSING: Step[] = [
  { icon: "page", title: "Regulatory question", body: "Does the policy cover a supplier’s unannounced model update?" },
  { icon: "page", title: "Applicable rule", body: "AWB Model Risk Policy §4.2, version 3, in force" },
  { icon: "passage", title: "Evidence missing", body: "No passage found that covers supplier updates.", tone: "warn" },
  { icon: "branch", title: "Refused and sent to human review", body: "No answer is given. A named reviewer decides.", tone: "warn" }
];

function Steps({ steps, record, className }: { steps: Step[]; record: string; className: string }) {
  return (
    <div className={`ev-panel ${className}`}>
      <ol>
        {steps.map((s) => (
          <li key={s.title} className="ev-step" data-tone={s.tone}>
            <span className="ev-node"><MotifIcon name={s.icon} /></span>
            <span className="min-w-0">
              <strong className="block text-[15px] leading-snug text-heading">{s.title}</strong>
              <span className="block text-sm leading-snug">{s.body}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-3 border-t border-[var(--line)] pt-2 text-sm">
        <strong className="text-heading">Audit record:</strong> {record}
      </p>
    </div>
  );
}

export default function EvidenceFlow() {
  return (
    <figure aria-labelledby="ev-caption" className="rounded border border-[var(--line)] bg-surface p-4">
      <figcaption id="ev-caption" className="mb-3 text-sm">
        <strong className="text-heading">How governed AI answers.</strong> Illustrative example with a fictional bank. No AI is running.
      </figcaption>
      <div className="ev">
        <input type="radio" name="ev" id="ev-found" className="ev-input ev-input-found" defaultChecked />
        <label htmlFor="ev-found" className="ev-tab">Evidence found</label>
        <input type="radio" name="ev" id="ev-missing" className="ev-input ev-input-missing" />
        <label htmlFor="ev-missing" className="ev-tab">Insufficient evidence</label>
        <Steps className="ev-found" steps={FOUND} record="question, source version, passage, reviewer." />
        <Steps className="ev-missing" steps={MISSING} record="question, search result, refusal reason, reviewer." />
      </div>
    </figure>
  );
}
