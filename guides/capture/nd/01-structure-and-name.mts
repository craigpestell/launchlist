import type { Locator, Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const SOLE =
  "https://www.sos.nd.gov/business/business-services/business-structures/sole-proprietorship";
const LLC =
  "https://www.sos.nd.gov/business/business-services/business-structures/limited-liability-company-llc";

// Close the cookie consent box if it covers the page.
async function declineConsent(page: Page): Promise<void> {
  const decline = page.getByRole("button", { name: "Decline" }).first();
  if (await decline.isVisible().catch(() => false)) await decline.click();
}

// The Secretary of State pages keep each section in a closed accordion.
async function openSection(page: Page, name: string): Promise<void> {
  const btn = page.locator(".accordion-button", { hasText: name }).first();
  await btn.scrollIntoViewIfNeeded();
  await btn.click();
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

await captureStep("nd", "01-structure-and-name", [
  {
    n: 1,
    alt: "North Dakota Secretary of State Sole Proprietorship page with the sentence describing a sole proprietorship highlighted",
    caption: "Read the Secretary of State's overview of a sole proprietorship, the simplest way to start.",
    setup: async (page) => {
      await page.goto(SOLE);
      await declineConsent(page);
      await markText(page, "A sole proprietorship is the simplest form of business.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "North Dakota Secretary of State LLC page with the LLC registration fee highlighted",
    caption: "If you are weighing an LLC, open Business Limited Liability Company to see the registration and annual report fees.",
    setup: async (page) => {
      await page.goto(LLC);
      await declineConsent(page);
      await openSection(page, "Business Limited Liability Company (LLC)");
      await markText(page, "Registration (domestic and foreign) - $135");
      await scrollToLocator(page.locator("[data-guide-mark]").first());
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
