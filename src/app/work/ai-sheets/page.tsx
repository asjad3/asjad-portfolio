import type { Metadata } from "next";
import { CaseStudy, Section, caseMetadata } from "@/components/CaseStudy";
import { Figure, Quote, Shot, Timeline } from "@/components/blocks";
import { SheetDemo } from "@/components/demos";
import sheets from "@/assets/shots/chatly-sheets.webp";

export const metadata: Metadata = caseMetadata("ai-sheets");

export default function Page() {
  return (
    <CaseStudy
      slug="ai-sheets"
      facts={[
        { label: "Role", value: "Feature lead" },
        { label: "When", value: "May 2026 – now" },
        { label: "Product", value: "Chatly by ImagineArt" },
        { label: "Try it", value: <a className="link" href="https://chatlyai.app/agent/sheets">chatlyai.app</a> },
      ]}
    >
      <Section title="Overview">
        <p>
          You describe the workbook you need, such as a budget, a sales pipeline or a KPI dashboard, and AI Sheets builds it in a
          spreadsheet that runs in the browser. Every sheet comes back with seed data, live formulas, pivot tables and charts, and
          exports to Excel.
        </p>
        <Shot src={sheets} alt="The AI Sheets page in Chatly: a prompt box in Sheets mode above a grid of workbook templates." />
        <Figure caption="Simplified. The real feature builds several sheets, pivots and charts.">
          <SheetDemo />
        </Figure>
      </Section>

      <Section title="First week">
        <p>
          It started as a weekend prototype. I wired a commercial spreadsheet engine into our agent and gave the agent
          Anthropic’s spreadsheet skills. By Sunday night a one-line prompt was producing a multi-sheet workbook with working
          formulas and several chart types. I then had Claude write a set of harder prompts, with pivots and nested functions,
          to break it before anyone in engineering spent time on it.
        </p>
        <Timeline
          items={[
            { when: "Sat 9 May", what: "Prototype running in the agent repo. Formulas checked by hand." },
            { when: "Sun 10 May", what: "Excel export and a first pass on the viewer. Fifteen stress prompts." },
            { when: "Mon 11 May", what: "Built the same workbook on both candidate engines and compared them feature by feature." },
            { when: "Tue 12 May", what: "Design done, trial licence in hand, handed to engineering." },
            { when: "Sat 30 May", what: "Wrote the ten launch templates." },
          ]}
        />
      </Section>

      <Section title="The engine">
        <p>
          Writing our own spreadsheet engine was never an option on that timeline, so the real decision was which one to
          license. Both candidates covered formulas, pivots and charts. One had a few AI-specific features the other lacked,
          but nothing we needed for version one. With the products that close, I took it to price and licence terms, and got a
          trial key so engineering could start the next morning without waiting on a contract.
        </p>
      </Section>

      <Section title="The model">
        <p>
          The first build ran on a large model, and each workbook cost too much for a feature that free users would hit. I
          benchmarked the models we had on three things, weighted equally: time to a finished workbook, whether the numbers and
          formulas were right (checked cell by cell, not by how the sheet looked), and price per token.
        </p>
        <p>
          The fastest model hallucinated once the dataset got large. The reasoning models were accurate but took five to six
          minutes per sheet. I recommended a fast mid-size model for this one skill and put up the change to switch it.
        </p>
      </Section>

      <Section title="Templates">
        <p>
          A blank prompt box is a hard start, so the page opens on templates. Each one is a full prompt that names the sheets,
          the formulas and the formatting, so the first result is already good.
        </p>
        <Quote>
          Create a KPI Dashboard spreadsheet with a top summary row of 6 metric cards (Revenue, Growth %, Customer Count, Churn,
          NPS, CAC), each showing current value vs target with color-coded conditional formatting. Below it, add a monthly data
          table feeding sparkline trend charts for each KPI.
        </Quote>
      </Section>

      <Section title="After launch">
        <p>
          I read through the chats of the heaviest Sheets users. That turned up problems a demo never shows: the agent
          inventing figures on long builds, or stray files appearing next to the workbook. Each went to engineering as an issue
          with the chat that caused it attached.
        </p>
      </Section>
    </CaseStudy>
  );
}
