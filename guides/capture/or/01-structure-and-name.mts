import type { Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const TYPES = "https://sos.oregon.gov/business/Pages/obr-business-types.aspx";

// The page keeps each business type in a collapsed accordion panel.
async function openPanel(page: Page, name: RegExp): Promise<void> {
  const button = page.getByRole("button", { name }).first();
  if (((await button.getAttribute("class")) ?? "").includes("collapsed")) {
    await button.click();
    await page.waitForTimeout(600);
  }
}

await captureStep("or", "01-structure-and-name", [
  {
    n: 1,
    alt: "Oregon Secretary of State Business Types page with the sentence describing a sole proprietorship highlighted",
    caption:
      "Open the Sole Proprietorships section on the Secretary of State's Business Types page. It is the simplest way to start.",
    setup: async (page) => {
      await page.goto(TYPES);
      await openPanel(page, /Sole Proprietorships/i);
      await markText(
        page,
        "A sole proprietorship is the simplest form of business where one individual conducts the business and is personally liable for all the obligations of the business.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Oregon Secretary of State Business Types page with the sentence describing a limited liability company highlighted",
    caption: "Read the Oregon Limited Liability Company section if you are thinking about an LLC.",
    setup: async (page) => {
      await page.goto(TYPES);
      await openPanel(page, /^Oregon Limited Liability Company/i);
      await markText(
        page,
        "A limited liability company is an unincorporated association having one or more members.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
