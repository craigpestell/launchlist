// Captured by hand on 2026-11-30 in the owner's own Chrome (see the new-guide
// skill, section 5), because the site blocks automated browsers. The images and
// manifest entries were added by hand; this script is kept for the selectors.
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const RATE = "https://revenue.louisiana.gov/businesses/general-sales-and-use-taxes/general-sales-use-tax/";
const REGISTER = "https://revenue.louisiana.gov/businesses/general-resources/business-registration/";

await captureStep("la", "04-sales-tax", [
  {
    n: 1,
    alt: "Louisiana Department of Revenue general sales and use tax page with the sentence giving the 5% state rate highlighted",
    caption: "Check the state sales tax rate with the Department of Revenue. Parish and city taxes are added on top.",
    setup: async (page) => {
      await page.goto(RATE);
      await markText(page, "The state sales tax rate is 5%.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Louisiana Department of Revenue starting a business page with the Access LaTAP link highlighted",
    caption: "Register for your sales tax account online through LaTAP.",
    setup: async (page) => {
      await page.goto(REGISTER);
    },
    highlight: (page) => [page.getByRole("link", { name: /Access LaTAP/i }).first()],
  },
]);
