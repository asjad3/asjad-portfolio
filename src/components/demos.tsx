"use client";

import { useId, useState } from "react";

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
