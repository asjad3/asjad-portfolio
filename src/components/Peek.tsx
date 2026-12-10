"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Hovering a case study on the index shows its card beside the cursor. The card trails the pointer a little
 * (a lerp, not a spring library) so it reads as attached rather than glued. Mouse only: touch gets the plain list.
 * Each card is the case study's pencil sketch. The sketches load on the first hover, not with the page.
 */
export function Peek({ slugs }: { slugs: string[] }) {
  const box = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = box.current!;
    const smooth = document.documentElement.classList.contains("motion");
    const W = 240;
    const H = (W * 630) / 1200;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, on = false;

    const place = () => {
      el.style.translate = `${x}px ${y}px`;
    };
    const loop = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      place();
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const target = (e: PointerEvent) => {
      tx = Math.min(e.clientX + 20, innerWidth - W - 12);
      ty = e.clientY + 20 + H > innerHeight - 12 ? e.clientY - H - 16 : e.clientY + 20;
    };
    const hide = () => {
      if (!on) return;
      on = false;
      setActive(null);
    };

    const over = (e: PointerEvent) => {
      const a = (e.target as Element).closest?.<HTMLElement>("a[data-peek]");
      if (!a) return;
      setArmed(true);
      target(e);
      if (!on) {
        x = tx;
        y = ty;
        place();
        on = true;
      }
      setActive(a.dataset.peek!);
    };
    const out = (e: PointerEvent) => {
      const from = (e.target as Element).closest?.("a[data-peek]");
      const to = (e.relatedTarget as Element | null)?.closest?.("a[data-peek]");
      if (from && from !== to) hide();
    };
    const move = (e: PointerEvent) => {
      if (!on) return;
      target(e);
      if (!smooth) {
        x = tx;
        y = ty;
        place();
      } else if (!raf) raf = requestAnimationFrame(loop);
    };

    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerdown", hide);
    addEventListener("scroll", hide, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", hide);
      removeEventListener("scroll", hide);
    };
  }, []);

  return (
    <div ref={box} className={active ? "peek on" : "peek"} aria-hidden="true">
      {armed
        ? slugs.map((s) => (
            <span key={s} className={s === active ? "sketch on" : "sketch"} style={{ ["--src" as string]: `url(/sketch/${s}.webp)` }} />
          ))
        : null}
    </div>
  );
}
