import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const REGISTER = "https://sos.ks.gov/businesses/register-a-business.html";
const REPORTS = "https://sos.ks.gov/businesses/information-reports.html";

await captureStep("ks", "02-register-business", [
  {
    n: 1,
    alt: "Kansas Secretary of State Register a Business page with the note that DBA and trade names are not registered highlighted",
    caption: "Note that Kansas does not register assumed, fictitious, trade or DBA names, so there is no name filing.",
    setup: async (page) => {
      await page.goto(REGISTER);
      // The note sits in the collapsed "Other Registration Forms" panel.
      await page.locator('button[aria-controls="otherForms"]').click();
      await page
        .getByText(/This application does not register an assumed, fictitious, trade, or DBA/)
        .first()
        .waitFor({ state: "visible" });
      await markText(
        page,
        "This application does not register an assumed, fictitious, trade, or DBA (doing business as) name.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Kansas Secretary of State Information Reports page with the April 15 due date for for-profit businesses highlighted",
    caption: "If you form an LLC, its information report is due by April 15 every second year.",
    setup: async (page) => {
      await page.goto(REPORTS);
      await markText(page, "All for profit businesses are due by April 15th of their respective odd or even year");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
