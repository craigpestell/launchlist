// Not captured: maine.gov shows a block page (CloudFront 403) to automated browsers
// (checked 2026-11-27). Kept for a run from a normal browser session.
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
