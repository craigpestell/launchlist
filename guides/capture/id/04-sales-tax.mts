import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const WHO = "https://tax.idaho.gov/taxes/sales-use/permits/who-needs-a-sellers-permit/";
const BASICS = "https://tax.idaho.gov/taxes/sales-use/online-guide/";

await captureStep("id", "04-sales-tax", [
  {
    n: 1,
    alt: "Idaho State Tax Commission Who Needs a Seller's Permit page with the sentence that applying is free highlighted",
    caption: "Check which seller's permit you need. Applying is free.",
    setup: async (page) => {
      await page.goto(WHO);
      await page.getByRole("heading", { name: /Who Needs a Seller/ }).first().waitFor({ timeout: 20000 });
      await markText(page, "Applying for any of these permits is free.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Idaho State Tax Commission sales and use tax basics guide with the 6% sales tax rate highlighted",
    caption: "Charge the 6% state sales tax, plus any local tax your city adds.",
    setup: async (page) => {
      await page.goto(BASICS);
      await page.getByRole("heading", { name: /Sales and Use Taxes/ }).first().waitFor({ timeout: 20000 });
      // "6%" is in its own <strong>, so this marks the paragraph that holds the sentence.
      await markText(page, "sales tax rate is 6%");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
