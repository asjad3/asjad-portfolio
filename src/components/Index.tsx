import Link from "next/link";
import { ViewTransition } from "react";
import { groups, type Row } from "@/content/index";
import { CopyEmail } from "@/components/CopyEmail";
import { Peek } from "@/components/Peek";
import { site } from "@/lib/site";

function Name({ row }: { row: Row }) {
  if (!row.href) return <span className="ix-name">{row.name}</span>;
  if (row.href.startsWith("http"))
    return (
      <a className="ix-name ix-link" href={row.href}>
        {row.name}
        <span className="ix-arrow" aria-hidden="true">↗</span>
      </a>
    );
  // a case study: its name morphs into the page title on the way in
  const slug = row.href.startsWith("/work/") && !row.href.includes("#") ? row.href.slice(6) : null;
  const link = (
    <Link className="ix-name ix-link" href={row.href} data-peek={slug ? `/peek/${slug}.webp` : undefined}>
      {row.name}
    </Link>
  );
  return slug ? <ViewTransition name={`title-${slug}`}>{link}</ViewTransition> : link;
}

// the case studies linked from the index, for the hover cards
const peeks = groups.flatMap((g) =>
  g.rows.flatMap((r) => (r.href?.startsWith("/work/") && !r.href.includes("#") ? [`/peek/${r.href.slice(6)}.webp`] : [])),
);

export function Index() {
  return (
    <main id="main" className="ix">
      <header className="ix-intro" style={{ ["--i" as string]: 0 }}>
        <h1>{site.name}</h1>
        <p className="ix-role">Associate product manager at ImagineArt</p>
        <p className="ix-bio">
          I’m a product manager who also writes the code: I write the spec and then help build it. Since April 2026 I’ve taken AI
          Sheets from prototype to launch, grown the Imagine Computer skills library to 195 skills, and shipped ImagineAcademy’s
          course model. Outside work I fix things in open-source developer tools. I’m open to product engineer and product manager
          roles.
        </p>
        <p className="ix-links">
          <CopyEmail email={site.email} />
          <a href={site.github} rel="me">GitHub</a>
          <a href={site.linkedin} rel="me">LinkedIn</a>
          <a href={site.resume}>Resume</a>
          <Link href="/about">About</Link>
        </p>
      </header>

      {groups.map((g, i) => (
        <section key={g.id} id={g.id} className="ix-group" aria-labelledby={`${g.id}-h`} style={{ ["--i" as string]: i + 1 }}>
          <h2 id={`${g.id}-h`}>{g.label}</h2>
          <ul className={g.compact ? "compact" : undefined}>
            {g.rows.map((r) => (
              <li key={r.name}>
                <Name row={r} />
                {r.meta ? <span className="ix-meta">{r.meta}</span> : null}
                <p className="ix-note">{r.note}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Peek srcs={peeks} />
    </main>
  );
}
