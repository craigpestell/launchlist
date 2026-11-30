import type { Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const SALES = "https://tax.alaska.gov/programs/programs/index.aspx?10002";
const ARSSTC = "https://arsstc.org/business-sellers/";

// The ARSSTC seller sections sit in collapsed toggles.
async function openToggle(page: Page, name: string): Promise<void> {
  const title = page.locator("h5.et_pb_toggle_title", { hasText: name }).first();
  await title.click();
  await page.waitForTimeout(600);
}

await captureStep("ak", "04-sales-tax", [
  {
    n: 1,
    alt: "Alaska Department of Revenue sales and use tax page with the statement that the state has no sales and use tax but some local jurisdictions do highlighted",
    caption:
      "The Department of Revenue confirms Alaska has no state sales tax, but some cities and boroughs charge their own.",
    setup: async (page) => {
      await page.goto(SALES);
      await page.getByText(/does not have a sales and use tax/).first().waitFor({ timeout: 20000 });
      await markText(page, "The State of Alaska currently does not have a sales and use tax; however, some local jurisdictions impose local sales taxes.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Alaska Remote Seller Sales Tax Commission business sellers page with the $100,000 statewide threshold highlighted",
    caption:
      "The Remote Seller Sales Tax Commission says sellers with $100,000 in gross sales into Alaska must register and collect for its members.",
    setup: async (page) => {
      await page.goto(ARSSTC);
      await page.getByText(/statewide threshold of \$100,000/).first().waitFor({ timeout: 20000 });
      await markText(page, "statewide threshold of $100,000 gross sales");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 3,
    alt: "Alaska Remote Seller Sales Tax Commission page with the Alaskan-Based Sellers section open and the resale certificate sentence highlighted",
    caption:
      "Open \"Alaskan-Based Sellers\". A seller outside any taxing area can apply to the Commission for a resale certificate.",
    setup: async (page) => {
      await page.goto(ARSSTC);
      await page.getByText("Alaskan-Based Sellers").first().waitFor({ timeout: 20000 });
      await openToggle(page, "Alaskan-Based Sellers");
      await markText(page, "may apply for a resale/wholesale certificate through the Commission.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
