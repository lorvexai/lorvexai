"use client";

import { useRef, useState } from "react";

/** Short LinkedIn text with a Copy button. If the clipboard is blocked, the text is selected instead. */
export default function CopyTeaser({ text }: { text: string }) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [status, setStatus] = useState("");

  function selectText() {
    const selection = window.getSelection();
    if (!textRef.current || !selection) return;
    const range = document.createRange();
    range.selectNodeContents(textRef.current);
    selection.removeAllRanges();
    selection.addRange(range);
    setStatus("Selected. Press copy.");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      selectText();
    }
  }

  return (
    <div className="card-glow mt-5 p-6">
      <p ref={textRef} className="whitespace-pre-line leading-relaxed text-secondary/85">
        {text}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" onClick={copy} className="btn-primary min-h-11 text-sm">
          Copy
        </button>
        <span role="status" className="text-sm text-secondary/75">
          {status}
        </span>
      </div>
    </div>
  );
}
