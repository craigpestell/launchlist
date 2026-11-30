import type { Locator } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const SALES = "https://dor.sd.gov/businesses/taxes/sales-use-tax/";
const MUNICIPAL = "https://dor.sd.gov/businesses/taxes/municipal-tax/";

// The capture library does not scroll, so bring the target into view.
async function scrollToLocator(target: Locator): Promise<void> {
  await target.evaluate((el) => {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 300,
      behavior: "instant",
    });
  });
}

await captureStep("sd", "04-sales-tax", [
  {
    n: 1,
    alt: "South Dakota Department of Revenue sales and use tax page with the 4.2% state rate highlighted",
    caption: "Check the state rate at the top of the Department of Revenue's sales and use tax page.",
    setup: async (page) => {
      await page.goto(SALES);
      await markText(page, "The state sales and use tax rate is 4.2%.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "South Dakota Department of Revenue sales and use tax page with the How To Get A License section highlighted",
    caption:
      "Under How To Get A License, open the Tax License Application to apply online.",
    setup: async (page) => {
      await page.goto(SALES);
      await markText(
        page,
        "Register for a South Dakota sales tax license using the online Tax License Application.",
      );
      await scrollToLocator(page.locator("[data-guide-mark]").first());
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 3,
    alt: "South Dakota Department of Revenue municipal tax page with the county sales tax starting January 1, 2027 highlighted",
    caption:
      "Note the local taxes: (1) county sales tax from January 1, 2027 and (2) municipal sales tax, generally 1% to 2%.",
    setup: async (page) => {
      await page.goto(MUNICIPAL);
      await markText(page, "The rate is no greater than 0.5%.");
      await markText(page, "The rate of tax is generally between 1% to 2%.");
      await scrollToLocator(page.locator("[data-guide-mark]").first());
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
