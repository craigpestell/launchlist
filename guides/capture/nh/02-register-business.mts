// Captured by hand on 2026-11-30 in the owner's own Chrome (see the new-guide
// skill, section 5), because the site blocks automated browsers. The images and
// manifest entries were added by hand; this script is kept for the selectors.
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// The Secretary of State's sites (sos.nh.gov, quickstart.sos.nh.gov) show an Akamai
// "Access Denied" page to automated browsers (checked 2026-11-27), so these shots
// use the state's statute pages on gc.nh.gov, which load normally.
const TRADE_NAME_FEES = "https://gc.nh.gov/rsa/html/XXXI/349/349-7.htm";
const ANNUAL_REPORT = "https://gc.nh.gov/rsa/html/XXVIII/304-C/304-C-194.htm";

await captureStep("nh", "02-register-business", [
  {
    n: 1,
    alt: "New Hampshire statute RSA 349:7 on trade name fees with the $50 registration fee sentence highlighted",
    caption:
      "Check the trade name fee in state law. Registering a trade name with the Secretary of State costs $50, and renewal costs $50.",
    setup: async (page) => {
      await page.goto(TRADE_NAME_FEES);
      await markText(
        page,
        "There shall be paid to the secretary of state for filing of registration and issuance of certificate of registration a fee of $50.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "New Hampshire statute RSA 304-C:194 on LLC annual reports with the January 1 to April 1 filing window highlighted",
    caption:
      "If you form an LLC, note the annual report window. The first report is due between January 1 and April 1 of the year after you form it.",
    setup: async (page) => {
      await page.goto(ANNUAL_REPORT);
      await markText(
        page,
        "the first annual report shall be delivered to the secretary of state between January 1 and April 1 of the year following the calendar year",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
