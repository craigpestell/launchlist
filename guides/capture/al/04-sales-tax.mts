import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const RATES = "https://www.revenue.alabama.gov/sales-use/state-sales-use-tax-rates/";
const SALES_TAX = "https://www.revenue.alabama.gov/sales-use/sales-tax/";

await captureStep("al", "04-sales-tax", [
  {
    n: 1,
    alt: "Alabama Department of Revenue state sales and use tax rates page with the general 4% rate highlighted",
    caption: "Note the state rate of 4%. City and county sales taxes are added on top.",
    setup: async (page) => {
      await page.goto(RATES);
      await page
        .getByText(/General:\s+4%/)
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [page.getByText(/General:\s+4%/).first()],
  },
  {
    n: 2,
    alt: "Alabama Department of Revenue sales tax page with the sentence that returns are due by the 20th of the following month highlighted",
    caption: "File your return by the 20th of the month after each month's sales.",
    setup: async (page) => {
      await page.goto(SALES_TAX);
      await markText(
        page,
        "Sales tax is due monthly, with returns and remittances to be filed on or before the 20th day of the month",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
