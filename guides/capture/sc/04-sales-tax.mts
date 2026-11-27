import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const LICENSE = "https://dor.sc.gov/businesses/apply-business-tax-account/licensing-retail-license";
const SALES = "https://dor.sc.gov/tax/sales";
const REMOTE = "https://dor.sc.gov/remotesellers";

await captureStep("sc", "04-sales-tax", [
  {
    n: 1,
    alt: "SCDOR licensing page with the Retail License fee of $50 highlighted in the license table",
    caption: "The Retail License costs $50 per location (seen November 2026; confirm current fee).",
    setup: async (page) => {
      await page.goto(LICENSE);
      await markText(page, "($50 non-refundable fee)");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "SCDOR licensing page with the Business Tax Application on MyDORWAY link highlighted",
    caption: "Apply with the Business Tax Application on MyDORWAY.",
    setup: async (page) => {
      await page.goto(LICENSE);
      await page
        .getByRole("link", { name: /Business Tax Application on MyDORWAY/i })
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [page.getByRole("link", { name: /Business Tax Application on MyDORWAY/i }).first()],
  },
  {
    n: 3,
    alt: "SCDOR Sales Tax page with the sentence giving the 6% statewide rate highlighted",
    caption: "The statewide rate is 6%. Counties can add local sales taxes on top.",
    setup: async (page) => {
      await page.goto(SALES);
      await markText(page, "Use Tax rate is 6%.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 4,
    alt: "SCDOR remote sellers page with the $100,000 gross revenue threshold highlighted",
    caption: "Sellers outside South Carolina need a Retail License once sales into the state exceed $100,000.",
    setup: async (page) => {
      await page.goto(REMOTE);
      await markText(page, "A seller whose gross revenue exceeds $100,000,");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
