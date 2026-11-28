import type { Locator } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const TRADE = "https://cca.hawaii.gov/breg/registration/trade/";
const LLC_FEES = "https://cca.hawaii.gov/breg/registration/dllc/fees/";

// The fee table is long: bring the row into view before the shot.
async function scrollToLocator(target: Locator): Promise<void> {
  await target.evaluate((el) => {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 300,
      behavior: "instant",
    });
  });
}

await captureStep("hi", "02-register-business", [
  {
    n: 1,
    alt: "Hawaii Business Registration Division trade name page with the registration fee highlighted",
    caption:
      "Registering a trade name is optional. The fee is $50, plus a $1 State Archives fee.",
    setup: async (page) => {
      await page.goto(TRADE);
      await page
        .getByText("Filing fees are NOT REFUNDABLE")
        .first()
        .waitFor({ timeout: 20000 });
      await markText(
        page,
        "The fee for filing a Trade Name (Form T-1), Trademark (Form T-2), or Service Mark (Form T-3) Registration is $50.00.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Hawaii Business Registration Division LLC fee table with the Annual Report row highlighted",
    caption:
      "If you form an LLC, note the annual report. The fee table lists $15.",
    setup: async (page) => {
      await page.goto(LLC_FEES);
      const row = page
        .getByRole("row")
        .filter({ hasText: /Annual Report/ })
        .first();
      await row.waitFor({ timeout: 20000 });
      await scrollToLocator(row);
    },
    highlight: (page) => [
      page.getByRole("row").filter({ hasText: /Annual Report/ }).first(),
    ],
  },
]);
