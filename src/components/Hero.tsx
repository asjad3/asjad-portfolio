import hero from "@/assets/plates/hero.webp";
import { site } from "@/lib/site";
import { Living } from "./Living";

export function Hero() {
  return (
    <section className="wrap hero" aria-labelledby="name">
      <div className="hero-grid">
        <div>
          <h1 id="name" data-enter="">
            {site.name}
          </h1>
          <p className="line" data-enter="1">
            Associate product manager at ImagineArt. I write product specs, and I still write code.
          </p>
          <p className="intro" data-enter="2">
            Since April 2026 I’ve led AI Sheets from the first prototype to launch, owned the AI Trip Planner, and ran the launch of
            Campaign Director. Now I run the Imagine Computer skills library and ImagineAcademy. I live and work in Islamabad.
          </p>
          <p className="contact" data-enter="3">
            <a className="link" href={`mailto:${site.email}`}>{site.email}</a>
            <a className="link" href={site.github} rel="me">GitHub</a>
            <a className="link" href={site.linkedin} rel="me">LinkedIn</a>
            <a className="link" href={site.resume}>Resume</a>
          </p>
        </div>
        <Living
          still={hero}
          alt="Pencil drawing of a printed specification folding, step by step, into a finished handheld device."
          priority
          sizes="(max-width: 960px) 90vw, 45vw"
          clip={{ src: "/motion/hero.mp4", poster: "/motion/hero-poster.webp" }}
        />
      </div>
    </section>
  );
}
