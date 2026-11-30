// Captured by hand on 2026-11-30 in the owner's own Chrome (see the new-guide
// skill, section 5), because the site blocks automated browsers. The images and
// manifest entries were added by hand; this script is kept for the selectors.
import { captureStep } from "../lib.mjs";

const RATES = "https://www.maine.gov/revenue/taxes/sales-use-service-provider-tax/rates-due-dates";

await captureStep("me", "04-sales-tax", [
  {
    n: 1,
    alt: "Maine Revenue Services rates table with the General Sales row at 5.5% outlined",
    caption:
      "Maine Revenue Services lists the general sales tax rate as 5.5% (seen November 2026; confirm current rate).",
    setup: async (page) => {
      await page.goto(RATES);
      await page.getByRole("heading", { name: "Rates" }).first().waitFor({ timeout: 20000 });
    },
    highlight: (page) => [page.getByRole("row").filter({ hasText: "General Sales" }).first()],
  },
]);
