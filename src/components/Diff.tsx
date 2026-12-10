"use client";

import { useState, type ReactNode } from "react";

type Line = { kind: "same"; text: string } | { kind: "change"; before: string; after: string } | { kind: "del" | "add"; text: string };

/** A line diff (longest common subsequence). A removed line directly followed by an added one becomes a change. */
function diff(a: string[], b: string[]): Line[] {
  const n = a.length, m = b.length;
  const L = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const raw: Line[] = [];
  let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) raw.push({ kind: "same", text: a[i++] }), j++;
    else if (j < m && (i === n || L[i][j + 1] >= L[i + 1][j])) raw.push({ kind: "add", text: b[j++] });
    else raw.push({ kind: "del", text: a[i++] });
  }
  const out: Line[] = [];
  for (let k = 0; k < raw.length; k++) {
    const l = raw[k], next = raw[k + 1];
    if (l.kind === "del" && next?.kind === "add") {
      out.push({ kind: "change", before: l.text, after: next.text });
      k++;
    } else out.push(l);
  }
  return out;
}

/**
 * One code block with a Before/After switch. A changed line crossfades in place; a removed or added line folds
 * away. With `preview`, the rendered result sits beside the code and switches with it.
 */
export function BeforeAfter({ before, after, preview }: { before: string; after: string; preview?: { before: ReactNode; after: ReactNode } }) {
  const [isAfter, setAfter] = useState(false);
  const lines = diff(before.trim().split("\n"), after.trim().split("\n"));
  const state = isAfter ? "after" : "before";

  return (
    <div className={`sw sw-${state}`}>
      <div className="seg" role="group" aria-label="Show the code">
        <span className="seg-thumb" aria-hidden="true" />
        <button type="button" aria-pressed={!isAfter} onClick={() => setAfter(false)}>
          Before
        </button>
        <button type="button" aria-pressed={isAfter} onClick={() => setAfter(true)}>
          After
        </button>
      </div>
      <div className={preview ? "sw-body sw-two" : "sw-body"}>
        <pre className="code" tabIndex={0} aria-live="polite">
          <code>
            {lines.map((l, i) =>
              l.kind === "same" ? (
                <span className="ln" key={i}>
                  {l.text || " "}
                </span>
              ) : l.kind === "change" ? (
                <span className="ln ln-ch" key={i}>
                  <span className="swap">
                    <span className="swap-b" aria-hidden={isAfter}>{l.before}</span>
                    <span className="swap-a" aria-hidden={!isAfter}>{l.after}</span>
                  </span>
                </span>
              ) : (
                <span className={`ln-fold ln-${l.kind}`} key={i} aria-hidden={(l.kind === "add") !== isAfter}>
                  <span className="ln">{l.text || " "}</span>
                </span>
              ),
            )}
          </code>
        </pre>
        {preview ? (
          <div className="sw-preview">
            <span className="ba-h">Rendered</span>
            <div className="swap">
              <div className="swap-b" aria-hidden={isAfter}>{preview.before}</div>
              <div className="swap-a" aria-hidden={!isAfter}>{preview.after}</div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
