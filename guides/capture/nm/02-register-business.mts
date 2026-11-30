import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// The filing portal itself (enterprise.sos.nm.gov) refuses automated requests
// (checked 2026-11-27), so this step shows the Secretary of State page that sends you there.
const BUSINESS_SERVICES = "https://www.sos.nm.gov/business-services/";

await captureStep("nm", "02-register-business", [
  {
    n: 1,
    alt: "New Mexico Secretary of State Business Services page with the notice that all business filings have moved online highlighted",
    caption:
      "File LLC articles of organization online. The Secretary of State no longer accepts paper filings.",
    setup: async (page) => {
      await page.goto(BUSINESS_SERVICES);
      await markText(page, "All business filings have moved to online process.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
