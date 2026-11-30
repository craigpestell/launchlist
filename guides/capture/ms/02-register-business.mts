// Captured by hand on 2026-11-30 in the owner's own Chrome (see the new-guide
// skill, section 5), because the site blocks automated browsers. The images and
// manifest entries were added by hand; this script is kept for the selectors.
import { captureStep } from "../lib.mjs";

const ANNUAL_REPORTS = "https://www.sos.ms.gov/business-services/annual-reports";

await captureStep("ms", "02-register-business", [
  {
    n: 1,
    alt: "Mississippi Secretary of State Annual Reports page with the paragraph giving the January 1 to April 15 filing window highlighted",
    caption:
      "If you have an LLC, file its annual report online. The Secretary of State says it can be filed from January 1 and is due by April 15.",
    setup: async (page) => {
      await page.goto(ANNUAL_REPORTS);
      await page
        .getByText(/Under Mississippi law, all for profit corporations/)
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [page.getByText(/Under Mississippi law, all for profit corporations/).first()],
  },
]);
