import type { Locator } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const FEES = "https://sdsos.gov/general-information/filing-fees.aspx";
const NAME =
  "https://sosenterprise.sd.gov/BusinessServices/Business/NameAvailability.aspx";
const INCOME = "https://dor.sd.gov/individuals/taxes/";

// The capture library does not scroll, so bring the target into view.
async function scrollToLocator(target: Locator): Promise<void> {
  await target.evaluate((el) => {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 300,
      behavior: "instant",
    });
  });
}

await captureStep("sd", "01-structure-and-name", [
  {
    n: 1,
    alt: "South Dakota Secretary of State filing fees page with the Domestic Articles of Organization fees highlighted",
    caption:
      "Find Domestic Articles of Organization in the LLC section of the fee table: (1) the online fee and (2) the paper fee.",
    setup: async (page) => {
      await page.goto(FEES);
      await scrollToLocator(
        page.getByRole("row", { name: /Domestic Articles of Organization/ }).first(),
      );
    },
    highlight: (page) => {
      const row = page
        .getByRole("row", { name: /Domestic Articles of Organization/ })
        .first();
      return [
        row.locator("xpath=following-sibling::tr[1]"),
        row.locator("xpath=following-sibling::tr[2]"),
      ];
    },
  },
  {
    n: 2,
    alt: "South Dakota Secretary of State business name availability search page with the search form highlighted",
    caption: "Search your business name in the Secretary of State's name availability search.",
    setup: async (page) => {
      await page.goto(NAME);
      await page.locator("form").first().waitFor({ timeout: 20000 });
    },
    highlight: (page) => [page.locator("form input[type='text']").first()],
  },
  {
    n: 3,
    alt: "South Dakota Department of Revenue taxes page with the sentence saying the state has no income tax highlighted",
    caption: "Check the Income Tax section. South Dakota does not impose a state income tax.",
    setup: async (page) => {
      await page.goto(INCOME);
      await markText(
        page,
        "South Dakota is one of seven states that does not impose a state income tax.",
      );
      await scrollToLocator(page.locator("[data-guide-mark]").first());
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
