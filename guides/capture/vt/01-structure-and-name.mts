// Captured by hand on 2026-11-30 in the owner's own Chrome (see the new-guide
// skill, section 5), because the site blocks automated browsers. The images and
// manifest entries were added by hand; this script is kept for the selectors.
import { captureStep } from "../lib.mjs";

const URL = "https://sos.vermont.gov/business-services/business-filings/domestic-formation/llc/";

await captureStep("vt", "01-structure-and-name", [
  {
    n: 1,
    alt: "Vermont Secretary of State Limited Liability Company page with the paragraph on online filing times highlighted",
    caption:
      "If you want an LLC, file online. The Secretary of State says online filing normally takes less than 1 business day and costs no extra.",
    setup: async (page) => {
      await page.goto(URL);
      await page
        .getByText(/Online filing normally takes/)
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [page.getByText(/Online filing normally takes/).first()],
  },
]);
