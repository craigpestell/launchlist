import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const LICENSE_FAQ = "https://revenue.delaware.gov/frequently-asked-questions/business-licenses-faqs/";
const GRT = "https://revenue.delaware.gov/business-tax-forms/gross-receipts-tax/";

await captureStep("de", "04-sales-tax", [
  {
    n: 1,
    alt: "Delaware Division of Revenue business license FAQ with the sentence saying there is no state sales tax highlighted",
    caption:
      "Delaware has no state sales tax. It taxes the gross receipts of most businesses instead.",
    setup: async (page) => {
      await page.goto(LICENSE_FAQ);
      await markText(
        page,
        "Delaware does not impose a state sales tax; however, Delaware does impose a tax on the gross receipts of most businesses.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Delaware Division of Revenue gross receipts tax FAQ with the answer on goods shipped out of state highlighted",
    caption:
      "Orders you ship to customers outside Delaware are not taxed. Keep proof of each shipment.",
    setup: async (page) => {
      await page.goto(GRT);
      await markText(
        page,
        "You do not have to pay gross receipts tax on goods shipped by you directly to your customer outside of Delaware, but you need to keep documentation of the interstate shipment.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
