import type { Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const FAQ = "https://sos.oregon.gov/business/Pages/faq.aspx";
const LLC = "https://sos.oregon.gov/business/register/Pages/domestic-limited-liability-companies-forms.aspx";

// FAQ answers sit in collapsed accordion panels.
async function openPanel(page: Page, name: RegExp): Promise<void> {
  const button = page.getByRole("button", { name }).first();
  if (((await button.getAttribute("class")) ?? "").includes("collapsed")) {
    await button.click();
    await page.waitForTimeout(600);
  }
}

await captureStep("or", "02-register-business", [
  {
    n: 1,
    alt: "Oregon Secretary of State business FAQ with the answer on when a renewal is due highlighted",
    caption:
      "Open \"When is my renewal due?\" in the Secretary of State's FAQ. An assumed business name renews every two years and an LLC every year.",
    setup: async (page) => {
      await page.goto(FAQ);
      await openPanel(page, /When is my renewal due/i);
      await markText(page, "An assumed business name renews every two years.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Oregon Limited Liability Companies forms page with the registered agent requirement highlighted",
    caption:
      "Read the registered agent rule before you file Articles of Organization. The agent needs a physical street address in Oregon.",
    setup: async (page) => {
      await page.goto(LLC);
      await markText(
        page,
        "All business entities are required to appoint and maintain a registered agent who has a physical street address in Oregon.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
