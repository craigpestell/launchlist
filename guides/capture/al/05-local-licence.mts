import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const LICENSE = "https://www.revenue.alabama.gov/business-license/business-privilege-tax/";

await captureStep("al", "05-local-licence", [
  {
    n: 1,
    alt: "Alabama Department of Revenue business privilege license page with the sentence that the county probate judge or license commissioner issues the license highlighted",
    caption: "Get your state and county license from the county probate judge or license commissioner.",
    setup: async (page) => {
      await page.goto(LICENSE);
      await markText(
        page,
        "The state and county license(s) is issued by the county Probate Judge or License Commissioner in the county where the business is located.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Alabama Department of Revenue business privilege license page with the sentence telling you to check with every city office highlighted",
    caption: "Cities issue their own licenses, so check with every city where you do business.",
    setup: async (page) => {
      await page.goto(LICENSE);
      await markText(
        page,
        "Check with every city office where you are conducting business to verify what licenses are required prior to transacting business.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
