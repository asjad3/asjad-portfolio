import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className="cs">
      <nav aria-label="Breadcrumb" className="cs-crumb">
        <Link className="crumb" href="/">
          ← Asjad Abbas
        </Link>
      </nav>
      <header className="cs-head">
        <h1>Page not found</h1>
        <p className="cs-lede" style={{ ["--i" as string]: 1 }}>
          There’s nothing at this address. The <Link className="link" href="/">index</Link> lists everything on the site.
        </p>
        <span className="sketch cs-cover" aria-hidden="true" style={{ ["--i" as string]: 2, ["--src" as string]: "url(/sketch/shavings.webp)" }} />
      </header>
    </main>
  );
}
