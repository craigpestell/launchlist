import type { Locator, Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const SALES = "https://www.tax.nd.gov/business/sales-and-use-tax";

// Close the cookie consent box if it covers the page.
async function declineConsent(page: Page): Promise<void> {
  const decline = page.getByRole("button", { name: "Decline" }).first();
  if (await decline.isVisible().catch(() => false)) await decline.click();
}

// The Tax Commissioner page keeps each section in a closed accordion.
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

await captureStep("nd", "04-sales-tax", [
  {
    n: 1,
    alt: "North Dakota Office of State Tax Commissioner Sales and Use Tax page with the 5% state rate highlighted",
    caption: "The state sales tax rate is 5% for most retail sales; cities and counties can add their own.",
    setup: async (page) => {
      await page.goto(SALES);
      await declineConsent(page);
      await markText(page, "The North Dakota sales tax rate is 5% for most retail sales.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "North Dakota Office of State Tax Commissioner Sales and Use Tax page with the advice to apply 30 days before opening highlighted",
    caption: "Open Apply for a Sales and Use Tax Permit: apply in ND TAP 30 days before you open.",
    setup: async (page) => {
      await page.goto(SALES);
      await declineConsent(page);
      await openSection(page, "Apply for a Sales and Use Tax Permit");
      await markText(page, "You should apply for a permit 30 days prior to opening for business.");
      await scrollToLocator(page.locator("[data-guide-mark]").first());
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
