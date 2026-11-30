// Captured by hand on 2026-11-30 in the owner's own Chrome (see the new-guide
// skill, section 5), because the site blocks automated browsers. The images and
// manifest entries were added by hand; this script is kept for the selectors.
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const TRADE_NAME =
  "https://www.maine.gov/sos/corporations-commissions/business-resources-and-information/trade-name-protection";
const ANNUAL_REPORT = "https://www.maine.gov/sos/corporations-commissions/filing-an-annual-report";

await captureStep("me", "02-register-business", [
  {
    n: 1,
    alt: "Maine Secretary of State trade name page with the paragraph about filing with the municipal clerk outlined",
    caption:
      "The Secretary of State says a sole proprietor's trade name is filed with the municipal clerk where the business is located, not with the state.",
    setup: async (page) => {
      await page.goto(TRADE_NAME);
      // The sentence has bold words inside it, so the paragraph holding it is marked.
      await markText(page, "you are required by Maine law to file with the municipal clerk where your business is located");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Maine Secretary of State annual report page with the June 1st filing deadline outlined",
    caption: "If you formed an LLC, its annual report is due by June 1 each year.",
    setup: async (page) => {
      await page.goto(ANNUAL_REPORT);
      await markText(page, "legal filing deadline is June 1st.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
