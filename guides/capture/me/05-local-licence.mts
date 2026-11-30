// Captured by hand on 2026-11-30 in the owner's own Chrome (see the new-guide
// skill, section 5), because the site blocks automated browsers. The images and
// manifest entries were added by hand; this script is kept for the selectors.
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const STARTING = "https://www.maine.gov/portal/business/starting.html";

await captureStep("me", "05-local-licence", [
  {
    n: 1,
    alt: "Maine.gov starting a business page with the sentence about state, city or town permits outlined",
    caption:
      "Maine's business portal says state, city or town permits or licenses may apply, and points to Business Answers to find them.",
    setup: async (page) => {
      await page.goto(STARTING);
      await markText(
        page,
        "However, there may be state, city, or town permits or licenses that are required to operate your business.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
