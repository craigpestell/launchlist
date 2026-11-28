import type { Locator } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const STRUCTURE = "https://sos.wv.gov/business-structure";
const REGISTER = "https://sos.wv.gov/register-new-wv-business";

// Bring the row into view before the shot: the fee table sits below the intro.
async function scrollToLocator(target: Locator): Promise<void> {
  await target.evaluate((el) => {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 300,
      behavior: "instant",
    });
  });
}

await captureStep("wv", "01-structure-and-name", [
  {
    n: 1,
    alt: "West Virginia Secretary of State business structure page with the heading for structures formed through the State Tax Department highlighted",
    caption:
      "A sole proprietorship is formed through the State Tax Department, not the Secretary of State. You do that in step 2.",
    setup: async (page) => {
      await page.goto(STRUCTURE);
      await markText(page, "Formed Through the State Tax Department");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "West Virginia Secretary of State filing fees table with the Limited Liability Company row highlighted",
    caption:
      "Compare the LLC route. The Secretary of State lists a $100 filing fee, plus $1 for online filings.",
    setup: async (page) => {
      await page.goto(REGISTER);
      await scrollToLocator(
        page.getByRole("row", { name: /Limited Liability Company/ }).first(),
      );
    },
    highlight: (page) => [
      page.getByRole("row", { name: /Limited Liability Company/ }).first(),
    ],
  },
]);
