import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const SALES_TAX = "https://oklahoma.gov/tax/businesses/sales-use-tax.html";
const HUB = "https://oklahoma.gov/business/operate/licenses-and-permits.html";

await captureStep("ok", "04-sales-tax", [
  {
    n: 1,
    alt: "Oklahoma Tax Commission sales and use tax page with the sentence giving the 4.5% state rate highlighted",
    caption: "The state sales tax rate is 4.5%. County and city sales taxes are added on top.",
    setup: async (page) => {
      await page.goto(SALES_TAX);
      await markText(page, "Oklahoma sales tax is levied at 4.5% of the gross receipts");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Oklahoma Business Hub licenses and permits page with the sales tax permit cost of $20 plus a handling fee highlighted",
    caption: "Register through the Tax Commission's portal. The permit costs $20 plus a handling fee.",
    setup: async (page) => {
      await page.goto(HUB);
      await markText(page, "this step costs $20 plus a handling fee");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
