import type { Page } from "playwright";
import { captureStep } from "../lib.mjs";

const FEES = "https://www.sos.la.gov/business-services/forms-fee-schedule";

// Rows are matched by their text: their accessible names come from the link titles instead.
// The fee schedule keeps each entity type's table in a collapsed accordion; open it first.
async function openSection(page: Page, name: RegExp, rowName: RegExp): Promise<void> {
  await page.getByRole("button", { name }).first().click();
  await page.locator("tr", { hasText: rowName }).first().waitFor({ state: "visible" });
}

const ARTICLES = /Articles of Organization-Louisiana Limited Liability Company/;
const ANNUAL = /Annual Reports/;

await captureStep("la", "01-structure-and-name", [
  {
    n: 1,
    alt: "Louisiana Secretary of State forms and fee schedule with the $125 LLC Articles of Organization row highlighted",
    caption: "If you are weighing an LLC, check the Articles of Organization fee on the Secretary of State's fee schedule.",
    setup: async (page) => {
      await page.goto(FEES);
      await openSection(page, /Domestic limited liability companies/i, ARTICLES);
    },
    highlight: (page) => [page.locator("tr", { hasText: ARTICLES }).first()],
  },
  {
    n: 2,
    alt: "Louisiana Secretary of State forms and fee schedule with the $35 LLC annual report row highlighted",
    caption: "Check the yearly annual report fee an LLC pays in the same table.",
    setup: async (page) => {
      await page.goto(FEES);
      await openSection(page, /Domestic limited liability companies/i, ARTICLES);
      await page
        .locator("table", { has: page.locator("tr", { hasText: ARTICLES }) })
        .locator("tr", { hasText: ANNUAL })
        .first()
        .evaluate((el) => {
          window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 300, behavior: "instant" });
        });
    },
    highlight: (page) => [
      page
        .locator("table", { has: page.locator("tr", { hasText: ARTICLES }) })
        .locator("tr", { hasText: ANNUAL })
        .first(),
    ],
  },
]);
