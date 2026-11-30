import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const REGISTER = "https://www.tax.newmexico.gov/businesses/who-must-register-a-business/";
const OVERVIEW = "https://www.tax.newmexico.gov/businesses/gross-receipts-overview/";
const NEXUS = "https://www.tax.newmexico.gov/businesses/determining-nexus/";

await captureStep("nm", "04-sales-tax", [
  {
    n: 1,
    alt: "New Mexico Taxation and Revenue Department page on who must register a business with the sentence that there is no fee to register highlighted",
    caption:
      "Register with the Taxation and Revenue Department for a Business Tax Identification Number. There is no fee.",
    setup: async (page) => {
      await page.goto(REGISTER);
      await markText(
        page,
        "There is no fee to register or obtain a Business Tax Identification Number.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "New Mexico gross receipts overview page with the sentence that gross receipts tax is imposed on businesses highlighted",
    caption:
      "Gross receipts tax is imposed on your business. If you pass it on, state it separately on the invoice.",
    setup: async (page) => {
      await page.goto(OVERVIEW);
      await markText(
        page,
        "Gross receipts tax (GRT) is imposed on businesses, but it is common for a business to pass the GRT on to the purchaser.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 3,
    alt: "New Mexico determining nexus page with the $100,000 taxable gross receipts threshold highlighted",
    caption:
      "Sellers with no physical presence register once they reach $100,000 of taxable gross receipts in the previous calendar year.",
    setup: async (page) => {
      await page.goto(NEXUS);
      await markText(
        page,
        "total taxable gross receipts of at least one hundred thousand dollars ($100,000)",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
