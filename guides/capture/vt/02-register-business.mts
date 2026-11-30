// Captured by hand on 2026-11-30 in the owner's own Chrome (see the new-guide
// skill, section 5), because the site blocks automated browsers. The images and
// manifest entries were added by hand; this script is kept for the selectors.
import { captureStep } from "../lib.mjs";

const URL = "https://sos.vermont.gov/business-services/business-filings/assumed-name/";

await captureStep("vt", "02-register-business", [
  {
    n: 1,
    alt: "Vermont Secretary of State Assumed Name Registration page with the line about sole proprietors using a name other than their own highlighted",
    caption:
      "A sole proprietor doing business under a name other than their own registers it as an assumed business name with the Secretary of State.",
    setup: async (page) => {
      await page.goto(URL);
      await page
        .getByText(/a Sole Proprietor seeking to do business as/)
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [page.getByText(/a Sole Proprietor seeking to do business as/).first()],
  },
]);
