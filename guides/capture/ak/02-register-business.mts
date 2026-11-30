import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// commerce.alaska.gov (Business Licensing and Corporations) shows a bot check to
// automated tools (checked 2026-11-30), so these shots use the statute and
// regulation pages on akleg.gov.
const LICENSE_FEE = "https://www.akleg.gov/basis/statutes.asp?media=print&secStart=43.70.030&secEnd=43.70.030";
const LLC_FEES = "https://www.akleg.gov/basis/aac.asp?media=print&secStart=3.16.065&secEnd=3.16.065";

await captureStep("ak", "02-register-business", [
  {
    n: 1,
    alt: "Alaska Statutes section 43.70.030 with the $50 a year business license fee highlighted",
    caption:
      "Alaska law sets the state business license fee at $50 a year. Every business needs one, including a sole proprietor.",
    setup: async (page) => {
      await page.goto(LICENSE_FEE);
      await page.getByText(/The fee for each business license/).first().waitFor({ timeout: 20000 });
      await markText(page, "The fee for each business license is $50 a year");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Alaska Administrative Code 3 AAC 16.065 with the $100 biennial report fee for a domestic limited liability company highlighted",
    caption:
      "An LLC files a biennial report every two years. The regulation sets the fee for an Alaska LLC at $100.",
    setup: async (page) => {
      await page.goto(LLC_FEES);
      await page.getByText(/biennial report/).first().waitFor({ timeout: 20000 });
      await markText(page, "The fee to file a biennial report for a domestic limited liability company is $100");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
