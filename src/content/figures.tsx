import Image from "next/image";
import chatlySheets from "@/assets/shots/chatly-sheets.webp";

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
