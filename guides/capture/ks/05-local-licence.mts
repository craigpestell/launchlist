import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const LICENSES = "https://ksbiz.kansas.gov/plan/research-licenses-permits/";

await captureStep("ks", "05-local-licence", [
  {
    n: 1,
    alt: "Kansas Business One Stop Research Licenses and Permits page with the advice to check with county and local government highlighted",
    caption: "Check the state list for your products, then ask your county and city about local permits.",
    setup: async (page) => {
      await page.goto(LICENSES);
      await markText(
        page,
        "Businesses should also check with the county and local government where they are doing business",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
