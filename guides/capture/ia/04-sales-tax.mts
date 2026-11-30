import type { Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const PERMIT = "https://revenue.iowa.gov/taxes/business-permit-registration";
const GUIDE = "https://revenue.iowa.gov/taxes/tax-guidance/sales-use-excise-tax/sales-use-tax-guide";

// Accordion panels on revenue.iowa.gov are hidden until their button is clicked.
async function openPanel(page: Page, name: RegExp) {
  const button = page.getByRole("button", { name }).first();
  if ((await button.getAttribute("aria-expanded")) !== "true") await button.click();
}

await captureStep("ia", "04-sales-tax", [
  {
    n: 1,
    alt: "Iowa Department of Revenue Business Permit Registration page with the online registration section opened and the Register Online link highlighted",
    caption: "Open Online Permit Business Registration and choose Register Online to apply through GovConnectIowa.",
    setup: async (page) => {
      await page.goto(PERMIT);
      await openPanel(page, /Online Permit Business Registration/);
      await markText(page, "Most permits are free of charge.");
    },
    highlight: (page) => [
      page.locator("[data-guide-mark]"),
      page.getByRole("link", { name: /Register Online/ }).first(),
    ],
  },
  {
    n: 2,
    alt: "Iowa Sales and Use Tax Guide with the sentence giving the 6% rate and the 1% local option sales tax highlighted",
    caption: "The state rate is 6%, and most places add a 1% local option sales tax.",
    setup: async (page) => {
      await page.goto(GUIDE);
      await markText(
        page,
        "The rate for both is 6%, though an additional 1% applies to most sales subject to sales tax, as many jurisdictions impose a local option sales tax.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
