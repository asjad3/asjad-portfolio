import type { Metadata } from "next";
import { CaseStudy, Section, caseMetadata } from "@/components/CaseStudy";
import { Figure, Shot } from "@/components/blocks";
import { CourseDemo } from "@/components/demos";
import academy from "@/assets/shots/academy.webp";

export const metadata: Metadata = caseMetadata("academy");

export default function Page() {
  return (
    <CaseStudy
      slug="academy"
      facts={[
        { label: "Role", value: "Product, course model" },
        { label: "When", value: "Oct 2026 – now" },
        { label: "Product", value: "ImagineArt" },
        { label: "Try it", value: <a className="link" href="https://www.imagine.art/academy">imagine.art/academy</a> },
      ]}
    >
      <Section title="Overview">
        <p>
          ImagineAcademy teaches people to make fashion and product imagery with ImagineArt, in series of short video lessons. I
          designed the course model underneath it: which lessons are free, what unlocks when, and what the course page tells you
          about where you are.
        </p>
        <Shot src={academy} alt="The ImagineAcademy home page: a headline about making AI content at scale, two buttons, and a video below." caption="imagine.art/academy" href="https://www.imagine.art/academy" />
      </Section>

      <Section title="The model">
        <p>
          There were two easy answers. Opening everything gives people no reason to pay. A quiz after every video makes them
          work for each step. I wrote up a model between the two:
        </p>
        <ul>
          <li>Lessons unlock in order, so a course reads like a course.</li>
          <li>No quiz after every video. Finishing the lesson is enough.</li>
          <li>The first lesson of every module is a free preview, so you can judge a course before you pay for it.</li>
          <li>The course page always shows three states: done, up next, and locked.</li>
        </ul>
        <Figure caption="A five-lesson module. Finish the free lesson and see what happens.">
          <CourseDemo />
        </Figure>
      </Section>

      <Section title="The player">
        <p>
          Lessons play in our own player, so people stay on the page. If it fails to load, the lesson falls back to the same
          video on YouTube, and a bad connection doesn’t leave anyone looking at an empty frame.
        </p>
      </Section>

      <Section title="Being found">
        <p>
          In December I worked on a rebuild of the Academy front end and the SEO and GEO work around it, so courses show up
          when someone searches for how to do the thing a course teaches, and when they ask an AI assistant the same question.
        </p>
      </Section>
    </CaseStudy>
  );
}
