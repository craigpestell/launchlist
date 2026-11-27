import type { Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// The Iowa Secretary of State site (sos.iowa.gov) shows a bot check to automated
// browsers (checked 2026-11-27), so these shots use the Department of Revenue page.
const START = "https://revenue.iowa.gov/taxes/file-my-taxes/business-taxes/starting-business";

// Accordion panels on revenue.iowa.gov are hidden until their button is clicked.
async function openPanel(page: Page, name: RegExp) {
  const button = page.getByRole("button", { name }).first();
  if ((await button.getAttribute("aria-expanded")) !== "true") await button.click();
}

await captureStep("ia", "01-structure-and-name", [
  {
    n: 1,
    alt: "Iowa Department of Revenue Starting a Business page with the FEIN question opened and the sole proprietor line highlighted",
    caption: "Read the Department of Revenue's starting a business page. It explains what a sole proprietor with no employees needs.",
    setup: async (page) => {
      await page.goto(START);
      await openPanel(page, /Does everyone need a Federal Employer Identification Number/);
      await markText(page, "You are a sole proprietor but do not have employees");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Iowa Department of Revenue Starting a Business page with the estimated income tax section opened and its first sentence highlighted",
    caption: "Iowa taxes your business profit on your own return, so plan for estimated income tax payments.",
    setup: async (page) => {
      await page.goto(START);
      await openPanel(page, /Be sure to pay estimated income taxes for yourself/);
      await markText(
        page,
        "If you are a sole proprietor or in a partnership, you need to pay your income taxes by making estimated tax payments.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
