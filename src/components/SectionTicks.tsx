"use client";

import { useEffect, useRef, useState } from "react";

type Mark = { el: HTMLElement; title: string };

/**
 * A short line per section at the window's left edge, on wide screens only. The section being read gets the long,
 * dark line, and its label in the page goes from grey to black. Hover a line for the name; click it to go there.
 */
export function SectionTicks() {
  const [marks, setMarks] = useState<Mark[]>([]);
  const [at, setAt] = useState(0);
  const pinned = useRef<number | null>(null);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".cs .cs-sec"));
    if (els.length < 3) return;
    setMarks(els.map((el) => ({ el, title: el.querySelector("h2")?.textContent ?? "" })));

    let raf = 0;
    const update = () => {
      raf = 0;
      let i = 0;
      if (pinned.current != null) i = pinned.current;
      else {
        // A section counts as read once its top passes a line 30% down the window. The last few sections can be
        // too short to ever reach that line, so over the final stretch of scrolling the line slides down to meet
        // them: each still gets its turn, and the very bottom of the page belongs to the last one.
        const vh = innerHeight;
        const max = document.documentElement.scrollHeight - vh;
        const tops = els.map((el) => el.getBoundingClientRect().top + scrollY);
        let line = vh * 0.3;
        const need = tops[tops.length - 1] - max + 2;
        if (need > line) {
          const span = vh * 0.6;
          const t = Math.min(Math.max((scrollY - (max - span)) / span, 0), 1);
          line += t * (need - line);
        }
        tops.forEach((top, n) => {
          if (top - scrollY <= line) i = n;
        });
      }
      els.forEach((el, n) => el.classList.toggle("on", n === i));
      setAt(i);
    };
    // after a click, the clicked section stays current until the reader scrolls on their own
    const unpin = () => {
      if (pinned.current == null) return;
      pinned.current = null;
      queue();
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    addEventListener("wheel", unpin, { passive: true });
    addEventListener("touchstart", unpin, { passive: true });
    addEventListener("keydown", unpin);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("wheel", unpin);
      removeEventListener("touchstart", unpin);
      removeEventListener("keydown", unpin);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      els.forEach((el) => el.classList.remove("on"));
    };
  }, []);

  if (!marks.length) return null;
  return (
    <nav className="ticks" aria-label="Sections">
      {marks.map((m, n) => (
        <button
          key={m.title}
          type="button"
          className="tick"
          aria-current={n === at ? "location" : undefined}
          onClick={() => {
            pinned.current = n;
            setAt(n);
            marks.forEach((x, k) => x.el.classList.toggle("on", k === n));
            const smooth = document.documentElement.classList.contains("motion");
            m.el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
            if (m.el.id) history.replaceState(null, "", `#${m.el.id}`);
          }}
        >
          <span className="tick-tip">{m.title}</span>
        </button>
      ))}
    </nav>
  );
}
