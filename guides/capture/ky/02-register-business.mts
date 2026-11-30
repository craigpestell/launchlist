// Captured by hand on 2026-11-30 in the owner's own Chrome (see the new-guide
// skill, section 5), because the site blocks automated browsers. The images and
// manifest entries were added by hand; this script is kept for the selectors.
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const STRUCTURE = "https://onestop.ky.gov/start/Pages/structure.aspx";
const ANNUAL = "https://www.sos.ky.gov/bus/business-filings/Pages/Annual-Reports.aspx";

await captureStep("ky", "02-register-business", [
  {
    n: 1,
    alt: "Kentucky Business One Stop Sole Proprietorship section with the county clerk Certificate of Assumed Name rule highlighted",
    caption: "File a Certificate of Assumed Name with your county clerk if your business name does not include your real name.",
    setup: async (page) => {
      await page.goto(STRUCTURE);
      // Each structure is a collapsed accordion panel under the In State tab.
      await page.getByRole("button", { name: /Sole Proprietorship/ }).first().click();
      await page.waitForTimeout(600);
      await markText(page, "a Certificate of Assumed Name must be filed with the");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Kentucky Secretary of State annual reports page with the June 30 deadline highlighted",
    caption: "If you formed an LLC, file its $15 annual report between January 1 and June 30 each year.",
    setup: async (page) => {
      await page.goto(ANNUAL);
      await markText(page, "are required to file annual reports with this office by June 30 of each year");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
