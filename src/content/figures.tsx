import Image from "next/image";
import chatlySheets from "@/assets/shots/chatly-sheets.webp";
import galleristShot from "@/assets/shots/gallerist.webp";
import sheetsPlate from "@/assets/plates/sheets.webp";
import galleristPlate from "@/assets/plates/gallerist.webp";
import { Living } from "@/components/Living";

// Figures shared by the home page and the project pages.

const half = "(max-width: 960px) 100vw, 50vw";

export function SheetsShot() {
  return (
    <figure className="frame">
      <div className="shot">
        <Image src={chatlySheets} alt="The AI Sheets page: a prompt box in Sheets mode above a grid of workbook templates." sizes={half} />
      </div>
      <figcaption>
        <a className="link" href="https://chatly.ai/agent/sheets">
          chatly.ai/agent/sheets
        </a>
      </figcaption>
    </figure>
  );
}

export function SheetsDrawing() {
  return (
    <Living still={sheetsPlate} alt="Pencil drawing of a one-line prompt above an exploded stack of spreadsheet layers and a bar chart." sizes={half} />
  );
}

export function GalleristShot() {
  return (
    <figure className="frame">
      <div className="shot">
        <Image src={galleristShot} alt="The Gallerist editor: slide layouts on the left, the slide in the middle, colour, finish and type options on the right." sizes={half} />
      </div>
      <figcaption>
        <a className="link" href="https://galleristapp.vercel.app">galleristapp.vercel.app</a>
      </figcaption>
    </figure>
  );
}

export function GalleristDrawing() {
  return (
    <Living still={galleristPlate} alt="Pencil drawing of seven empty frames hung together on a gallery wall, with a visitor for scale." sizes={half} />
  );
}
