"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

/*
 * Everything hidden on the site lives here:
 *   ?        the shortcut sheet
 *   j / k    walk the rows on the index
 *   ← / →    previous and next case study
 *   Esc      back to the index from a case study
 *   sheets   the index as a spreadsheet
 *   and a note in the console.
 */

const SHORTCUTS: [string[], string][] = [
  [["?"], "Show this list"],
  [["J", "K"], "Next and previous row"],
  [["←", "→"], "Previous and next case study"],
  [["Esc"], "Back to the index"],
  [["s", "h", "e", "e", "t", "s"], "Spreadsheet mode"],
];

function typing(t: EventTarget | null) {
  const el = t as HTMLElement | null;
  return !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
}

type Cell = { ref: string; formula: string };

function cellFor(li: HTMLLIElement): Cell {
  const rows = Array.from(document.querySelectorAll<HTMLLIElement>(".ix-group li"));
  const n = rows.indexOf(li) + 1;
  const name = li.querySelector(".ix-name");
  const label = name?.textContent?.replace("↗", "").trim() ?? "";
  if (name?.hasAttribute("data-egg")) return { ref: `B${n}`, formula: "=EASTEREGG()" };
  const href = name?.getAttribute("href");
  return { ref: `B${n}`, formula: href ? `=HYPERLINK("${href}", "${label}")` : label };
}

export function Eggs() {
  const router = useRouter();
  const path = usePathname();
  const first = useRef(path);
  const dialog = useRef<HTMLDialogElement>(null);
  const typed = useRef("");
  const [sheet, setSheet] = useState(false);
  const [cell, setCell] = useState<Cell>({ ref: "A1", formula: "=COUNTA(B:B)" });

  const toggleSheet = useCallback((on?: boolean) => {
    if (!document.querySelector(".ix")) return;
    setSheet((s) => {
      const next = on ?? !s;
      document.documentElement.classList.toggle("sheet", next);
      return next;
    });
  }, []);

  const openKeys = useCallback(() => {
    const d = dialog.current;
    if (d && !d.open) d.showModal();
  }, []);

  // The staggered enter is for the first load only. After a client navigation the view transition does that job.
  useEffect(() => {
    if (path !== first.current) document.documentElement.classList.add("navigated");
    // leaving the index turns spreadsheet mode off
    if (path !== "/") {
      document.documentElement.classList.remove("sheet");
      setSheet(false);
    }
  }, [path]);

  // the note for whoever opens devtools
  useEffect(() => {
    const w = window as unknown as { __egg?: boolean };
    if (w.__egg) return;
    w.__egg = true;
    console.log(
      "%cHi.%c\nYou found the console. The source for this site is at github.com/asjad3/asjad-portfolio.\nPress ? on the page for the shortcuts, or type “sheets”.\nIf you’re hiring, h.asjad.abbas@gmail.com reaches me.",
      "font: 600 15px/1.6 system-ui",
      "font: 13px/1.6 system-ui",
    );
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey || typing(e.target)) return;
      if (dialog.current?.open) return; // the dialog handles its own Esc

      if (e.key.length === 1 && /[a-z]/i.test(e.key)) {
        typed.current = (typed.current + e.key.toLowerCase()).slice(-6);
        if (typed.current === "sheets") {
          typed.current = "";
          toggleSheet();
          return;
        }
      }

      const main = document.querySelector<HTMLElement>("main");
      if (e.key === "?") {
        e.preventDefault();
        openKeys();
      } else if (e.key === "Escape") {
        if (document.documentElement.classList.contains("sheet")) toggleSheet(false);
        else if (main?.classList.contains("cs")) router.push("/");
      } else if ((e.key === "j" || e.key === "k") && main?.classList.contains("ix")) {
        const links = Array.from(main.querySelectorAll<HTMLElement>(".ix-name[href], .ix-name[data-egg]"));
        if (!links.length) return;
        const i = links.indexOf(document.activeElement as HTMLElement);
        const next = e.key === "j" ? Math.min(i + 1, links.length - 1) : i < 0 ? 0 : Math.max(i - 1, 0);
        links[next].focus({ preventScroll: true });
        links[next].scrollIntoView({ block: "nearest", behavior: "smooth" });
      } else if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && main?.classList.contains("cs")) {
        const to = main.dataset[e.key === "ArrowLeft" ? "prev" : "next"];
        if (to) router.push(to);
      }
    }

    function onClick(e: MouseEvent) {
      const egg = (e.target as HTMLElement).closest<HTMLElement>("[data-egg]");
      if (!egg) return;
      if (egg.dataset.egg === "sheet") toggleSheet();
      if (egg.dataset.egg === "keys") openKeys();
    }

    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [router, toggleSheet, openKeys]);

  // In spreadsheet mode the formula bar follows the pointer and the keyboard.
  useEffect(() => {
    if (!sheet) return;
    function track(e: Event) {
      const li = (e.target as HTMLElement).closest?.(".ix-group li") as HTMLLIElement | null;
      if (!li) return;
      document.querySelectorAll(".ix-group li.on").forEach((x) => x.classList.remove("on"));
      li.classList.add("on");
      setCell(cellFor(li));
    }
    document.addEventListener("pointerover", track);
    document.addEventListener("focusin", track);
    return () => {
      document.removeEventListener("pointerover", track);
      document.removeEventListener("focusin", track);
      document.querySelectorAll(".ix-group li.on").forEach((x) => x.classList.remove("on"));
    };
  }, [sheet]);

  return (
    <>
      {sheet ? (
        <div className="fx" role="status" aria-label="Spreadsheet mode is on. Press Escape to leave.">
          <span className="fx-ref">{cell.ref}</span>
          <span className="fx-fn" aria-hidden="true">
            fx
          </span>
          <span className="fx-val">{cell.formula}</span>
          <button type="button" className="fx-x" onClick={() => toggleSheet(false)}>
            Esc
          </button>
        </div>
      ) : null}

      <dialog
        ref={dialog}
        className="keys"
        aria-labelledby="keys-h"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <h2 id="keys-h">Shortcuts</h2>
        <dl>
          {SHORTCUTS.map(([keys, what]) => (
            <div key={what}>
              <dt>{what}</dt>
              <dd>
                {keys.map((k, i) => (
                  <kbd key={i}>{k}</kbd>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </dialog>
    </>
  );
}
