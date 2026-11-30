import type { Locator } from "playwright";
import { captureStep } from "../lib.mjs";

// www.sos.ri.gov is served through Cloudflare. It answered curl with no bot check
// (checked 2026-11-27), but a headless browser was not tried.
const COSTS =
  "https://www.sos.ri.gov/divisions/business-services/business-basics/costs-and-fees";

async function scrollToLocator(target: Locator): Promise<void> {
  await target.evaluate((el) => {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 300,
      behavior: "instant",
    });
  });
}

await captureStep("ri", "01-structure-and-name", [
  {
    n: 1,
    alt: "RI Department of State Costs and Fees chart with the initial filing fee row highlighted",
    caption:
      "Compare the first filing fee: $20 for a sole proprietor's trade name, $150 for an LLC.",
    setup: async (page) => {
      await page.goto(COSTS);
      const row = page.getByRole("row", { name: /Initial RI Dept\. of State Filing Fee/i }).first();
      await row.waitFor({ timeout: 20000 });
      await scrollToLocator(row);
    },
    highlight: (page) => [
      page.getByRole("row", { name: /Initial RI Dept\. of State Filing Fee/i }).first(),
    ],
  },
  {
    n: 2,
    alt: "RI Department of State Costs and Fees chart with the minimum corporate tax row highlighted",
    caption:
      "Check the yearly cost. An LLC owes the $400 minimum tax every year and a sole proprietor does not.",
    setup: async (page) => {
      await page.goto(COSTS);
      const row = page.getByRole("row", { name: /Minimum Corporate Tax/i }).first();
      await row.waitFor({ timeout: 20000 });
      await scrollToLocator(row);
    },
    highlight: (page) => [page.getByRole("row", { name: /Minimum Corporate Tax/i }).first()],
  },
]);
