// Not captured: tax.colorado.gov shows a bot check to automated browsers
// (checked 2026-11-27). Kept for a run from a normal browser session.
import { captureStep } from "../lib.mjs";

const LICENSE = "https://tax.colorado.gov/standard-retail-license";
const REMOTE = "https://tax.colorado.gov/out-of-state-businesses";

await captureStep("co", "04-sales-tax", [
  {
    n: 1,
    alt: "Colorado Department of Revenue standard retail license page with the $50 deposit for new accounts highlighted",
    caption:
      "Apply for your sales tax license. It costs $16 or less, plus a $50 deposit that is refunded later.",
    setup: async (page) => {
      await page.goto(LICENSE);
      await page
        .getByText(/\$50 deposit must be remitted/)
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [page.getByText(/\$50 deposit must be remitted/).first()],
  },
  {
    n: 2,
    alt: "Colorado Department of Revenue out-of-state businesses page with the $100,000 retail sales threshold highlighted",
    caption:
      "Sellers outside Colorado need a license once their Colorado retail sales pass $100,000 in a year.",
    setup: async (page) => {
      await page.goto(REMOTE);
      await page
        .getByText(/\$100,000/)
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [page.getByText(/\$100,000/).first()],
  },
]);
