import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className="page">
      <Link className="crumb" href="/">
        ← Asjad Abbas
      </Link>
      <h1>Page not found</h1>
      <p className="lede">There’s nothing at this address.</p>
    </main>
  );
}
