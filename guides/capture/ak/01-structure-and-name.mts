import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// commerce.alaska.gov (Division of Corporations) shows a bot check to automated
// tools (checked 2026-11-30), so this shot uses the Department of Revenue's page.
const INCOME = "https://tax.alaska.gov/programs/programs/index.aspx?10001";

await captureStep("ak", "01-structure-and-name", [
  {
    n: 1,
    alt: "Alaska Department of Revenue personal income tax page with the statement that Alaska does not have an individual income tax highlighted",
    caption:
      "The Department of Revenue confirms Alaska does not have an individual income tax, so your business profit has no state income tax.",
    setup: async (page) => {
      await page.goto(INCOME);
      await page.getByText(/does not have an individual income tax/).first().waitFor({ timeout: 20000 });
      await markText(page, "The State of Alaska currently does not have an individual income tax");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
