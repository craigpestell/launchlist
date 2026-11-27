import type { Locator } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const START = "https://tax.nv.gov/manage-a-business/start-run-a-business/";
const SALES = "https://tax.nv.gov/tax-types/sales-tax-use-tax/";

// Leaves room above the heading so the highlight is not clipped at the top edge.
async function scrollNearTop(target: Locator): Promise<void> {
  await target.evaluate((el) =>
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 140, behavior: "instant" }),
  );
}

await captureStep("nv", "04-sales-tax", [
  {
    n: 1,
    alt: "Nevada Department of Taxation Start / Run a Business page with the Step 3: Apply for Required Tax Permits heading and the My Nevada Tax link highlighted",
    caption: "Apply for your sales tax permit online at My Nevada Tax. You need your State Business License first.",
    setup: async (page) => {
      await page.goto(START);
      await scrollNearTop(page.getByRole("heading", { name: /Step 3: Apply for Required Tax Permits/i }).first());
    },
    highlight: (page) => [
      page.getByRole("heading", { name: /Step 3: Apply for Required Tax Permits/i }).first(),
      page.getByRole("link", { name: /My Nevada Tax/i }).first(),
    ],
  },
  {
    n: 2,
    alt: "Nevada Department of Taxation Business Registration Fees table with the sales tax permit per location row highlighted",
    caption: "The sales tax permit costs $15 per location (seen November 2026; confirm current fee).",
    setup: async (page) => {
      await page.goto(START);
      await scrollNearTop(page.getByRole("heading", { name: /Business Registration Fees/i }).first());
    },
    highlight: (page) => [page.getByRole("row", { name: /Sales tax permit per location/i }).first()],
  },
  {
    n: 3,
    alt: "Nevada Department of Taxation Sales Tax and Use Tax page with the Tax Rates section open and the 6.85% base rate sentence highlighted",
    caption: "The base state rate is 6.85%. Counties add their own taxes, so check the rate sheet for your county.",
    setup: async (page) => {
      await page.goto(SALES);
      // Rates sit in a collapsed accordion; open it only if it is closed.
      const toggle = page.getByRole("button", { name: /Tax Rates/i }).first();
      if ((await toggle.getAttribute("aria-expanded")) !== "true") await toggle.click();
      await page.getByText("Rate Sheets:").first().waitFor({ state: "visible" });
      await markText(page, "The base State Sales Tax rate in Nevada is 6.85%.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
