import type { Locator, Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const REGISTER = "https://sos.ks.gov/businesses/register-a-business.html";

async function scrollNear(page: Page, target: Locator) {
  const top = await target.evaluate((el) => el.getBoundingClientRect().top + window.scrollY - 140);
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);
}

await captureStep("ks", "01-structure-and-name", [
  {
    n: 1,
    alt: "Kansas Secretary of State Register a Business page with the sentence saying sole proprietors do not register highlighted",
    caption: "Note that sole proprietors do not register with the Kansas Secretary of State.",
    setup: async (page) => {
      await page.goto(REGISTER);
      await markText(page, "Sole proprietors do not register with the Kansas Secretary of State.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Kansas Secretary of State Register a Business page with the DL Articles of Organization form link highlighted",
    caption: "If you are weighing an LLC, open form DL to see the filing fee and what the articles ask for.",
    setup: async (page) => {
      await page.goto(REGISTER);
      // The LLC forms sit in a collapsed accordion panel.
      await page.locator('button[aria-controls="LLCs"]').click();
      const link = page.getByRole("link", { name: /DL - Articles of Organization - General LLC/ }).first();
      await link.waitFor({ state: "visible" });
      await scrollNear(page, link);
    },
    highlight: (page) => [page.getByRole("link", { name: /DL - Articles of Organization - General LLC/ }).first()],
  },
]);
