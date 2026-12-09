import Link from "next/link";
import { Header } from "@/components/Header";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="wrap page">
        <h1>Page not found</h1>
        <p className="lede">There’s nothing at this address.</p>
        <p className="lede">
          <Link className="link" href="/">Go to the home page</Link>
        </p>
      </main>
    </>
  );
}
