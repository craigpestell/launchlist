import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// Statute pages: revenue.state.mn.us shows a Radware bot check to automated browsers (checked 2026-11-27).
const RATE = "https://www.revisor.mn.gov/statutes/cite/297A.62";
const NEXUS = "https://www.revisor.mn.gov/statutes/cite/297A.66";

await captureStep("mn", "04-sales-tax", [
  {
    n: 1,
    alt: "Minnesota Statutes section 297A.62 with the 6.5 percent general sales tax rate highlighted",
    caption: "See the 6.5% general rate in state law. A further 0.375% in the next subdivision makes 6.875%.",
    setup: async (page) => {
      await page.goto(RATE);
      await markText(page, "a sales tax of 6.5 percent is imposed on the gross receipts from retail sales as defined in section ");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Minnesota Statutes section 297A.66 with the $100,000 threshold for out-of-state sellers highlighted",
    caption: "Out-of-state sellers: check the 200 sales or $100,000 threshold for collecting Minnesota sales tax.",
    setup: async (page) => {
      await page.goto(NEXUS);
      await markText(page, "(2) makes or facilitates retail sales totaling more than $100,000 from outside this state to destinations in this state during the prior 12-month period.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
