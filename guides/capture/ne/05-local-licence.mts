import type { Locator, Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const NEW_BUSINESS =
  "https://sos.nebraska.gov/business-services/new-business-information";

// The Secretary of State pages keep each section in a closed accordion.
async function openSection(page: Page, name: string): Promise<void> {
  await page.getByRole("button", { name: new RegExp("^" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*\\+?$") }).first().click();
  await page.waitForTimeout(600);
}

// The capture library does not scroll, so bring the target into view.
async function scrollToLocator(target: Locator): Promise<void> {
  await target.evaluate((el) => {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 300,
      behavior: "instant",
    });
  });
}

await captureStep("ne", "05-local-licence", [
  {
    n: 1,
    alt: "Nebraska Secretary of State new business information page with the sentence saying there is no general business license highlighted",
    caption:
      "Open the Formation section. Nebraska has no general business license, so check your products and your city and county instead.",
    setup: async (page) => {
      await page.goto(NEW_BUSINESS);
      await openSection(page, "Formation");
      await markText(page, "There is not a general business license in Nebraska.");
      await scrollToLocator(page.locator("[data-guide-mark]").first());
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
