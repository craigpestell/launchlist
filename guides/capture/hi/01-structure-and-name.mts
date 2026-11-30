import type { Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const FAQ = "https://cca.hawaii.gov/breg/faqs/";
const LLC = "https://cca.hawaii.gov/breg/registration/dllc/";

// The FAQ answers are collapsed: open one so its text is visible to markText.
async function openFaq(page: Page, question: string): Promise<void> {
  const button = page.getByRole("button", { name: question }).first();
  await button.waitFor({ timeout: 20000 });
  await button.scrollIntoViewIfNeeded();
  await button.click();
  await page.waitForTimeout(800);
}

await captureStep("hi", "01-structure-and-name", [
  {
    n: 1,
    alt: "Hawaii Business Registration Division FAQ with the answer on which business types must register highlighted",
    caption:
      "Read which businesses must register with the Business Registration Division. Sole proprietorships are not on the list.",
    setup: async (page) => {
      await page.goto(FAQ);
      await openFaq(page, "What business types must register?");
      await markText(
        page,
        "Owners of all forms of business, except sole proprietorships, unincorporated associations (nonprofit organizations) and foreign insurance companies, must register with the DCCA, BREG.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Hawaii Business Registration Division domestic LLC page with the Articles of Organization filing fee highlighted",
    caption:
      "Compare the LLC route. Articles of Organization (Form LLC-1) cost $50, plus a $1 State Archives fee.",
    setup: async (page) => {
      await page.goto(LLC);
      await page
        .getByText("Filing fees are NOT REFUNDABLE")
        .first()
        .waitFor({ timeout: 20000 });
      await markText(
        page,
        "The fee for filing Articles of Organization for a Limited Liability Company (Form LLC-1) for a Domestic Limited Liability Company is $50.00, with an additional fee of $25.00 for expedited service.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
