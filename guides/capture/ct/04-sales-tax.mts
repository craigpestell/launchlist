import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const SALES_TAX = "https://portal.ct.gov/drs/sales-tax/tax-information";

await captureStep("ct", "04-sales-tax", [
  {
    n: 1,
    alt: "Connecticut Department of Revenue Services sales tax page with the $100 registration fee sentence highlighted",
    caption:
      "Register through myconneCT. The Sales and Use Tax Permit costs $100.",
    setup: async (page) => {
      await page.goto(SALES_TAX);
      await markText(
        page,
        "There is a $100 fee for registering to collect sales and use tax.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Connecticut Department of Revenue Services sales tax page with the sentence saying there are no local sales taxes highlighted",
    caption:
      "The state rate is 6.35% on most goods, with no local sales taxes on top.",
    setup: async (page) => {
      await page.goto(SALES_TAX);
      await markText(
        page,
        "There are no additional sales taxes imposed by local jurisdictions in Connecticut.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
