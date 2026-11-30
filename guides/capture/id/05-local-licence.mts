import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const REGISTER = "https://business.idaho.gov/register-a-business/";

await captureStep("id", "05-local-licence", [
  {
    n: 1,
    alt: "Idaho business portal Register a Business page with the sentence that Idaho has no state business license highlighted",
    caption: "Ask your city clerk whether you need a business license or a home occupation permit.",
    setup: async (page) => {
      await page.goto(REGISTER);
      await markText(page, "Idaho does not have a state business license.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
