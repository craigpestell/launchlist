// Not captured: sos.ms.gov shows a bot check to automated browsers
// (checked 2026-11-27). Kept for a run from a normal browser session.
import type { Locator, Page } from "playwright";
import { captureStep } from "../lib.mjs";

// The page text could not be read with curl, so these selectors go by heading
// and have not been checked against the live page.
const ANNUAL_REPORTS = "https://www.sos.ms.gov/business-services/annual-reports";

function mainHeading(page: Page): Locator {
  return page.getByRole("heading", { name: /Annual Reports/i }).first();
}

await captureStep("ms", "02-register-business", [
  {
    n: 1,
    alt: "Mississippi Secretary of State Annual Reports page with the page heading highlighted",
    caption:
      "If you have an LLC, check the Secretary of State's Annual Reports page for the due date. A Mississippi LLC's report is listed at $0.",
    setup: async (page) => {
      await page.goto(ANNUAL_REPORTS);
      const top = await mainHeading(page).evaluate((el) => el.getBoundingClientRect().top + window.scrollY - 140);
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);
    },
    highlight: (page) => [mainHeading(page)],
  },
]);
