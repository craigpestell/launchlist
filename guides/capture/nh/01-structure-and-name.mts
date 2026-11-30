// Captured by hand on 2026-11-30 in the owner's own Chrome (see the new-guide
// skill, section 5), because the site blocks automated browsers. The images and
// manifest entries were added by hand; this script is kept for the selectors.
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// The Secretary of State's site (sos.nh.gov) shows an Akamai "Access Denied" page
// to automated browsers (checked 2026-11-27), so these shots use the state's
// statute pages on gc.nh.gov, which load normally.
const LLC_FEES = "https://gc.nh.gov/rsa/html/XXVIII/304-C/304-C-191.htm";
const TRADE_NAME = "https://gc.nh.gov/rsa/html/XXXI/349/349-1.htm";

await captureStep("nh", "01-structure-and-name", [
  {
    n: 1,
    alt: "New Hampshire statute RSA 304-C:191 listing LLC fees with the $100 certificate of formation line highlighted",
    caption:
      "Compare the LLC route. State law sets the fee for a certificate of formation at $100, and the annual report at $100 a year.",
    setup: async (page) => {
      await page.goto(LLC_FEES);
      await markText(
        page,
        "(c) Upon the receipt for filing of a certificate of formation under RSA 304-C:31, a fee in the amount of $100.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "New Hampshire statute RSA 349:1 on trade names with the rule for sole proprietors highlighted",
    caption:
      "Read the trade name rule. A sole proprietor using any name other than their own must register it with the Secretary of State.",
    setup: async (page) => {
      await page.goto(TRADE_NAME);
      // Stops before the apostrophe in "proprietor's" so the match does not depend on its encoding.
      await markText(
        page,
        "Every sole proprietor doing business in this state under any name other than the sole proprietor",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
