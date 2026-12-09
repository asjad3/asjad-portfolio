import { Project } from "@/components/Project";
import {
  SheetsDrawing,
  SheetsShot,
} from "./figures";

export function Featured() {
  return (
    <>
      <Project
        id="ai-sheets"
        name="AI Sheets"
        actions={[
          { label: "Try AI Sheets", href: "https://chatly.ai/agent/sheets" },
          { label: "More about AI Sheets", href: "/work/ai-sheets" },
        ]}
        proof={<SheetsShot />}
        drawing={<SheetsDrawing />}
      >
        AI Sheets builds a spreadsheet from a single prompt, with
        formulas, pivot tables and charts across several sheets. I led it from the first prototype to
        launch. Early on we chose to license a spreadsheet engine instead of building our own, so the team
        could spend its time on the AI that writes the workbooks.
      </Project>
    </>
  );
}
