import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// The Division of Taxation's own site (tax.ri.gov) shows a Cloudflare bot check to
// automated clients (checked 2026-11-27), so these shots use its registration page on ri.gov.
const BAR = "https://www.ri.gov/taxation/BAR/";

await captureStep("ri", "04-sales-tax", [
  {
    n: 1,
    alt: "RI Division of Taxation online registration page with Permit to make sales at retail highlighted",
    caption: "Use the Business Application and Registration form to apply for a permit to make sales at retail.",
    setup: async (page) => {
      await page.goto(BAR);
      await page.getByText("Permit to make sales at retail").first().waitFor({ timeout: 20000 });
      await markText(page, "Permit to make sales at retail");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "RI Division of Taxation online registration page with the sentence about which registration has a fee highlighted",
    caption: "The page says only the cigarette dealer's license has a fee, so the retail permit has none.",
    setup: async (page) => {
      await page.goto(BAR);
      await page.getByText("Only the registration for the cigarette").first().waitFor({ timeout: 20000 });
      await markText(page, "Only the registration for the cigarette dealer's license requires a fee.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
