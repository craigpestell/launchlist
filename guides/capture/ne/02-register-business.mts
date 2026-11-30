import type { Locator, Page } from "playwright";
import { captureStep } from "../lib.mjs";

const FEES =
  "https://sos.nebraska.gov/business-services/forms-and-fee-information";
const REPORTING =
  "https://sos.nebraska.gov/business-services/annualbiennial-reporting";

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

await captureStep("ne", "02-register-business", [
  {
    n: 1,
    alt: "Nebraska Secretary of State forms and fees page with the Application for Trade Name row highlighted",
    caption:
      "Open Trade Names, Trademarks, and Services Marks to find the Application for Trade Name and its fee.",
    setup: async (page) => {
      await page.goto(FEES);
      await openSection(page, "Trade Names, Trademarks, and Services Marks");
      await scrollToLocator(
        page.getByRole("row", { name: /Application for Trade Name/ }).first(),
      );
    },
    highlight: (page) => [
      page.getByRole("row", { name: /Application for Trade Name/ }).first(),
    ],
  },
  {
    n: 2,
    alt: "Nebraska Secretary of State annual and biennial reporting page with the LLC biennial report dates highlighted",
    caption:
      "If you form an LLC, note the biennial report: due in odd-numbered years by April 1.",
    setup: async (page) => {
      await page.goto(REPORTING);
      await scrollToLocator(
        page
          .getByText(/Professional Limited Liability Companies biennial reports are due/)
          .first(),
      );
    },
    highlight: (page) => [
      page
        .getByText(/Professional Limited Liability Companies biennial reports are due/)
        .first(),
    ],
  },
]);
