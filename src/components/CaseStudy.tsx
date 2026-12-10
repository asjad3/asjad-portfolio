import Link from "next/link";
import { ViewTransition, type ReactNode } from "react";
import { getCase } from "@/content/cases";
import { personId, site } from "@/lib/site";
import { JsonLd } from "./JsonLd";
import { SectionTicks } from "./SectionTicks";

type Fact = { label: string; value: ReactNode };

/**
 * One case study. The page uses the index's grid: a 120px label column and a content column,
 * so a section heading sits where a group label sits on the home page. Wide figures span both.
 */
export function CaseStudy({ slug, facts, children }: { slug: string; facts: Fact[]; children: ReactNode }) {
  const c = getCase(slug);
  const url = `${site.url}/work/${slug}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: `${c.name} case study`,
        headline: c.name,
        description: c.lede,
        url,
        image: `${site.url}/og/${slug}.png`,
        author: { "@type": "Person", "@id": personId, name: site.name, url: site.url },
        creator: { "@id": personId },
        isPartOf: { "@id": `${site.url}/#website` },
        dateModified: site.updated,
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: site.url },
          { "@type": "ListItem", position: 2, name: c.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <main id="main" className="cs" data-prev={`/work/${c.prev.slug}`} data-next={`/work/${c.next.slug}`}>
        <nav aria-label="Breadcrumb" className="cs-crumb" style={{ ["--i" as string]: 0 }}>
          <Link className="crumb" href="/">
            ← Asjad Abbas
          </Link>
        </nav>

        <header className="cs-head">
          <ViewTransition name={`title-${slug}`}>
            <h1>{c.name}</h1>
          </ViewTransition>
          <p className="cs-lede" style={{ ["--i" as string]: 1 }}>{c.lede}</p>
          <span className="sketch cs-cover" aria-hidden="true" style={{ ["--i" as string]: 2, ["--src" as string]: `url(/sketch/${slug}.webp)` }} />
          <dl className="cs-facts" style={{ ["--i" as string]: 3 }}>
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <article className="cs-body" style={{ ["--i" as string]: 4 }}>{children}</article>
        <SectionTicks />

        <nav className="cs-pager" aria-label="More work" style={{ ["--i" as string]: 5 }}>
          <Link href={`/work/${c.prev.slug}`} rel="prev" className="cs-pg">
            ← {c.prev.name}
          </Link>
          <Link href={`/work/${c.next.slug}`} rel="next" className="cs-pg cs-pg-next">
            {c.next.name} →
          </Link>
        </nav>
      </main>
      <JsonLd data={data} />
    </>
  );
}

/** A labelled section: the label in the left column (sticky on wide screens), the content on the right. */
export function Section({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  const hid = id ?? title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <section className="cs-sec" aria-labelledby={`${hid}-h`} id={id}>
      <h2 id={`${hid}-h`}>{title}</h2>
      <div className="cs-sec-body">{children}</div>
    </section>
  );
}

export function caseMetadata(slug: string) {
  const c = getCase(slug);
  const path = `/work/${slug}`;
  return {
    title: `${c.name} case study`,
    description: `${c.lede} A case study by ${site.name}, product manager and product engineer.`,
    alternates: { canonical: path },
    openGraph: { type: "article" as const, title: `${c.name} · ${site.name}`, description: c.lede, url: path, images: [`/og/${slug}.png`] },
    twitter: { card: "summary_large_image" as const, title: `${c.name} · ${site.name}`, description: c.lede, images: [`/og/${slug}.png`] },
  };
}
