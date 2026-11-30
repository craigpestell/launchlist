// Captured by hand on 2026-11-30 in the owner's own Chrome (see the new-guide
// skill, section 5), because the site blocks automated browsers. The images and
// manifest entries were added by hand; this script is kept for the selectors.
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const SALES = "https://revenue.ky.gov/Business/Sales-Use-Tax/Pages/default.aspx";
const REGISTER = "https://revenue.ky.gov/Business/Pages/Register-Business.aspx";

await captureStep("ky", "04-sales-tax", [
  {
    n: 1,
    alt: "Kentucky Department of Revenue business registration page with the Tax Registration Application (Form 10A100) sentence highlighted",
    caption: "Apply online at MyTaxes.ky.gov with the Kentucky Tax Registration Application. Paper forms can take up to three weeks.",
    setup: async (page) => {
      await page.goto(REGISTER);
      await markText(page, "It may take up to three weeks to process paper Tax Registration Applications (Form 10A100)");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Kentucky Department of Revenue sales and use tax page with the 6 percent rate and no local taxes sentence highlighted",
    caption: "Note the 6% state rate. Kentucky has no local sales taxes.",
    setup: async (page) => {
      await page.goto(SALES);
      await markText(page, "Kentucky Sales and Use Tax is imposed at the rate of 6 percent of gross receipts or purchase price. There are no local sales and use taxes in Kentucky.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
