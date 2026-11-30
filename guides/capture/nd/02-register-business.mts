import type { Locator, Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const REGISTER = "https://www.sos.nd.gov/business/business-services/register-business";
const MAINTAIN = "https://www.sos.nd.gov/business/business-services/maintain-registration";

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

await captureStep("nd", "02-register-business", [
  {
    n: 1,
    alt: "North Dakota Secretary of State Register a Business page with the trade name registration sentence highlighted",
    caption: "Open Trade Name to see that trade names are registered in the FirstStop Portal and renewed every 5 years.",
    setup: async (page) => {
      await page.goto(REGISTER);
      await declineConsent(page);
      await openSection(page, "Trade Name");
      await markText(page, "Registrations must be renewed every 5 years.");
      await scrollToLocator(page.locator("[data-guide-mark]").first());
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "North Dakota Secretary of State Maintain Registration page with the annual report timing sentence highlighted",
    caption: "If you form an LLC, open Annual Report Deadlines: LLC reports are due November 15, starting the year after you register.",
    setup: async (page) => {
      await page.goto(MAINTAIN);
      await declineConsent(page);
      await openSection(page, "Annual Report Deadlines");
      await markText(
        page,
        "For a new business, the first annual report is due in the year following the calendar year in which the business was first registered.",
      );
      await scrollToLocator(page.locator("[data-guide-mark]").first());
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
