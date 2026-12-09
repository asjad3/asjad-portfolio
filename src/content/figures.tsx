import Image from "next/image";
import chatlySheets from "@/assets/shots/chatly-sheets.webp";
import sheetsPlate from "@/assets/plates/sheets.webp";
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
