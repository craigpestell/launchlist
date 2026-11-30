import type { Locator, Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const START = "https://www.sos.nd.gov/business/business-services/start-business";

// Close the cookie consent box if it covers the page.
async function declineConsent(page: Page): Promise<void> {
  const decline = page.getByRole("button", { name: "Decline" }).first();
  if (await decline.isVisible().catch(() => false)) await decline.click();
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

await captureStep("nd", "05-local-licence", [
  {
    n: 1,
    alt: "North Dakota Secretary of State Start a Business page with the Getting Licensed section's opening sentence highlighted",
    caption: "Open Getting Licensed to see the state licenses issued by the Attorney General and the Secretary of State.",
    setup: async (page) => {
      await page.goto(START);
      await declineConsent(page);
      await page.getByRole("button", { name: /Getting Licensed/ }).first().click();
      await page.waitForTimeout(600);
      await markText(
        page,
        "You may be required to get a license or registration from a state agency or board if you are involved in certain occupations.",
      );
      await scrollToLocator(page.locator("[data-guide-mark]").first());
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
