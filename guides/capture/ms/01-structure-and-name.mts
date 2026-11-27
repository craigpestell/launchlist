import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// The Secretary of State's HTML pages show a Cloudflare block to automated
// browsers (checked 2026-11-27), so this step is illustrated from the
// Department of Revenue's income tax FAQ instead.
const INCOME_FAQ = "https://www.dor.ms.gov/individual/individual-income-tax-frequently-asked-questions";

await captureStep("ms", "01-structure-and-name", [
  {
    n: 1,
    alt: "Mississippi Department of Revenue individual income tax FAQ with the answer on the income tax rate highlighted",
    caption:
      "Check how Mississippi taxes your profit. The first $10,000 of taxable income is exempt, and the rate on the rest is changing, so confirm it for your tax year.",
    setup: async (page) => {
      await page.goto(INCOME_FAQ);
      // Answers are collapsed until their question is clicked.
      await page.getByRole("button", { name: /At what rate does Mississippi tax my income/ }).first().click();
      await page.waitForTimeout(600);
      // The served text has a non-breaking space before "is taxed".
      await markText(
        page,
        "The first $10,000 of taxable income is exempt; and the remaining taxable income is taxed at 4.4%.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
