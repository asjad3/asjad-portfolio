import Link from "next/link";
import { groups, type Row } from "@/content/index";
import { site } from "@/lib/site";

function Name({ row }: { row: Row }) {
  if (!row.href) return <span className="ix-name">{row.name}</span>;
  const external = row.href.startsWith("http");
  return external ? (
    <a className="ix-name ix-link" href={row.href}>
      {row.name}
      <span className="ix-arrow" aria-hidden="true">↗</span>
    </a>
  ) : (
    <Link className="ix-name ix-link" href={row.href}>
      {row.name}
    </Link>
  );
}

export function Index() {
  return (
    <main id="main" className="ix">
      <header className="ix-intro" style={{ ["--i" as string]: 0 }}>
        <h1>{site.name}</h1>
        <p className="ix-role">Associate product manager at ImagineArt</p>
        <p className="ix-bio">
          I write the spec and then help build it. Since April 2026 I’ve taken AI Sheets from prototype to launch, grown the Imagine
          Computer skills library to 195 skills, and shipped ImagineAcademy’s course model. Outside work I fix things in open-source
          developer tools. I live in Islamabad.
        </p>
        <p className="ix-links">
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.github} rel="me">GitHub</a>
          <a href={site.linkedin} rel="me">LinkedIn</a>
          <a href={site.resume}>Resume</a>
        </p>
      </header>

      {groups.map((g, i) => (
        <section key={g.id} id={g.id} className="ix-group" aria-labelledby={`${g.id}-h`} style={{ ["--i" as string]: i + 1 }}>
          <h2 id={`${g.id}-h`}>{g.label}</h2>
          <ul>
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

      <footer className="ix-foot" style={{ ["--i" as string]: groups.length + 1 }}>
        <span>
          {site.city}, {site.country}
        </span>
        <span>
          Updated <time dateTime={site.updated}>December 2026</time>
        </span>
      </footer>
    </main>
  );
}
