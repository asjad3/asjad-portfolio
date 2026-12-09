import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { JsonLd } from "./JsonLd";

type Fact = { label: string; value: ReactNode };

/** Layout for a single project page: name, one-paragraph summary, details on the left, facts on the right. */
export function ProjectPage({
  name,
  lede,
  facts,
  children,
  data,
}: {
  name: string;
  lede: string;
  facts: Fact[];
  children: ReactNode;
  data: Record<string, unknown>;
}) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <main id="main" className="wrap page">
        <nav aria-label="Breadcrumb" style={{ ["--i" as string]: 0 }}>
          <Link className="crumb" href="/">
            ← Asjad Abbas
          </Link>
        </nav>
        <article>
          <h1 style={{ ["--i" as string]: 1 }}>{name}</h1>
          <p className="lede" style={{ ["--i" as string]: 2 }}>
            {lede}
          </p>
          <div className="page-grid" style={{ ["--i" as string]: 3 }}>
            <div className="prose">
              {children}
            </div>
            <dl className="facts">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      </main>
      <Footer />
      <JsonLd data={data} />
    </>
  );
}
