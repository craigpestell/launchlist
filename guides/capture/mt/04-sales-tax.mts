import type { Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const SALES = "https://revenue.mt.gov/taxes/general-sales-tax";
const RESORT = "https://revenue.mt.gov/taxes/miscellaneous/local-resort-tax";

// revenue.mt.gov loads a cookie consent box. Keep only the necessary cookies so it
// doesn't cover the page.
async function closeCookieBox(page: Page): Promise<void> {
  await page
    .locator('#cc-main [data-role="necessary"]')
    .first()
    .click({ timeout: 5_000 })
    .catch(() => {});
}

// The guidance sections sit in collapsed accordion panels.
async function openPanel(page: Page, name: RegExp): Promise<void> {
  const button = page.getByRole("button", { name }).first();
  if (((await button.getAttribute("class")) ?? "").includes("collapsed")) {
    await button.click();
    await page.waitForTimeout(600);
  }
}

await captureStep("mt", "04-sales-tax", [
  {
    n: 1,
    alt: "Montana Department of Revenue sales tax guidance page with the statement that Montana does not have a general-use sales tax highlighted",
    caption:
      "The Department of Revenue confirms Montana does not have a general-use sales tax. There is no permit to apply for.",
    setup: async (page) => {
      await page.goto(SALES);
      await closeCookieBox(page);
      await markText(page, "does not have a general-use sales tax");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Montana Department of Revenue sales tax guidance page with the Businesses Purchasing Goods for Resale section open and the instruction not to file the form highlighted",
    caption:
      "Open \"Businesses Purchasing Goods for Resale\" to find the Montana Business Registry Resale Certificate. Give it to your supplier, not the Department of Revenue.",
    setup: async (page) => {
      await page.goto(SALES);
      await closeCookieBox(page);
      await openPanel(page, /Businesses Purchasing Goods for Resale/i);
      await markText(page, "Do not file this form with the Department of Revenue.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 3,
    alt: "Montana Department of Revenue local resort tax page with the sentence saying the resort tax is a sales tax highlighted",
    caption:
      "Check the Department of Revenue's resort tax page to see whether your town or area charges a local resort tax.",
    setup: async (page) => {
      await page.goto(RESORT);
      await closeCookieBox(page);
      await markText(page, "The resort tax is a sales tax that applies to:");
      await page.locator("[data-guide-mark]").first().evaluate((el) => { window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 300, behavior: "instant" }); });
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
