import type { Metadata } from "next";
import { CaseStudy, Section, caseMetadata } from "@/components/CaseStudy";
import { Code, Flow } from "@/components/blocks";

export const metadata: Metadata = caseMetadata("campaign-director");

export default function Page() {
  return (
    <CaseStudy
      slug="campaign-director"
      facts={[
        { label: "Role", value: "Launch lead" },
        { label: "When", value: "May 2026" },
        { label: "Licence", value: "Open source" },
        { label: "Source", value: <a className="link" href="https://github.com/Vyro-ai/imagine-campaign-director">GitHub</a> },
      ]}
    >
      <Section title="Overview">
        <p>
          Campaign Director is a repository of instructions a coding agent follows to make a campaign video. You give it a
          product photo, a brand kit or one sentence. The agent plans the campaign, builds the workflow inside ImagineArt in your
          own browser, generates the shots, reviews them and exports a cut with notes on where every shot came from.
        </p>
        <Flow
          steps={[
            { title: "Brief", note: "Photo, brand kit or one line" },
            { title: "Direction", note: "Treatment and shot plan" },
            { title: "Workflow", note: "Built on the ImagineArt canvas" },
            { title: "Generate", note: "Checks cost before every run" },
            { title: "Review", note: "QC notes and a review MP4" },
          ]}
          caption="One run, from brief to review cut"
        />
      </Section>

      <Section title="Credits">
        <p>
          The expensive mistake with an agent like this is spending credits on a weak idea. So the repo makes it pass gates
          before it generates anything: a creative direction, a director’s treatment, a check that the shots aren’t all the same
          idea, and a confidence check before any spend. On the canvas it has to select the node, read the cost, click once and
          wait. If the selection or the cost is unclear, it stops.
        </p>
      </Section>

      <Section title="The launch">
        <p>
          I ran the launch. That meant settling the name, getting the landing page finished, and running the whole team through
          it before release with one short prompt. Then I ran the influencer launch: ten creator videos in May 2026.
        </p>
        <Code caption="The prompt people paste into Codex">{`
Use @Computer Use / sub-agent swarms and this repo:
https://github.com/Vyro-ai/imagine-campaign-director

to create <your idea here>
`}</Code>
        <p>
          The detailed rules live in the repo, so the prompt can stay three lines long. Anyone who can paste can start a run.
        </p>
      </Section>

      <Section title="Limits">
        <p>
          It runs on Codex. The ImagineArt canvas needs dependable clicking, pasting and downloading, and in our testing other
          agents’ computer use couldn’t do that reliably yet. The README says so in its first section, and tells the agent to
          report a blocker in plain words, like <code>blocked: Imagine.Art login required</code>, instead of handing back a
          proxy and calling it finished.
        </p>
      </Section>
    </CaseStudy>
  );
}
