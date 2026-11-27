import type { Locator } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const FAQ =
  "https://www.sos.arkansas.gov/business-commercial-services-bcs/frequently-asked-questions-faqs/corporations-faqs";
const LLC_FEES =
  "https://www.sos.arkansas.gov/business-commercial-services-bcs/forms-fees/llc";
const FRANCHISE =
  "https://www.sos.arkansas.gov/business-commercial-services-bcs/franchise-tax-report-forms/";

// Bring the row into view before the shot: the page opens on a tall banner.
async function scrollToLocator(target: Locator): Promise<void> {
  await target.evaluate((el) => {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 300,
      behavior: "instant",
    });
  });
}

await captureStep("ar", "02-register-business", [
  {
    n: 1,
    alt: "Arkansas Secretary of State corporations FAQ with the line about recording a business name with the county clerk highlighted",
    caption:
      "Record a sole proprietor's business name with your county clerk, not the Secretary of State.",
    setup: async (page) => {
      await page.goto(FAQ);
      await markText(
        page,
        "Recording the name of the business with your local county clerk",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Arkansas Secretary of State LLC forms and fees table with the Certificate of Organization and fictitious name rows highlighted",
    caption:
      "File the Certificate of Organization to form an LLC for $45 online. A fictitious name costs $22.50 online.",
    setup: async (page) => {
      await page.goto(LLC_FEES);
      await scrollToLocator(
        page
          .getByRole("row", { name: /Certificate of Organization for a Dom/ })
          .first(),
      );
    },
    highlight: (page) => [
      page
        .getByRole("row", { name: /Certificate of Organization for a Dom/ })
        .first(),
      page
        .getByRole("row", { name: /Application for Fictitious Name/ })
        .first(),
    ],
  },
  {
    n: 3,
    alt: "Arkansas Secretary of State franchise tax page with the Limited Liability Company row showing $150 highlighted",
    caption:
      "Pay the $150 LLC franchise tax to the Secretary of State by May 1 each year.",
    setup: async (page) => {
      await page.goto(FRANCHISE);
      await scrollToLocator(
        page.getByRole("row", { name: /Limited Liability Company/ }).first(),
      );
    },
    highlight: (page) => [
      page.getByRole("row", { name: /Limited Liability Company/ }).first(),
    ],
  },
]);
