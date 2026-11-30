import type { Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const GET = "https://tax.hawaii.gov/geninfo/get/";

// The FAQ answers are collapsed toggles: open one so markText can see its text.
async function openToggle(page: Page, question: string): Promise<void> {
  const title = page
    .locator(".et_pb_toggle_title")
    .filter({ hasText: question })
    .first();
  await title.waitFor({ timeout: 20000 });
  await title.scrollIntoViewIfNeeded();
  await title.click();
  await page.waitForTimeout(1200);
}

await captureStep("hi", "04-sales-tax", [
  {
    n: 1,
    alt: "Hawaii Department of Taxation general excise tax FAQ with the answer on the tax rate highlighted",
    caption:
      "Hawaii has no sales tax. The general excise tax is 4% on retail sales, and each county adds a 0.5% surcharge.",
    setup: async (page) => {
      await page.goto(GET);
      await openToggle(page, "sales tax rate?");
      await markText(
        page,
        "Hawaii does not have a sales tax; instead, we have the GET, which is assessed on all business activities.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Hawaii Department of Taxation general excise tax FAQ with the answer on how to apply for a license highlighted",
    caption:
      "Apply with Form BB-1 on Hawaii Tax Online. The license costs a one-time $20.",
    setup: async (page) => {
      await page.goto(GET);
      await openToggle(page, "How can I apply for a GET license?");
      await markText(page, "and pay a one-time $20 registration fee.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
