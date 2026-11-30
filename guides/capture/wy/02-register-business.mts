import type { Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const FAQ = "https://sos.wyo.gov/faqs.aspx?root=BUS";

// FAQ categories and answers are collapsed: open the category, then the question.
async function openAnswer(page: Page, category: string, question: string): Promise<void> {
  await page.getByRole("link", { name: category, exact: true }).first().click();
  const q = page.getByRole("link", { name: question }).first();
  await q.waitFor({ state: "visible", timeout: 20000 });
  await q.click();
  await page.waitForTimeout(800);
}

await captureStep("wy", "02-register-business", [
  {
    n: 1,
    alt: "Wyoming Secretary of State business FAQ with the answer that registering a DBA name is not mandatory highlighted",
    caption:
      "Read the Secretary of State's answer: registering a trade name (DBA) in Wyoming is optional.",
    setup: async (page) => {
      await page.goto(FAQ);
      await openAnswer(page, "Doing Business in Wyoming", "How do I register a");
      await markText(page, "In Wyoming it is not mandatory to register a DBA name.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Wyoming Secretary of State business FAQ with the annual report due date answer highlighted",
    caption:
      "If you form an LLC, its annual report is due on the first day of the month it was formed, every year.",
    setup: async (page) => {
      await page.goto(FAQ);
      await openAnswer(page, "Annual Reports", "Is an annual report or annual renewal required in Wyoming?");
      await markText(
        page,
        "The annual report due date for all registered business entities (with the exception of Statutory Trusts) is based on the anniversary month of formation.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
