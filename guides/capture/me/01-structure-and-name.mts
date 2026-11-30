// Captured by hand on 2026-11-30 in the owner's own Chrome (see the new-guide
// skill, section 5), because the site blocks automated browsers. The images and
// manifest entries were added by hand; this script is kept for the selectors.
import type { Locator } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const TYPES =
  "https://www.maine.gov/sos/corporations-commissions/information-about-entities/corporations-commissions/types-of-businesses";
const LLC_FORMS =
  "https://www.maine.gov/sos/corporations-commissions/i-need-a-business-form/limited-liability-company-forms";

async function scrollToLocator(target: Locator): Promise<void> {
  await target.evaluate((el) => {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 300,
      behavior: "instant",
    });
  });
}

await captureStep("me", "01-structure-and-name", [
  {
    n: 1,
    alt: "Maine Secretary of State types of businesses page with the sole proprietorship definition outlined",
    caption:
      "The Secretary of State lists a sole proprietorship among the business types that are not filed with its office.",
    setup: async (page) => {
      await page.goto(TYPES);
      await markText(page, "A business owned and controlled exclusively by one person.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Maine limited liability company forms table with the Certificate of Formation row outlined",
    caption:
      "An LLC files the Certificate of Formation, form MLLC-6. The fee shown is $175 (seen November 2026; confirm current fee).",
    setup: async (page) => {
      await page.goto(LLC_FORMS);
      await scrollToLocator(page.getByRole("row").filter({ hasText: "MLLC-6 (PDF)" }).first());
    },
    highlight: (page) => [page.getByRole("row").filter({ hasText: "MLLC-6 (PDF)" }).first()],
  },
]);
