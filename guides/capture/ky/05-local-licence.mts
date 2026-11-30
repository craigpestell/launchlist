// Captured by hand on 2026-11-30 in the owner's own Chrome (see the new-guide
// skill, section 5), because the site blocks automated browsers. The images and
// manifest entries were added by hand; this script is kept for the selectors.
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const LOCAL = "https://onestop.ky.gov/start/Pages/localrequirements.aspx";

await captureStep("ky", "05-local-licence", [
  {
    n: 1,
    alt: "Kentucky Business One Stop local requirements page with the sentence about city and county business licenses and occupational taxes highlighted",
    caption: "Contact the city and county where your business is based about a local license and occupational tax.",
    setup: async (page) => {
      await page.goto(LOCAL);
      await markText(page, "Many cities and counties require a local business license and/or impose an occupational tax");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
