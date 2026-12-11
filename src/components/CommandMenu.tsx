"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { cases } from "@/content/cases";
import { site } from "@/lib/site";
import { track } from "@/lib/track";

/** ⌘K (Ctrl K elsewhere): every page and the few things people come here to do, in one list. */

type Item = { group: string; label: string; hint?: string; run: "copy" | string };

const ITEMS: Item[] = [
  ...cases.map((c) => ({ group: "Case studies", label: c.name, run: `/work/${c.slug}` })),
  { group: "Pages", label: "Home", run: "/" },
  { group: "Pages", label: "About", run: "/about" },
  { group: "Pages", label: "Resume", hint: "PDF", run: site.resume },
  { group: "Contact", label: "Copy email address", run: "copy" },
  { group: "Contact", label: "GitHub", hint: "↗", run: site.github },
  { group: "Contact", label: "LinkedIn", hint: "↗", run: site.linkedin },
];

function matches(item: Item, q: string) {
  if (!q) return true;
  const label = item.label.toLowerCase();
  return label.includes(q) || item.group.toLowerCase().startsWith(q);
}

export function CommandMenu() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [copied, setCopied] = useState(false);
  const id = useId();

  const term = q.trim().toLowerCase();
  const shown = ITEMS.filter((i) => matches(i, term));
  const at = Math.min(sel, Math.max(shown.length - 1, 0));

  const open = () => {
    const d = dialog.current;
    if (!d || d.open) return;
    setQ("");
    setSel(0);
    setCopied(false);
    if (list.current) list.current.style.transition = "none";
    d.showModal();
    measure();
    list.current?.offsetHeight;
    if (list.current) list.current.style.transition = "";
    input.current?.focus();
    track("search_opened");
  };
  const close = () => dialog.current?.open && dialog.current.close();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) close();
        else open();
      }
    }
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  // the list's height follows its contents, so filtering doesn't jump (measured once the dialog is open)
  const measure = () => {
    if (list.current && inner.current && dialog.current?.open) list.current.style.height = `${inner.current.offsetHeight}px`;
  };
  useLayoutEffect(measure);

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [at]);

  function run(item: Item | undefined) {
    if (!item) return;
    track("search_used", { item: item.label, query: q.trim() });
    if (item.run === "copy") {
      navigator.clipboard?.writeText(site.email).then(
        () => {
          setCopied(true);
          track("email_copied", { from: "search" });
          setTimeout(close, 700);
        },
        () => (location.href = `mailto:${site.email}`),
      );
      return;
    }
    close();
    // the resume is a PDF behind a rewrite, so it gets a full load like the external links
    if (item.run.startsWith("/") && item.run !== site.resume) router.push(item.run);
    else location.href = item.run;
  }

  let group = "";
  return (
    <dialog
      ref={dialog}
      className="cmdk"
      aria-label="Search the site"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <input
        ref={input}
        value={q}
        placeholder="Search"
        role="combobox"
        aria-expanded="true"
        aria-controls={`${id}-list`}
        aria-activedescendant={shown.length ? `${id}-${at}` : undefined}
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => {
          setQ(e.target.value);
          setSel(0);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || (e.ctrlKey && e.key === "n")) {
            e.preventDefault();
            setSel((at + 1) % Math.max(shown.length, 1));
          } else if (e.key === "ArrowUp" || (e.ctrlKey && e.key === "p")) {
            e.preventDefault();
            setSel((at - 1 + shown.length) % Math.max(shown.length, 1));
          } else if (e.key === "Enter") {
            e.preventDefault();
            run(shown[at]);
          }
        }}
      />
      <div ref={list} className="cmdk-list">
        <div ref={inner} id={`${id}-list`} role="listbox" aria-label="Results" className="cmdk-inner">
          {shown.length ? (
            shown.map((item, n) => {
              const head = item.group !== group ? (group = item.group) : null;
              return (
                <div key={item.label} role="presentation">
                  {head ? (
                    <p className="cmdk-group" aria-hidden="true">
                      {head}
                    </p>
                  ) : null}
                  <div
                    id={`${id}-${n}`}
                    role="option"
                    aria-selected={n === at}
                    className="cmdk-item"
                    onPointerMove={() => n !== at && setSel(n)}
                    onClick={() => run(item)}
                  >
                    <span>{item.run === "copy" && copied ? "Copied" : item.label}</span>
                    {item.hint ? <span className="cmdk-hint">{item.hint}</span> : null}
                  </div>
                </div>
              );
            })
          ) : (
            <p className="cmdk-empty">Nothing matches.</p>
          )}
        </div>
      </div>
    </dialog>
  );
}
