import type { Metadata } from "next";
import { CaseStudy, Section, caseMetadata } from "@/components/CaseStudy";
import { BeforeAfter, Code } from "@/components/blocks";

export const metadata: Metadata = caseMetadata("open-source");

function PR({ repo, n, merged }: { repo: string; n: number; merged: string }) {
  return (
    <p className="pr-meta">
      <a className="link" href={`https://github.com/${repo}/pull/${n}`}>
        {repo}#{n}
      </a>
      <span>{merged}</span>
    </p>
  );
}

/** The table as a Markdown renderer shows it. Before the fix the third cell has no column, so “fast” is dropped. */
function MdTable({ lost }: { lost?: boolean }) {
  return (
    <table className="md-table">
      <thead>
        <tr>
          <th>name</th>
          <th>description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Widget</td>
          <td>
            {lost ? (
              <>
                cheap <del>fast</del>
              </>
            ) : (
              "cheap | fast"
            )}
          </td>
        </tr>
      </tbody>
    </table>
  );
}

export default function Page() {
  return (
    <CaseStudy
      slug="open-source"
      facts={[
        { label: "Merged", value: "5 pull requests" },
        { label: "When", value: "Aug – Nov 2026" },
        { label: "Languages", value: "Rust, Python, TypeScript" },
        { label: "Profile", value: <a className="link" href="https://github.com/asjad3">github.com/asjad3</a> },
      ]}
    >
      <Section title="turborepo" id="turborepo">
        <PR repo="vercel/turborepo" n={14979} merged="10 Nov 2026" />
        <p>
          If a task listed an input outside the git repository, such as <code>$TURBO_ROOT$/../outside.txt</code>, Turborepo’s
          git hashing failed on that one path and dropped the whole package to a manual walk of the file tree. With{" "}
          <code>$TURBO_DEFAULT$</code> that walk went through build output too, which is how the person who reported it ended up
          reading a <code>dist/</code> folder that a parallel build was deleting.
        </p>
        <p>
          The fix collects inputs outside the root separately and hashes them from disk, with the same key the fallback used, so
          nobody’s cache is invalidated. Everything else still comes from the git index. Only the “not a parent” path error is
          treated as outside the repo; every other error still surfaces.
        </p>
        <Code caption="The log line the change removes">{`
git hashing failed for AnchoredSystemPath("packages/app"):
  Path error: Path .../repo is not parent of .../outside.txt.
  Falling back to manual
`}</Code>
      </Section>

      <Section title="markitdown" id="markitdown">
        <PR repo="microsoft/markitdown" n={2266} merged="2 Sep 2026" />
        <p>
          The CSV converter joined cells with pipes and didn’t escape them. A pipe inside a value became a column the header
          never declared, and Markdown renderers drop the extra column, so data vanished without an error. A line break inside a
          quoted field ended the row early.
        </p>
        <BeforeAfter
          before={`| name | description |
| --- | --- |
| Widget | cheap | fast |`}
          after={`| name | description |
| --- | --- |
| Widget | cheap \\| fast |`}
          preview={{ before: <MdTable lost />, after: <MdTable /> }}
        />
        <p>
          I kept it narrow. Backslashes are left alone, because escaping them changes ordinary content like Windows paths with no
          reported bug to justify it. Line breaks become <code>&lt;br&gt;</code>, the usual convention inside a table cell.
        </p>
      </Section>

      <Section title="Handy" id="handy">
        <PR repo="cjpais/Handy" n={1838} merged="3 Aug 2026" />
        <p>
          Handy is a speech-to-text app driven by one hotkey. When a microphone dropped mid-session, from a USB hiccup or an
          unplugged headset, the capture worker died and Handy stayed broken without saying so. The hotkey seemed to work and
          nothing was recorded, until a timeout cleared it a minute or two later. That is why it got reported as random freezes.
        </p>
        <p>
          The fix recovers the stream at the source, without shortening the timeout. I couldn’t make a device drop on demand,
          so I said exactly that in the pull request, listed what I had tested, and asked someone who could reproduce it to try
          the build.
        </p>
      </Section>

      <Section title="LlamaIndex" id="llama-index">
        <PR repo="run-llama/llama_index" n={22555} merged="4 Aug 2026" />
        <p>
          Claude Opus 4.6 was listed with a 200,000-token context window in all three of LlamaIndex’s model tables. It has a
          million. Callers use that number to decide how much to send, so they were cutting context the model would have
          accepted. The neighbouring entries were already right, so it looked like an oversight.
        </p>
        <BeforeAfter before={`"claude-opus-4-6": 200000,`} after={`"claude-opus-4-6": 1000000,`} />
      </Section>

      <Section title="models.dev" id="models-dev">
        <PR repo="anomalyco/models.dev" n={3961} merged="3 Aug 2026" />
        <p>
          Ten provider entries said newer Claude models accept <code>temperature</code>. They don’t: the API returns a 400.
          Eight of them inherited the right value from the base model and then overrode it back to true, so I removed the
          override. The other two have no base model, so I set them explicitly.
        </p>
        <BeforeAfter
          before={`base_model = "anthropic/claude-opus-5"
temperature = true`}
          after={`base_model = "anthropic/claude-opus-5"`}
        />
        <p>
          The same sweep found a second problem I was less sure of. I left it out and offered a separate pull request, so this
          one only said what I could prove.
        </p>
      </Section>
    </CaseStudy>
  );
}
