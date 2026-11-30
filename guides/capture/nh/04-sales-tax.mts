// Captured by hand on 2026-11-30 in the owner's own Chrome (see the new-guide
// skill, section 5), because the site blocks automated browsers. The images and
// manifest entries were added by hand; this script is kept for the selectors.
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// The Department of Revenue Administration's site (revenue.nh.gov) shows an Akamai
// "Access Denied" page to automated browsers (checked 2026-11-27), so these shots
// use the state's statute pages on gc.nh.gov, which load normally.
const BPT = "https://gc.nh.gov/rsa/html/V/77-A/77-A-2.htm";
const BET = "https://gc.nh.gov/rsa/html/V/77-E/77-E-2.htm";

await captureStep("nh", "04-sales-tax", [
  {
    n: 1,
    alt: "New Hampshire statute RSA 77-A:2 on the business profits tax with the 7.5 percent rate sentence highlighted",
    caption:
      "New Hampshire has no sales tax. Read the business profits tax rate it charges instead, which is 7.5% of taxable business profits.",
    setup: async (page) => {
      await page.goto(BPT);
      await markText(
        page,
        "III. For all taxable periods ending on or after December 31, 2023, a tax is imposed at the rate of 7.5 percent upon the taxable business profits of every business organization.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "New Hampshire statute RSA 77-E:2 on the business enterprise tax with the 0.55 percent rate sentence highlighted",
    caption: "Read the business enterprise tax rate too. It is 0.55% of the enterprise value tax base.",
    setup: async (page) => {
      await page.goto(BET);
      await markText(
        page,
        "II. For all taxable periods ending on or after December 31, 2022, a tax is imposed at the rate of 0.55 percent upon the taxable enterprise value tax base of every business enterprise.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
