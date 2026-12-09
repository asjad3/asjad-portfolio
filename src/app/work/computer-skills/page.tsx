import type { Metadata } from "next";
import { CaseStudy, Section, caseMetadata } from "@/components/CaseStudy";
import { Bars, Code, Figure } from "@/components/blocks";
import { SlashMenu } from "@/components/demos";

export const metadata: Metadata = caseMetadata("computer-skills");

export default function Page() {
  return (
    <CaseStudy
      slug="computer-skills"
      facts={[
        { label: "Role", value: "Owns the library" },
        { label: "When", value: "2026 – now" },
        { label: "Product", value: "Imagine Computer" },
        { label: "Try it", value: <a className="link" href="https://www.imagine.art/computer">imagine.art/computer</a> },
      ]}
    >
      <Section title="Overview">
        <p>
          A skill is a packaged set of instructions the agent loads for one kind of job: a product photoshoot, a brand kit, a
          video edit, a pitch deck. Users pick one from a library or type a slash to call it. I run that library: what goes in,
          what comes out, how people find things in it, and how much of it each plan gets.
        </p>
      </Section>

      <Section title="What goes in">
        <p>
          I don’t start from a list of ideas. I read what the heaviest users ask the agent for, and a request that keeps coming
          back becomes a skill. Video was the largest gap, so ten video skills went live together in November. About seventy
          more went in once they passed testing. By 19 November the library had nearly doubled since launch.
        </p>
        <Bars
          max={200}
          rows={[
            { label: "At launch", value: 100, shown: "≈100", dim: true },
            { label: "19 November", value: 195, shown: "195" },
          ]}
          caption="Skills in the library"
        />
      </Section>

      <Section title="Finding one">
        <p>
          At almost two hundred skills a scrolling list stops working. Every skill now gets tags, generated from its own
          instructions, so search matches what a skill does as well as what it’s called. I also cut the slash menu
          down to a name and a tag per row, with no descriptions, subtitles or hint bar. On a phone the browser is a two-column
          grid. If nothing matches, Enter sends what you typed as a normal message.
        </p>
        <Figure caption="Try it. The skills are examples; the behaviour is the real one.">
          <SlashMenu />
        </Figure>
      </Section>

      <Section title="What comes out">
        <p>
          Speed is part of the bar. One skill took 31 minutes to finish a run, against a target of five, and the user watches
          every one of those minutes. I took it out of the library until it could be rebuilt.
        </p>
        <Bars
          max={32}
          limit={{ value: 5, label: "Target" }}
          rows={[{ label: "The skill I pulled", value: 31, shown: "31 min" }]}
          caption="Time to finish one run"
        />
      </Section>

      <Section title="Plans">
        <p>
          Making your own skills is where the plans differ. A free account can create one. Past that the API answers with its own
          error code, so the app can say exactly which limit was hit.
        </p>
        <Code caption="What a free account gets on its second skill">{`
403 { "error": "skill_limit_reached" }
`}</Code>
      </Section>
    </CaseStudy>
  );
}
