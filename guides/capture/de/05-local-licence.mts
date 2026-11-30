import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const LICENSE_FAQ = "https://revenue.delaware.gov/frequently-asked-questions/business-licenses-faqs/";

await captureStep("de", "05-local-licence", [
  {
    n: 1,
    alt: "Delaware Division of Revenue business license FAQ with the sentence on city and county licenses highlighted",
    caption:
      "Your state license may not be the only one. Your city or county may need its own business license too.",
    setup: async (page) => {
      await page.goto(LICENSE_FAQ);
      await markText(
        page,
        "your city and/or county may also require a city and/or county business license, in addition to a State of Delaware business license.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
