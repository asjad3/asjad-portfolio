import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

// Figures for the case studies. Plain HTML and CSS, in the page's own greys.

export function Figure({ caption, wide, children }: { caption?: ReactNode; wide?: boolean; children: ReactNode }) {
  return (
    <figure className={wide ? "fig fig-wide" : "fig"}>
      {children}
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function Shot({ src, alt, caption, href }: { src: StaticImageData; alt: string; caption: string; href?: string }) {
  return (
    <Figure wide caption={href ? <a className="link" href={href}>{caption}</a> : caption}>
      <div className="shot">
        <Image src={src} alt={alt} sizes="(max-width: 860px) 100vw, 800px" placeholder="blur" />
      </div>
    </Figure>
  );
}

/** Steps in order, joined by a line. Reads left to right on wide screens, top to bottom on narrow ones. */
export function Flow({ steps, caption }: { steps: { title: string; note?: string }[]; caption?: ReactNode }) {
  return (
    <Figure caption={caption} wide>
      <ol className="flow" style={{ ["--n" as string]: steps.length }}>
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="flow-n">{i + 1}</span>
            <b>{s.title}</b>
            {s.note ? <span className="flow-note">{s.note}</span> : null}
          </li>
        ))}
      </ol>
    </Figure>
  );
}

export function Timeline({ items }: { items: { when: string; what: ReactNode }[] }) {
  return (
    <ol className="tl">
      {items.map((it) => (
        <li key={it.when}>
          <span className="tl-when">{it.when}</span>
          <span className="tl-what">{it.what}</span>
        </li>
      ))}
    </ol>
  );
}

/** Code as it appears in the source. The only place the site uses a monospace face. */
export function Code({ children, caption, wide }: { children: string; caption?: ReactNode; wide?: boolean }) {
  const lines = children.replace(/^\n/, "").replace(/\n\s*$/, "").split("\n");
  return (
    <Figure caption={caption} wide={wide}>
      <pre className="code" tabIndex={0}>
        <code>
          {lines.map((l, i) => (
            <span className={l.trimStart().startsWith("#") || l.trimStart().startsWith("//") ? "ln c" : "ln"} key={i}>
              {l || " "}
            </span>
          ))}
        </code>
      </pre>
    </Figure>
  );
}

/** Horizontal bars against one scale, with an optional limit line drawn across all of them. */
export function Bars({
  rows,
  max,
  limit,
  caption,
}: {
  rows: { label: string; value: number; shown: string; dim?: boolean }[];
  max: number;
  limit?: { value: number; label: string };
  caption?: ReactNode;
}) {
  return (
    <Figure caption={caption}>
      <div className={limit ? "bars has-limit" : "bars"} style={limit ? { ["--limit" as string]: `${(limit.value / max) * 100}%` } : undefined}>
        {rows.map((r, i) => (
          <div className={r.dim ? "bar dim" : "bar"} key={r.label}>
            <span className="bar-label">{r.label}</span>
            <span className="bar-track">
              <span className="bar-fill" style={{ ["--w" as string]: `${(r.value / max) * 100}%` }} />
              {limit && i === rows.length - 1 ? <span className="bar-limit">{limit.label}</span> : null}
            </span>
            <span className="bar-val">{r.shown}</span>
          </div>
        ))}
      </div>
    </Figure>
  );
}

/** Two short code samples side by side: what it did, what it does now. */
export function BeforeAfter({ before, after, caption }: { before: string; after: string; caption?: ReactNode }) {
  return (
    <Figure caption={caption} wide>
      <div className="ba">
        <div>
          <span className="ba-h">Before</span>
          <pre className="code" tabIndex={0}>
            <code>{before.trim()}</code>
          </pre>
        </div>
        <div>
          <span className="ba-h">After</span>
          <pre className="code" tabIndex={0}>
            <code>{after.trim()}</code>
          </pre>
        </div>
      </div>
    </Figure>
  );
}

export function Quote({ children, caption }: { children: ReactNode; caption?: ReactNode }) {
  return (
    <Figure caption={caption}>
      <blockquote className="quote">{children}</blockquote>
    </Figure>
  );
}
