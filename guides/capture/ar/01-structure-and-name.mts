import type { Locator } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const FAQ =
  "https://www.sos.arkansas.gov/business-commercial-services-bcs/frequently-asked-questions-faqs/corporations-faqs";
const LLC_FEES =
  "https://www.sos.arkansas.gov/business-commercial-services-bcs/forms-fees/llc";

// Bring the row into view before the shot: the page opens on a tall banner.
async function scrollToLocator(target: Locator): Promise<void> {
  await target.evaluate((el) => {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 300,
      behavior: "instant",
    });
  });
}

await captureStep("ar", "01-structure-and-name", [
  {
    n: 1,
    alt: "Arkansas Secretary of State corporations FAQ with the definition of a sole proprietorship highlighted",
    caption:
      "Read how the Secretary of State describes a sole proprietorship. Nothing is filed with the state to start one.",
    setup: async (page) => {
      await page.goto(FAQ);
      await markText(
        page,
        "A business with a single owner with no formal or separate form of business structure is known as a sole proprietorship.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Arkansas Secretary of State LLC forms and fees table with the Certificate of Organization row highlighted",
    caption:
      "Compare the LLC route. The Certificate of Organization costs $45 online or $50 on paper.",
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
    ],
  },
]);
