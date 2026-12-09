import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/CaseStudy";
import { person, website } from "@/lib/schema";
import { personId, site } from "@/lib/site";

// Written to be quoted: plain facts, one claim per sentence, every number with its source on the site.

const title = "About Asjad Abbas, product manager and product engineer";
const description =
  "Asjad Abbas is an associate product manager at ImagineArt who also builds what he specs. What he has shipped, the skills he works with, and the roles he is open to.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { type: "profile", title, description, url: "/about", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

const faq: [string, string][] = [
  [
    "Is Asjad Abbas a product manager or an engineer?",
    "Both. His title at ImagineArt is associate product manager, and he writes code as part of the job: he built the first AI Sheets prototype himself, wrote the AI Trip Planner agent skill, and has had fixes merged in Turborepo (Rust), MarkItDown (Python) and LlamaIndex.",
  ],
  [
    "What kind of role is Asjad Abbas looking for?",
    "Product engineer or product manager roles on AI products, where the person who writes the spec also helps build it.",
  ],
  [
    "What has Asjad Abbas shipped?",
    "AI Sheets, a spreadsheet agent in Chatly; the AI Trip Planner in Chatly; the Imagine Computer skills library, grown to 195 skills; the ImagineAcademy course model; and the launch of Campaign Director, an open-source campaign-video agent.",
  ],
  ["How do I contact Asjad Abbas?", `Email ${site.email}, or find him on GitHub as asjad3 and on LinkedIn.`],
];

const data = {
  "@context": "https://schema.org",
  "@graph": [
    website,
    person,
    {
      "@type": "AboutPage",
      "@id": `${site.url}/about#page`,
      url: `${site.url}/about`,
      name: title,
      description,
      mainEntity: { "@id": personId },
      about: { "@id": personId },
      dateModified: site.updated,
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/about#faq`,
      mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
};

export default function About() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <main id="main" className="cs">
        <nav aria-label="Breadcrumb" className="cs-crumb" style={{ ["--i" as string]: 0 }}>
          <Link className="crumb" href="/">
            ← Asjad Abbas
          </Link>
        </nav>

        <header className="cs-head">
          <h1>About</h1>
          <p className="cs-lede" style={{ ["--i" as string]: 1 }}>
            I’m Asjad Abbas, an associate product manager at ImagineArt. I work as a product manager and a product engineer: I write
            the spec, then help build it, then read what users do with it.
          </p>
          <dl className="cs-facts" style={{ ["--i" as string]: 2 }}>
            <div>
              <dt>Now</dt>
              <dd>ImagineArt</dd>
            </div>
            <div>
              <dt>Since</dt>
              <dd>April 2026</dd>
            </div>
            <div>
              <dt>Open to</dt>
              <dd>Product roles</dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>
                <a className="link" href={`mailto:${site.email}`}>
                  Email
                </a>
              </dd>
            </div>
          </dl>
        </header>

        <article className="cs-body" style={{ ["--i" as string]: 3 }}>
          <Section title="Shipped">
            <ul>
              <li>
                <Link className="link" href="/work/ai-sheets">AI Sheets</Link>: a spreadsheet agent in Chatly that builds a working
                workbook from one prompt. I built the first prototype over a weekend, ran the spreadsheet-engine and model
                evaluations, and led it to launch.
              </li>
              <li>
                <Link className="link" href="/work/computer-skills">Imagine Computer skills</Link>: I run the skills library. It
                nearly doubled after launch, to 195 skills by November 2026, with generated search tags and plan limits.
              </li>
              <li>
                <Link className="link" href="/work/academy">ImagineAcademy</Link>: I designed the course model, with lessons that
                unlock in order and a free first lesson in every module.
              </li>
              <li>
                <Link className="link" href="/work/trip-planner">AI Trip Planner</Link>: trip planning in Chatly with routes,
                tickets, hotels and a 3D map. I owned it end to end and shipped it in July 2026.
              </li>
              <li>
                <Link className="link" href="/work/campaign-director">Campaign Director</Link>: an open-source agent that makes
                campaign videos in ImagineArt. I ran its launch in May 2026.
              </li>
              <li>
                <Link className="link" href="/work/open-source">Open source</Link>: merged fixes in Turborepo, MarkItDown, Handy,
                LlamaIndex and models.dev.
              </li>
            </ul>
          </Section>

          <Section title="Product">
            <p>{cap(site.skills.product.join(", "))}.</p>
          </Section>

          <Section title="Engineering">
            <p>{site.skills.engineering.join(", ")}.</p>
          </Section>

          <Section title="Questions">
            <dl className="faq">
              {faq.map(([q, a]) => (
                <div key={q}>
                  <dt>{q}</dt>
                  <dd>{a}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section title="Elsewhere">
            <p>
              <a className="link" href={site.github} rel="me">GitHub</a>, <a className="link" href={site.linkedin} rel="me">LinkedIn</a>{" "}
              and my <a className="link" href={site.resume}>resume</a>.
            </p>
          </Section>
        </article>
      </main>
      <JsonLd data={data} />
    </>
  );
}
