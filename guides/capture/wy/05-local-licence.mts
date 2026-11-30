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

await captureStep("wy", "05-local-licence", [
  {
    n: 1,
    alt: "Wyoming Secretary of State business FAQ with the answer about specific business licenses and the city clerk highlighted",
    caption:
      "Ask the clerk's office in the city where you do business which licenses or permits you need.",
    setup: async (page) => {
      await page.goto(FAQ);
      await openAnswer(page, "Doing Business in Wyoming", "Do I need specfic license or business permit");
      await markText(
        page,
        "please contact the City Clerk's Office in the Wyoming city you are conducting business.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
