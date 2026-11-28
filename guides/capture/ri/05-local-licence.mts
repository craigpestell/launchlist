import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// www.sos.ri.gov is served through Cloudflare. It answered curl with no bot check
// (checked 2026-11-27), but a headless browser was not tried.
const MUNICIPAL =
  "https://www.sos.ri.gov/divisions/business-services/ri-trade-names/maintain-update-trade-name/municipal-registration";

await captureStep("ri", "05-local-licence", [
  {
    n: 1,
    alt: "RI Department of State Municipal Registration page with the sentence about contacting the city or town filing office highlighted",
    caption:
      "Check the Department of State's list of cities and towns that register every business, then ask your own.",
    setup: async (page) => {
      await page.goto(MUNICIPAL);
      await page.getByText("Contact the city/town filing office").first().waitFor({ timeout: 20000 });
      await markText(
        page,
        "Contact the city/town filing office to learn about your specific municipal requirements.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
