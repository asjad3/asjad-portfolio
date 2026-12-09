import type { Metadata } from "next";
import { CaseStudy, Section, caseMetadata } from "@/components/CaseStudy";
import { Code, Flow, Shot } from "@/components/blocks";
import trip from "@/assets/shots/chatly-trip.webp";

export const metadata: Metadata = caseMetadata("trip-planner");

export default function Page() {
  return (
    <CaseStudy
      slug="trip-planner"
      facts={[
        { label: "Role", value: "Owner, end to end" },
        { label: "When", value: "Jun – Jul 2026" },
        { label: "Product", value: "Chatly by ImagineArt" },
        { label: "Try it", value: <a className="link" href="https://chatlyai.app/agent/trip">chatlyai.app</a> },
      ]}
    >
      <Section title="Overview">
        <p>
          Tell Chatly where you want to go. It asks a few questions about dates, budget and how you like to travel, then finds
          routes, tickets and hotels and lays the trip out day by day on a 3D map, with the route animated between stops.
        </p>
        <Shot src={trip} alt="The Trip Planner page in Chatly: a prompt box asking where you want to go, starter prompts, and suggested trips with prices and flight times." caption="chatlyai.app/agent/trip" href="https://chatlyai.app/agent/trip" />
      </Section>

      <Section title="How it works">
        <Flow
          steps={[
            { title: "Questions", note: "Dates, budget, pace" },
            { title: "Search", note: "Routes, tickets, hotels" },
            { title: "Trip JSON", note: "One fixed schema" },
            { title: "Map", note: "Rendered by the app" },
          ]}
        />
        <p>
          The answers to the questions drive the search. The agent looks for ways to get there by each mode of transport,
          lists tickets with links to buy them, and on trips longer than a day picks hotels inside the budget you gave.
        </p>
      </Section>

      <Section title="JSON over HTML">
        <p>
          The first version had the agent write the finished itinerary as HTML. With a strong model it looked right. But a long
          trip is a lot of HTML, and one hallucinated tag or a weaker model broke the whole page.
        </p>
        <p>
          I changed the agent to return a JSON document with a fixed schema and had the front end render it: the map, the route
          animation, the day cards. The agent decides what the trip is and the app decides how it looks. A bad generation now
          costs one field, and the page still renders.
        </p>
        <Code caption="The shape of a trip, simplified">{`
{
  "kind": "trip",
  "days": [
    { "day": 1, "stops": [...], "stay": {...} }
  ],
  "legs": [
    { "mode": "train", "from": "Rome", "to": "Naples", "tickets": [...] }
  ]
}
`}</Code>
      </Section>

      <Section title="Map and media">
        <p>
          The map is Mapbox GL, which handles the 3D view and the camera moving along the route. Photos and short clips for
          each place come from Pexels. Before launch I checked our expected volume against both free tiers and set up a
          fallback map, so neither needs a paid plan at our usage.
        </p>
      </Section>

      <Section title="What’s next">
        <p>
          I wrote the test cases and shipped the first version at the end of July. A full trip takes about three minutes to
          plan, and almost all of that is web searches made one after another. The fix is to run them in parallel with
          subagents, the way our whiteboard animations already split their work.
        </p>
      </Section>
    </CaseStudy>
  );
}
