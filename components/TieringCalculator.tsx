"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, RotateCcw } from "lucide-react";
import { assetPath } from "@/utils/site";
import { FACTORS, MATRIX, TIER_NOTES, score, type FactorGroup } from "@/utils/tiering";

const GROUPS: { id: FactorGroup; title: string; blurb: string }[] = [
  { id: "impact", title: "Impact factors", blurb: "The highest score among these four sets the impact rating." },
  { id: "complexity", title: "Complexity and exposure factors", blurb: "The rounded average of these five sets the complexity rating." }
];

export default function TieringCalculator() {
  const [values, setValues] = useState<Record<string, number>>({});
  const result = score(values);

  return (
    <div>
      <a href="#tier-result" className="btn-outline mb-6 min-h-11 text-sm font-semibold lg:hidden">
        Jump to the suggested tier
      </a>
      <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-8">
          {GROUPS.map((g) => (
            <div key={g.id}>
              <h2 className="text-xl font-semibold text-heading">{g.title}</h2>
              <p className="mt-1 text-sm text-secondary/75">{g.blurb}</p>
              <div className="mt-4 space-y-4">
                {FACTORS.filter((f) => f.group === g.id).map((f) => (
                  <fieldset key={f.id} className="card-solid p-5">
                    <legend className="px-1 text-base font-semibold text-heading">{f.label}</legend>
                    <div className="mt-2 grid gap-2 md:grid-cols-3">
                      {[
                        { v: 1, label: "1 Low", text: f.low },
                        { v: 2, label: "2 Medium", text: f.mid },
                        { v: 3, label: "3 High", text: f.high }
                      ].map((o) => {
                        const id = `${f.id}-${o.v}`;
                        const checked = values[f.id] === o.v;
                        return (
                          <label
                            key={o.v}
                            htmlFor={id}
                            className={`block cursor-pointer rounded-xl border p-3 text-sm transition ${
                              checked ? "border-primary bg-primary/10" : "border-secondary/25 hover:border-primary/40"
                            }`}
                          >
                            <input
                              id={id}
                              type="radio"
                              name={f.id}
                              className="mr-2 align-middle"
                              checked={checked}
                              onChange={() => setValues((prev) => ({ ...prev, [f.id]: o.v }))}
                            />
                            <span className="font-semibold text-heading">{o.label}</span>
                            <span className="mt-1 block leading-relaxed text-secondary/80">{o.text}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                ))}
              </div>
            </div>
          ))}
        </div>

        <aside id="tier-result" tabIndex={-1} className="scroll-mt-28 lg:sticky lg:top-28 lg:self-start" aria-live="polite">
          <div className="card-solid p-5">
            <h2 className="text-lg font-semibold text-heading">Suggested tier</h2>
            {result ? (
              <>
                <p className="mt-3 text-4xl font-bold text-primary">{result.tier}</p>
                <p className="mt-3 text-sm leading-relaxed text-secondary/80">
                  Impact {result.impactScore} of 3. Complexity {result.complexityScore} of 3.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-secondary/80">{TIER_NOTES[result.tier]}</p>
              </>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-secondary/80">
                Score all nine factors to see a suggested tier. {Object.keys(values).length} of {FACTORS.length} scored.
              </p>
            )}
            <button
              type="button"
              onClick={() => setValues({})}
              className="btn-outline mt-5 min-h-11 text-sm font-semibold"
            >
              <RotateCcw size={14} aria-hidden="true" />
              Clear scores
            </button>
          </div>

          <div className="card-solid mt-4 p-5">
            <h2 className="text-base font-semibold text-heading">Tier matrix in use</h2>
            <table className="mt-3 w-full text-left text-xs text-secondary/80">
              <caption className="sr-only">Impact score by complexity score</caption>
              <thead>
                <tr>
                  <th scope="col" className="py-1 pr-2 font-semibold text-heading">Impact \ Complexity</th>
                  {[1, 2, 3].map((c) => (
                    <th key={c} scope="col" className="py-1 pr-2 font-semibold text-heading">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MATRIX.map((row, i) => (
                  <tr key={i}>
                    <th scope="row" className="py-1 pr-2 font-semibold text-heading">{i + 1}</th>
                    {row.map((t, j) => {
                      const active = result && result.impactScore === i + 1 && result.complexityScore === j + 1;
                      return (
                        <td key={j} className={`py-1 pr-2 ${active ? "font-bold text-primary" : ""}`}>{t}</td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <a
            href={assetPath("/downloads/awb-use-case-risk-tiering-worksheet.xlsx")}
            download
            className="btn-primary mt-4 min-h-11 text-sm"
          >
            <Download size={15} aria-hidden="true" />
            Get the Excel worksheet
          </a>
          <p className="mt-3 text-xs leading-relaxed text-secondary/70">
            The worksheet also records the owner, a rationale, any override and who challenged the score. See the{" "}
            <Link href="/toolkit" className="text-primary underline underline-offset-2">toolkit</Link>.
          </p>
        </aside>
      </div>
    </div>
  );
}
