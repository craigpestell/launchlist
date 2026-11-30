// Not captured: maine.gov shows a block page (CloudFront 403) to automated browsers
// (checked 2026-11-27). Kept for a run from a normal browser session.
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
