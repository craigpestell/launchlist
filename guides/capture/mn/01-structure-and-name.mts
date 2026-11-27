import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// Statute pages: sos.mn.gov shows a Radware bot check to automated browsers (checked 2026-11-27).
const FORMATION = "https://www.revisor.mn.gov/statutes/cite/322C.0201";
const RENEWAL = "https://www.revisor.mn.gov/statutes/cite/322C.0208";

await captureStep("mn", "01-structure-and-name", [
  {
    n: 1,
    alt: "Minnesota Statutes section 322C.0201 with the sentence setting the $135 LLC filing payment highlighted",
    caption: "If you are weighing an LLC, check the filing fee set in state law before you decide.",
    setup: async (page) => {
      await page.goto(FORMATION);
      await markText(page, "accompanied by a payment of $135");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Minnesota Statutes section 322C.0208 with the December 31 annual renewal deadline highlighted",
    caption: "Note that an LLC files a renewal by December 31 each year, with no fee.",
    setup: async (page) => {
      await page.goto(RENEWAL);
      await markText(page, "must file with the secretary of state by December 31 of each calendar year a renewal");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
