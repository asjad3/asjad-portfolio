"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

/* ───────── Skills: the slash menu, names and a tag only ───────── */

const SKILLS = [
  { name: "Product photoshoot", tag: "Image" },
  { name: "Make a brand kit", tag: "Design" },
  { name: "Compose a jingle", tag: "Music" },
  { name: "Talking-head video", tag: "Video" },
  { name: "Cut a launch trailer", tag: "Video" },
  { name: "Pitch deck", tag: "Slides" },
  { name: "Market research brief", tag: "Research" },
  { name: "UGC ad", tag: "Video" },
  { name: "Podcast cover", tag: "Image" },
  { name: "Budget tracker", tag: "Sheets" },
];

export function SlashMenu() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const list = useId();
  const term = q.replace(/^\//, "").trim().toLowerCase();
  const hits = SKILLS.filter((s) => !term || s.name.toLowerCase().includes(term) || s.tag.toLowerCase().startsWith(term));
  const at = Math.min(active, Math.max(hits.length - 1, 0));

  return (
    <div className="demo slash">
      <input
        aria-label="Search skills"
        role="combobox"
        aria-expanded="true"
        aria-controls={list}
        aria-activedescendant={hits[at] ? `${list}-${at}` : undefined}
        placeholder="/ type to search, try “video”"
        value={q}
        spellCheck={false}
        onChange={(e) => {
          setQ(e.target.value);
          setActive(0);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((a) => Math.min(a + 1, hits.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((a) => Math.max(a - 1, 0));
          }
        }}
      />
      <ul id={list} role="listbox" aria-label="Skills">
        {hits.map((s, i) => (
          <li
            key={s.name}
            id={`${list}-${i}`}
            role="option"
            aria-selected={i === at}
            onMouseMove={() => setActive(i)}
          >
            <span>{s.name}</span>
            <span className="slash-tag">{s.tag}</span>
          </li>
        ))}
        {hits.length === 0 ? <li className="slash-none">No skill matches. Enter sends it as a normal message.</li> : null}
      </ul>
    </div>
  );
}

/* ───────── Academy: lessons unlock in order, the first one is free ───────── */

const LESSONS = ["Lighting a product on a plain set", "Matching a brand’s colour", "Shooting a lookbook", "Motion from a still", "Putting a campaign together"];

export function CourseDemo() {
  const [done, setDone] = useState(0);
  const [paid, setPaid] = useState(false);
  const finished = done === LESSONS.length;
  // Without a plan only the first lesson is open, however far you've got.
  const blocked = !paid && done >= 1;

  return (
    <div className="demo course">
      <ol>
        {LESSONS.map((l, i) => {
          const state = i < done ? "done" : i === done && !(blocked && i > 0) ? "next" : "locked";
          return (
            <li key={l} data-state={state}>
              <span className="course-dot" aria-hidden="true" />
              <span className="course-name">{l}</span>
              <span className="course-state">
                {i === 0 && state !== "done" ? "Free preview" : state === "done" ? "Done" : state === "next" ? "Up next" : "Locked"}
              </span>
            </li>
          );
        })}
      </ol>
      <div className="course-bar">
        <span className="course-progress" aria-live="polite">
          {done} of {LESSONS.length} done
        </span>
        <span className="course-actions">
          {blocked && !finished ? (
            <button type="button" onClick={() => setPaid(true)}>
              Unlock the course
            </button>
          ) : (
            <button type="button" disabled={finished} onClick={() => setDone((d) => d + 1)}>
              Finish lesson
            </button>
          )}
          <button
            type="button"
            className="quiet"
            onClick={() => {
              setDone(0);
              setPaid(false);
            }}
          >
            Reset
          </button>
        </span>
      </div>
    </div>
  );
}

/* ───────── AI Sheets: a small workbook with real formulas ───────── */

const PROMPT = "A yearly budget for a three-person team";
const BUDGET: [string, number, number][] = [
  ["Rent", 1200, 12],
  ["Software", 180, 12],
  ["Food", 900, 12],
  ["Travel", 300, 4],
  ["Equipment", 1500, 1],
];
const COLS = ["A", "B", "C", "D", "E"];
const fmt = (n: number) => n.toLocaleString("en-US");

/** A number that briefly highlights when it changes, so an edit shows what it touched. */
function Out({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const last = useRef(value);
  useEffect(() => {
    if (last.current === value) return;
    last.current = value;
    if (document.documentElement.classList.contains("motion"))
      ref.current?.animate([{ backgroundColor: "var(--rule)" }, { backgroundColor: "transparent" }], { duration: 700, easing: "ease-out" });
  }, [value]);
  return (
    <span className="v" ref={ref}>
      {fmt(value)}
    </span>
  );
}

export function SheetDemo() {
  const [rows, setRows] = useState(BUDGET);
  const [typed, setTyped] = useState(PROMPT.length);
  const [built, setBuilt] = useState(false);
  const [busy, setBusy] = useState(false);
  const [cell, setCell] = useState({ ref: "D7", f: "=SUM(D2:D6)" });
  const root = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const totals = rows.map(([, m, n]) => m * n);
  const sum = totals.reduce((a, b) => a + b, 0);

  const build = useCallback(() => {
    timers.current.forEach(clearTimeout);
    if (!document.documentElement.classList.contains("motion")) return;
    setBusy(true);
    setBuilt(false);
    setTyped(0);
    const step = 24;
    for (let i = 1; i <= PROMPT.length; i++) timers.current.push(setTimeout(() => setTyped(i), i * step));
    timers.current.push(setTimeout(() => setBuilt(true), PROMPT.length * step + 220));
    // the cells' own transition delays do the stagger; this only re-enables the button when they're done
    timers.current.push(setTimeout(() => setBusy(false), PROMPT.length * step + 220 + 30 * 38 + 300));
  }, []);

  // plays once, the first time it scrolls into view
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // without motion (or before JS) the sheet is simply there, filled in
    if (!document.documentElement.classList.contains("motion")) return setBuilt(true);
    setTyped(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        build();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    const t = timers.current;
    return () => {
      io.disconnect();
      t.forEach(clearTimeout);
    };
  }, [build]);

  let n = 0; // reveal order, left to right and top to bottom, the way the agent writes a sheet
  const d = () => ({ ["--d" as string]: `${n++ * 38}ms` });
  const pick = (ref: string, f: string) => () => setCell({ ref, f });
  const sel = (ref: string, base = "") => (cell.ref === ref ? `${base} sel` : base) || undefined;

  return (
    <div className="demo sheetd" ref={root}>
      <div className="sheetd-ask">
        <p className={typed < PROMPT.length || busy ? "typing" : undefined}>{PROMPT.slice(0, typed)}</p>
        <button type="button" onClick={build} disabled={busy}>
          Build
        </button>
      </div>
      <div className="sheetd-fx" aria-live="polite">
        <span>{cell.ref}</span>
        <span>{cell.f}</span>
      </div>
      <div className="sheetd-scroll">
        <table className={built ? "sheetd-grid built" : "sheetd-grid"}>
          <thead>
            <tr>
              <th aria-hidden="true" />
              {COLS.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1</th>
              {["Item", "Monthly", "Months", "Total", "Share"].map((h, i) => (
                <td key={h} className={sel(`${COLS[i]}1`, i > 0 && i < 4 ? "hd num" : "hd")} style={d()} onClick={pick(`${COLS[i]}1`, h)}>
                  <span className="v">{h}</span>
                </td>
              ))}
            </tr>
            {rows.map(([name, m, months], r) => {
              const row = r + 2;
              return (
                <tr key={name}>
                  <th scope="row">{row}</th>
                  <td className={sel(`A${row}`)} style={d()} onClick={pick(`A${row}`, name)}>
                    <span className="v">{name}</span>
                  </td>
                  {[m, months].map((val, c) => (
                    <td key={c} className={sel(`${COLS[c + 1]}${row}`, "num")} style={d()}>
                      <input
                        className="v"
                        inputMode="numeric"
                        aria-label={`${name}, ${c ? "months" : "monthly"}`}
                        value={val}
                        onFocus={(e) => setCell({ ref: `${COLS[c + 1]}${row}`, f: e.currentTarget.value })}
                        onChange={(e) => {
                          const v = Math.min(Number(e.target.value.replace(/\D/g, "")) || 0, 9_999_999);
                          setRows((rs) => rs.map((x, k) => (k === r ? (c ? [x[0], x[1], v] : [x[0], v, x[2]]) : x)));
                          setCell({ ref: `${COLS[c + 1]}${row}`, f: String(v) });
                        }}
                      />
                    </td>
                  ))}
                  <td className={sel(`D${row}`, "num")} style={d()} onClick={pick(`D${row}`, `=B${row}*C${row}`)}>
                    <Out value={totals[r]} />
                  </td>
                  <td className={sel(`E${row}`)} style={d()} onClick={pick(`E${row}`, `=D${row}/D7`)}>
                    <span className="v sheetd-share">
                      <i style={{ ["--w" as string]: `${sum ? (totals[r] / sum) * 100 : 0}%` }} />
                    </span>
                  </td>
                </tr>
              );
            })}
            <tr className="sheetd-total">
              <th scope="row">7</th>
              <td className={sel("A7")} style={d()} onClick={pick("A7", "Total")}>
                <span className="v">Total</span>
              </td>
              <td />
              <td />
              <td className={sel("D7", "num")} style={d()} onClick={pick("D7", "=SUM(D2:D6)")}>
                <Out value={sum} />
              </td>
              <td />
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
