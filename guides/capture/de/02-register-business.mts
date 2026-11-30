import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const LICENSE_FAQ = "https://revenue.delaware.gov/frequently-asked-questions/business-licenses-faqs/";
const TRADE_NAMES = "https://onestop.delaware.gov/Operate_TradeNames";

await captureStep("de", "02-register-business", [
  {
    n: 1,
    alt: "Delaware Division of Revenue business license FAQ with the answer on who needs a license highlighted",
    caption:
      "Start with the business license. The Division of Revenue says anyone doing business in Delaware needs one.",
    setup: async (page) => {
      await page.goto(LICENSE_FAQ);
      await markText(
        page,
        "Any person or entity conducting a trade or business in the State of Delaware is required to obtain a Delaware business license from the Delaware Division of Revenue.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Delaware One Stop trade name page with the $25 filing fee sentence highlighted",
    caption:
      "If you trade under another name, register it in One Stop. The fee is a one-time $25 per trade name.",
    setup: async (page) => {
      await page.goto(TRADE_NAMES);
      await page.getByText("Pay the Filing Fee").first().waitFor({ timeout: 20000 });
      await markText(page, "The fee is a one-time $25 charge per trade name.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
