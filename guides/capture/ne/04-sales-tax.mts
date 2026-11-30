import type { Locator } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const RATE = "https://revenue.nebraska.gov/businesses/sales-and-use-tax";
const START =
  "https://revenue.nebraska.gov/businesses/starting-business-nebraska";

// The capture library does not scroll, so bring the target into view.
async function scrollToLocator(target: Locator): Promise<void> {
  await target.evaluate((el) => {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 300,
      behavior: "instant",
    });
  });
}

await captureStep("ne", "04-sales-tax", [
  {
    n: 1,
    alt: "Nebraska Department of Revenue sales and use tax page with the 5.5% state rate highlighted",
    caption:
      "Check the state rate on the Department of Revenue's sales and use tax page. Local rates are listed below it.",
    setup: async (page) => {
      await page.goto(RATE);
      await scrollToLocator(
        page.getByText(/The Nebraska state sales and use tax rate is 5\.5%/).first(),
      );
    },
    highlight: (page) => [
      page.getByText(/The Nebraska state sales and use tax rate is 5\.5%/).first(),
    ],
  },
  {
    n: 2,
    alt: "Nebraska Department of Revenue starting a business page with the sentence about being issued a Sales Tax Permit highlighted",
    caption:
      "Read how to register. You apply online or with Form 20, and the Department issues your Sales Tax Permit.",
    setup: async (page) => {
      await page.goto(START);
      await markText(
        page,
        "If you indicate that you will be collecting sales tax, you will be issued a Sales Tax Permit.",
      );
      await scrollToLocator(page.locator("[data-guide-mark]").first());
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
