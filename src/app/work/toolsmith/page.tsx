import type { Metadata } from "next";
import { CaseStudy, Section, caseMetadata } from "@/components/CaseStudy";
import { Code, Flow } from "@/components/blocks";

export const metadata: Metadata = caseMetadata("toolsmith");

export default function Page() {
  return (
    <CaseStudy
      slug="toolsmith"
      facts={[
        { label: "Kind", value: "Design and a proving run" },
        { label: "When", value: "September 2026" },
        { label: "Built on", value: "fastn MCP gateway" },
        { label: "Source", value: <a className="link" href="https://github.com/asjad3/toolsmith">GitHub</a> },
      ]}
    >
      <Section title="Overview">
        <p>
          Agents fail when the tool they need doesn’t exist. toolsmith is a design for one that notices the gap, reads the API’s
          documentation, builds a connector, proves it returns real data, and then finishes the task it was given with a tool
          that didn’t exist when the task started.
        </p>
      </Section>

      <Section title="Why it can work">
        <p>
          An MCP server’s tool list is fixed for the session, so a running agent can’t be handed a new tool. fastn gets around
          that because its executor takes the connector and action as arguments. The moment a new action has an id, the agent
          can call it through the executor it already has, with no reconnect or restart. The connector also lands in the
          organisation’s registry, so the next agent and every other user get it too.
        </p>
      </Section>

      <Section title="The run">
        <p>
          I picked a real gap to test it. Across 424 registered connectors there was nothing for earthquakes, USGS or seismic
          data, and the USGS catalogue needs no key. The task: were there any significant earthquakes this month?
        </p>
        <Code caption="The recorded run, 19 September 2026. The last two calls use ids that didn’t exist when the turn started.">{`
listConnectors   → 0 matches for earthquake, usgs, seismic
createConnector  → e5b4d2aa…
createAction     → bacf5014…
storeConnections → ACTIVE
executeAction(e5b4d2aa…, bacf5014…, {…}) → 200 in 132 ms

→ M 6.7, 38 km NE of Tambo, Peru
`}</Code>
      </Section>

      <Section title="The loop">
        <Flow
          steps={[
            { title: "Gap", note: "No connector fits" },
            { title: "Research", note: "Docs or an OpenAPI spec" },
            { title: "Forge", note: "Only the endpoints needed" },
            { title: "Prove", note: "A real 200, or retry ×3" },
            { title: "Finish", note: "Use the new tool" },
          ]}
        />
        <p>
          The proof step is the one that matters. The agent isn’t allowed to use its own tool until it has made a live call and
          got a real response back, which is the answer to “how do you know it works?”
        </p>
      </Section>

      <Section title="As a product">
        <p>
          The demo is built for autonomy. A product needs trust, so I wrote the product version the other way round: read-only
          tools can be added automatically, and anything that writes stops and asks first.
        </p>
        <p>
          Authentication sets the limit. A customer can paste an API key into a connect link, so key-based APIs are in reach.
          OAuth needs the provider to register a client, which no agent can do. The claim is any API a customer can hand over a
          key for, which still covers most long-tail business software.
        </p>
      </Section>
    </CaseStudy>
  );
}
