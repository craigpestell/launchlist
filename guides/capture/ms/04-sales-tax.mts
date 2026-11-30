import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const SALES_TAX = "https://www.dor.ms.gov/business/sales-use-tax/mississippi-sales-and-use-taxes";
const REGISTRATION =
  "https://www.dor.ms.gov/business/sales-use-tax/registration-information-sales-and-use-tax-applicants";
const REPORTING = "https://www.dor.ms.gov/business/sales-use-tax/reporting-requirements";

await captureStep("ms", "04-sales-tax", [
  {
    n: 1,
    alt: "Mississippi Department of Revenue sales and use taxes page with the sentence requiring a permit before doing business highlighted",
    caption: "Get a sales tax permit from the Department of Revenue before you sell. The state rate is 7%.",
    setup: async (page) => {
      await page.goto(SALES_TAX);
      await markText(
        page,
        "Before engaging in any business in Mississippi subject to sales tax, a permit or registration license is required from the Department of Revenue.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Mississippi Department of Revenue registration page with the sentence asking applicants to allow two weeks highlighted",
    caption: "Register online through TAP. Your permit comes by mail, so allow two weeks.",
    setup: async (page) => {
      await page.goto(REGISTRATION);
      await markText(page, "Please allow two weeks to receive this information.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 3,
    alt: "Mississippi Department of Revenue reporting requirements page with the sentence on the 20th day due date highlighted",
    caption: "File each return by the 20th of the month after the reporting period.",
    setup: async (page) => {
      await page.goto(REPORTING);
      await markText(page, "Returns are due on or before the 20th day following the end of the reporting period.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
