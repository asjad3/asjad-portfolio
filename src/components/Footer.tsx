import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="page-foot">
      <div>
        <Link className="crumb" href="/">{site.name}</Link>
        <span>
          <a className="crumb" href={`mailto:${site.email}`}>Email</a> · <a className="crumb" href={site.resume}>Resume</a>
        </span>
      </div>
    </footer>
  );
}
