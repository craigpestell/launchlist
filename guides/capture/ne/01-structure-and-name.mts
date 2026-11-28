import type { Locator, Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const NEW_BUSINESS =
  "https://sos.nebraska.gov/business-services/new-business-information";
const FEES =
  "https://sos.nebraska.gov/business-services/forms-and-fee-information";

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

await captureStep("ne", "01-structure-and-name", [
  {
    n: 1,
    alt: "Nebraska Secretary of State new business information page with the sole proprietorship description highlighted",
    caption:
      "Open the Formation section and read how the Secretary of State describes a sole proprietorship. Few formalities are required.",
    setup: async (page) => {
      await page.goto(NEW_BUSINESS);
      await openSection(page, "Formation");
      await markText(
        page,
        "A sole proprietorship is a form of business in which an individual owns the business with no other owners.",
      );
      await scrollToLocator(page.locator("[data-guide-mark]").first());
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Nebraska Secretary of State forms and fees page with the LLC Certificate of Organization fee row highlighted",
    caption:
      "Compare the LLC route. Open Limited Liability Companies (Domestic) to see the Certificate of Organization fee.",
    setup: async (page) => {
      await page.goto(FEES);
      await openSection(page, "Limited Liability Companies (Domestic)");
      await scrollToLocator(
        page.getByRole("row", { name: /^Certificate of Organization \$/ }).first(),
      );
    },
    highlight: (page) => [
      page.getByRole("row", { name: /^Certificate of Organization \$/ }).first(),
    ],
  },
]);
