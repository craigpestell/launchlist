import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const BAC = "https://cca.hawaii.gov/bac/steps-to-starting-a-business/";

await captureStep("hi", "05-local-licence", [
  {
    n: 1,
    alt: "Hawaii Business Action Center starting a business page with the permits and licenses section highlighted",
    caption:
      "Use the Business Action Center's permits and licenses section to find the state agency or county for your activity.",
    setup: async (page) => {
      await page.goto(BAC);
      await page
        .getByRole("heading", { name: /Permits and Licenses/ })
        .first()
        .waitFor({ timeout: 20000 });
      await markText(
        page,
        "The Business Action Center provides information on the various licenses and permits associated with specific business activities in Hawaii.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
