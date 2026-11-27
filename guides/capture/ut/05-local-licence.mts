import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const LICENSING = "https://commerce.utah.gov/2021/11/15/business-licensing/";

await captureStep("ut", "05-local-licence", [
  {
    n: 1,
    alt: "Utah Department of Commerce business licensing page with the city, town or county license requirement highlighted",
    caption: "Find your city, town or county in the list and ask its office about a business license.",
    setup: async (page) => {
      await page.goto(LICENSING);
      await markText(page, "from the city, town, or county where your business is located or operating.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
