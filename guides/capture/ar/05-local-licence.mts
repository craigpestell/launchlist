import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const FAQ =
  "https://www.sos.arkansas.gov/business-commercial-services-bcs/frequently-asked-questions-faqs/business-services-faq";

await captureStep("ar", "05-local-licence", [
  {
    n: 1,
    alt: "Arkansas Secretary of State business services FAQ with the answer on where to get a state business license highlighted",
    caption:
      "Check whether a state board or commission licenses what you sell. Then ask your city and county about local licenses.",
    setup: async (page) => {
      await page.goto(FAQ);
      await markText(
        page,
        "A state board, commission, or association regulates most businesses that require a state license or permit.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
