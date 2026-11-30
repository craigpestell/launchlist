// Captured by hand on 2026-11-30 in the owner's own Chrome (see the new-guide
// skill, section 5), because the site blocks automated browsers. The images and
// manifest entries were added by hand; this script is kept for the selectors.
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const STRUCTURE = "https://onestop.ky.gov/start/Pages/structure.aspx";
const FEES = "https://www.sos.ky.gov/bus/business-filings/Pages/Fees.aspx";

await captureStep("ky", "01-structure-and-name", [
  {
    n: 1,
    alt: "Kentucky Business One Stop name and structure page with the sentence that sole proprietors file nothing with the Secretary of State highlighted",
    caption: "Read the Sole Proprietorship section. Sole proprietors file nothing with the Secretary of State.",
    setup: async (page) => {
      await page.goto(STRUCTURE);
      // Each structure is a collapsed accordion panel under the In State tab.
      await page.getByRole("button", { name: /Sole Proprietorship/ }).first().click();
      await page.waitForTimeout(600);
      await markText(page, "Sole proprietors do not file any paperwork with the Secretary of State.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Kentucky Secretary of State fees page with the $40 Articles of Organization fee for a domestic LLC highlighted",
    caption: "If you want an LLC, note the $40 fee for Articles of Organization.",
    setup: async (page) => {
      await page.goto(FEES);
      await page
        .locator("li", { hasText: /^\s*Articles of Organization: \$40\.00/ })
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [
      page.locator("li", { hasText: /^\s*Articles of Organization: \$40\.00/ }).first(),
    ],
  },
]);
