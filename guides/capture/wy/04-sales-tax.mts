import type { Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const FAQ = "https://excise-tax-div.wyo.gov/general-administrative/excise-tax-faqs";
const REG = "https://excise-tax-div.wyo.gov/salesuselodging-tax/salesuselodging-registration";

// The FAQ answers sit in collapsed groups; open the group that holds the text.
async function expandFor(page: Page, text: string): Promise<void> {
  await page.getByText(text).first().evaluate((e) => {
    let x: Element | null = e;
    while (x) {
      const t = x.querySelector('[aria-expanded="false"]');
      if (t) { (t as HTMLElement).click(); return; }
      x = x.parentElement;
    }
  });
  await page.waitForTimeout(1000);
}

await captureStep("wy", "04-sales-tax", [
  {
    n: 1,
    alt: "Wyoming Department of Revenue excise tax FAQ with the answer about the two-step online application highlighted",
    caption:
      "Apply in two steps: open a WYIFS account, then apply for the sales/use tax license on the same system.",
    setup: async (page) => {
      await page.goto(FAQ);
      await expandFor(page, "two-step process");
      await page.getByText("two-step process").first().waitFor({ timeout: 20000 });
      await markText(page, "It’s a two-step process.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Wyoming Department of Revenue excise tax FAQ with the answer about the statewide 4% rate highlighted",
    caption:
      "The state rate is 4%, and counties can add voter-approved local taxes on top.",
    setup: async (page) => {
      await page.goto(FAQ);
      await expandFor(page, "mandatory statewide 4% rate");
      await page.getByText("mandatory statewide 4% rate").first().waitFor({ timeout: 20000 });
      await markText(
        page,
        "Sales/use tax is made up of two components: the mandatory statewide 4% rate and any voter-approved pennies.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 3,
    alt: "Wyoming Department of Revenue sales/use tax registration page with the Application - Regular Vendors link highlighted",
    caption:
      "To apply on paper instead, use the Application - Regular Vendors form and include the $60 fee (seen November 2026; confirm current fee).",
    setup: async (page) => {
      await page.goto(REG);
      await page.getByText("Application - Regular Vendors").first().waitFor({ timeout: 20000 });
      await page.getByText("Application - Regular Vendors").first().scrollIntoViewIfNeeded();
    },
    highlight: (page) => [page.getByRole("link", { name: /Application - Regular Vendors/ }).first()],
  },
]);
