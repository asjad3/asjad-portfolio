"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const EASE = "cubic-bezier(0.3, 0.7, 0.2, 1)";

/**
 * A screenshot that grows from where it sits to fill the window. Clicking, scrolling or Esc puts it back.
 * The enlarged copy lives in a portal so nothing on the page can paint over it; the original hides meanwhile.
 * If the window isn't meaningfully bigger than the shot (phones), it does nothing.
 */
export function ZoomShot({ src, alt }: { src: StaticImageData; alt: string }) {
  const trigger = useRef<HTMLButtonElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [from, setFrom] = useState<DOMRect | null>(null);
  const [shown, setShown] = useState("");
  const closing = useRef(false);

  const fit = (r: DOMRect) => {
    const pad = 24;
    const ratio = r.width / r.height;
    let w = Math.min(innerWidth - pad * 2, src.width);
    let h = w / ratio;
    if (h > innerHeight - pad * 2) {
      h = innerHeight - pad * 2;
      w = h * ratio;
    }
    return { w, h, x: (innerWidth - w) / 2, y: (innerHeight - h) / 2 };
  };

  const open = () => {
    const box = trigger.current?.querySelector("img");
    if (!box) return;
    const r = box.getBoundingClientRect();
    if (fit(r).w / r.width < 1.1) return;
    closing.current = false;
    setShown(box.currentSrc || src.src);
    setFrom(r);
  };

  const close = useCallback(() => {
    const el = img.current;
    const sheet = layer.current;
    const box = trigger.current?.querySelector("img");
    if (!el || !sheet || !box || closing.current) return;
    closing.current = true;
    const motion = document.documentElement.classList.contains("motion");
    const r = box.getBoundingClientRect();
    const now = el.getBoundingClientRect();
    const t = `translate(${r.left - now.left}px, ${r.top - now.top}px) scale(${r.width / now.width})`;
    sheet.classList.remove("on");
    el.animate([{ transform: "none" }, { transform: t }], { duration: motion ? 300 : 0, easing: EASE, fill: "forwards" }).onfinish = () => {
      setFrom(null);
      trigger.current?.focus({ preventScroll: true });
    };
  }, []);

  // FLIP: the copy starts on top of the original and animates to its full-size box
  useLayoutEffect(() => {
    const el = img.current;
    if (!from || !el) return;
    const to = fit(from);
    Object.assign(el.style, { left: `${to.x}px`, top: `${to.y}px`, width: `${to.w}px`, height: `${to.h}px` });
    const motion = document.documentElement.classList.contains("motion");
    el.animate(
      [{ transform: `translate(${from.left - to.x}px, ${from.top - to.y}px) scale(${from.width / to.w})` }, { transform: "none" }],
      { duration: motion ? 380 : 0, easing: EASE },
    );
    requestAnimationFrame(() => layer.current?.classList.add("on"));
    layer.current?.focus({ preventScroll: true });
    // swap in the original file once it's loaded, for a sharp image at full size
    const full = new window.Image();
    full.onload = () => {
      if (img.current) img.current.src = src.src;
    };
    full.src = src.src;
  }, [from]);

  useEffect(() => {
    if (!from) return;
    const y = scrollY;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // the index shortcut (Esc goes home) must not also fire
      e.stopPropagation();
      e.preventDefault();
      close();
    };
    const onScroll = () => Math.abs(scrollY - y) > 24 && close();
    addEventListener("keydown", onKey, true);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", close);
    return () => {
      removeEventListener("keydown", onKey, true);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", close);
    };
  }, [from, close]);

  return (
    <>
      <button ref={trigger} type="button" className="shot" onClick={open} style={from ? { visibility: "hidden" } : undefined}>
        <Image src={src} alt={alt} sizes="(max-width: 860px) 100vw, 800px" placeholder="blur" />
      </button>
      {from
        ? createPortal(
            <div ref={layer} className="zoom" role="dialog" aria-modal="true" aria-label={alt} tabIndex={-1} onClick={close}>
              <img ref={img} src={shown} alt={alt} className="zoom-img" />
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
