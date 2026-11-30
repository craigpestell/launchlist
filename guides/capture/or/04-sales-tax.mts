import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const SALES = "https://www.oregon.gov/dor/programs/businesses/Pages/sales-tax.aspx";
const CAT = "https://www.oregon.gov/dor/programs/businesses/Pages/corporate-activity-tax.aspx";

await captureStep("or", "04-sales-tax", [
  {
    n: 1,
    alt: "Oregon Department of Revenue sales tax page with the paragraph saying Oregon has no general sales tax highlighted",
    caption: "Read the Department of Revenue's statement that Oregon has no general sales tax, so there is no permit to get.",
    setup: async (page) => {
      await page.goto(SALES);
      // "doesn't have" is bold, so the sentence spans nodes and its paragraph is marked.
      await markText(page, "Oregon doesn't have a general sales or use/transaction tax.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Oregon Department of Revenue Corporate Activity Tax page with the $750,000 exclusion row highlighted",
    caption:
      "Open \"Who is subject to the CAT?\" on the Corporate Activity Tax page. A business with $750,000 or less of Oregon commercial activity is excluded.",
    setup: async (page) => {
      await page.goto(CAT);
      const button = page.getByRole("button", { name: /Who is subject to the CAT/i }).first();
      if (((await button.getAttribute("class")) ?? "").includes("collapsed")) {
        await button.click();
        await page.waitForTimeout(600);
      }
      await markText(page, "Business or unitary group with $750,000 or less of Oregon commercial activity");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
