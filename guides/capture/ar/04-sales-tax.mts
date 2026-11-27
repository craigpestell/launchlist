// dfa.arkansas.gov is served through Cloudflare. Plain requests worked on 2026-11-27,
// but an automated browser was not tried. If it shows a bot check, run this from a
// normal browser session.
import type { Locator } from "playwright";
import { captureStep } from "../lib.mjs";

const REGISTER =
  "https://www.dfa.arkansas.gov/office/taxes/excise-tax-administration/sales-use-tax/register-for-a-tax-account/";
const RATES =
  "https://www.dfa.arkansas.gov/office/taxes/excise-tax-administration/sales-use-tax/sales-use-tax-rates/state-sales-use-tax-rates/";

// Bring the row into view before the shot: the page opens on a tall banner.
async function scrollToLocator(target: Locator): Promise<void> {
  await target.evaluate((el) => {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 300,
      behavior: "instant",
    });
  });
}

await captureStep("ar", "04-sales-tax", [
  {
    n: 1,
    alt: "Arkansas DFA register for a tax account page with the apply link and the $50 permit fee highlighted",
    caption:
      "Apply for your sales tax permit through ATAP. The permit fee is $50, paid when you submit.",
    setup: async (page) => {
      await page.goto(REGISTER);
      await scrollToLocator(page.getByText(/sales tax permit fee/).first());
    },
    highlight: (page) => [
      page.getByRole("link", { name: /Click Here to Apply Now/ }).first(),
      page.getByText(/sales tax permit fee/).first(),
    ],
  },
  {
    n: 2,
    alt: "Arkansas DFA state sales and use tax rates table with the 6.5% state rate row highlighted",
    caption:
      "Check the state rate of 6.5%. City and county rates are added on top.",
    setup: async (page) => {
      await page.goto(RATES);
      await scrollToLocator(
        page.getByRole("row", { name: /State Sales and Use Tax/ }).first(),
      );
    },
    highlight: (page) => [
      page.getByRole("row", { name: /State Sales and Use Tax/ }).first(),
    ],
  },
]);
