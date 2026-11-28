import type { Locator } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const REGISTRATION =
  "https://tax.wv.gov/Business/BusinessRegistration/Pages/BusinessRegistration.aspx";
const TRADE_NAME =
  "https://sos.wv.gov/business/registration-and-waivers/register-trade-name-dba";

// Bring the row into view before the shot: the fee table sits below the intro.
async function scrollToLocator(target: Locator): Promise<void> {
  await target.evaluate((el) => {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 300,
      behavior: "instant",
    });
  });
}

await captureStep("wv", "02-register-business", [
  {
    n: 1,
    alt: "West Virginia Tax Division business registration page with the sentence requiring a business registration certificate highlighted",
    caption:
      "Every business, including a sole proprietor, needs a business registration certificate from the State Tax Department before trading.",
    setup: async (page) => {
      await page.goto(REGISTRATION);
      await markText(
        page,
        "Before engaging in business activity in West Virginia, every individual or business entity must obtain a West Virginia business registration certificate from the State Tax Department.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "West Virginia Secretary of State trade name fee table with the Sole Proprietorship row highlighted",
    caption:
      "If you trade under another name, register it with the Secretary of State. The table lists no filing fee for a sole proprietorship.",
    setup: async (page) => {
      await page.goto(TRADE_NAME);
      await scrollToLocator(
        page.getByRole("row", { name: /Sole Proprietorship/ }).first(),
      );
    },
    highlight: (page) => [
      page.getByRole("row", { name: /Sole Proprietorship/ }).first(),
    ],
  },
]);
