// Not captured: ky.gov sites answer automated browsers with 403 "Service unavailable"
// (checked 2026-11-27). Kept for a run from a normal browser session.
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
