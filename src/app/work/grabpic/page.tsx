import type { Metadata } from "next";
import { CaseStudy, Section, caseMetadata } from "@/components/CaseStudy";
import { Bars, Code, Flow } from "@/components/blocks";

export const metadata: Metadata = caseMetadata("grabpic");

export default function Page() {
  return (
    <CaseStudy
      slug="grabpic"
      facts={[
        { label: "Built", value: "Solo, April 2026" },
        { label: "Event", value: "Vyrothon" },
        { label: "Stack", value: "FastAPI, Postgres, pgvector" },
        { label: "Source", value: <a className="link" href="https://github.com/asjad3/vyro-thon">GitHub</a> },
      ]}
    >
      <Section title="Overview">
        <p>
          After an event there are thousands of photos and nobody wants to scroll through all of them to find the twelve they’re
          in. Grabpic groups every face it finds into an identity. An attendee uploads one selfie, gets matched to their
          identity, and gets back every photo it appears in.
        </p>
        <Flow
          steps={[
            { title: "Upload", note: "Raw event photos" },
            { title: "Ingest", note: "Dedupe, detect, encode" },
            { title: "Group", note: "Each face joins an identity" },
            { title: "Selfie", note: "Nearest identity wins" },
            { title: "Photos", note: "Every image it’s in" },
          ]}
        />
      </Section>

      <Section title="Grouping">
        <p>
          Each face becomes a 128-number embedding. Ingest compares it with the centre of every identity so far. Close enough,
          and it joins that identity and nudges the centre toward itself. Otherwise it starts a new one. A running average keeps
          identities stable as more photos arrive, with no separate clustering job, and cosine indexes in Postgres keep the
          lookup fast.
        </p>
        <Code caption="Assigning a face to an identity">{`
for each face F in the image:
  (nearest, sim) = closest identity centre to F
  if sim >= MATCH_THRESHOLD:
    nearest.centre = normalize((centre * N + F) / (N + 1))
    attach F to nearest
  else:
    create a new identity with F as its centre
`}</Code>
        <p>
          A photo of three people becomes one image row and three face rows, each pointing at its own identity. Re-running ingest
          is safe because every image is keyed by its SHA-256.
        </p>
      </Section>

      <Section title="The 512 MB wall">
        <p>
          The first version used ArcFace behind RetinaFace, which is more accurate and copes with profiles and bad light. It
          peaked around 900 MB of memory on first inference. The free hosting tier allows 512 MB, so the worker was killed the
          moment anyone uploaded a selfie. I swapped to dlib’s encoder, which peaks around 200 MB and builds in two minutes
          instead of twenty.
        </p>
        <Bars
          max={950}
          limit={{ value: 512, label: "512 MB limit" }}
          rows={[
            { label: "ArcFace + RetinaFace", value: 900, shown: "≈900 MB", dim: true },
            { label: "dlib", value: 200, shown: "≈200 MB" },
          ]}
          caption="Peak memory on first inference"
        />
        <p>
          It cost accuracy, and I wrote down where. Faces turned past about 30 degrees and faces far from the camera get missed,
          and similar-looking people merge more often, which is why the match threshold had to be stricter than usual.
        </p>
      </Section>

      <Section title="With 2 GB">
        <ul>
          <li>Swap to InsightFace with ArcFace weights and raise the embedding size from 128 to 512. The pipeline doesn’t care about the size.</li>
          <li>Detect with RetinaFace or SCRFD, which find faces down to about 20 pixels, and stop downscaling photos to 800 px.</li>
          <li>Keep the model weights on a persistent disk so a redeploy doesn’t mean a 20-second cold start.</li>
          <li>Move ingest to a background worker so a 50,000-photo event doesn’t time out a request.</li>
        </ul>
      </Section>
    </CaseStudy>
  );
}
