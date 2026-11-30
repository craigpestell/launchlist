// Captured by hand on 2026-11-30 in the owner's own Chrome (see the new-guide
// skill, section 5), because the site blocks automated browsers. The images and
// manifest entries were added by hand; this script is kept for the selectors.
import { captureStep } from "../lib.mjs";

const URL = "https://tax.vermont.gov/business/sales-and-use-tax/getting-started";

await captureStep("vt", "04-sales-tax", [
  {
    n: 1,
    alt: "Vermont Department of Taxes sales and use tax getting started page with the sentence about registering for a Business Tax Account and license highlighted",
    caption:
      "Register for a Vermont Business Tax Account and license before you collect any tax. The Department of Taxes says registration is free.",
    setup: async (page) => {
      await page.goto(URL);
      await page
        .getByText(/must register for a Vermont Business Tax Account/)
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [page.getByText(/must register for a Vermont Business Tax Account/).first()],
  },
]);
