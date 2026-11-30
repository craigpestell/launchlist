import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const SALES = "https://tax.utah.gov/business/sales-tax/sales/";
const REMOTE = "https://tax.utah.gov/business/sales-tax/other-sales-tax/out-of-state-remote-sellers/";

await captureStep("ut", "04-sales-tax", [
  {
    n: 1,
    alt: "Utah State Tax Commission sales and use tax page with the Taxpayer Access Point application line highlighted",
    caption: "Apply for your sales tax license through Taxpayer Access Point.",
    setup: async (page) => {
      await page.goto(SALES);
      await markText(page, "You can apply for this tax account on our Taxpayer Access Point");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Utah State Tax Commission remote sellers page with the $100,000 gross revenue threshold highlighted",
    caption: "Sellers outside Utah must collect once sales into Utah pass $100,000 in gross revenue.",
    setup: async (page) => {
      await page.goto(REMOTE);
      await markText(page, "receives a gross revenue of more than $100,000");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
