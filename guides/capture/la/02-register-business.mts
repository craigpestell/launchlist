import type { Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const FAQ = "https://www.sos.la.gov/business-services/frequently-asked-questions";
const FEES = "https://www.sos.la.gov/business-services/forms-fee-schedule";

// Both pages keep their content in collapsed accordions; open the section first.
async function openToggle(page: Page, name: RegExp): Promise<void> {
  await page.getByRole("button", { name }).first().click();
}

// Matched by row text: the row's accessible name comes from the link titles instead.
const TRADE_NAME = /Trade Name, Trademark & Service Mark - Registration/;

await captureStep("la", "02-register-business", [
  {
    n: 1,
    alt: "Louisiana Secretary of State business FAQ with the sentence saying DBAs are filed with the parish clerk of court highlighted",
    caption: "Read where a DBA is filed: with your parish clerk of court, not the Secretary of State.",
    setup: async (page) => {
      await page.goto(FAQ);
      await openToggle(page, /difference between a Trade Name and a Doing Business As/i);
      const sentence = "They are filed at the parish level by the local Clerk of Court";
      await page.getByText(sentence).first().waitFor({ state: "visible" });
      await markText(page, sentence);
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Louisiana Secretary of State forms and fee schedule with the $95 trade name registration row highlighted",
    caption: "The optional state trade name registration has its own fee on the Secretary of State's schedule.",
    setup: async (page) => {
      await page.goto(FEES);
      await openToggle(page, /Trade names, trademarks, service marks/i);
      await page.locator("tr", { hasText: TRADE_NAME }).first().waitFor({ state: "visible" });
    },
    highlight: (page) => [page.locator("tr", { hasText: TRADE_NAME }).first()],
  },
]);
