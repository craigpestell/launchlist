import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// sosmt.gov itself returns a firewall 403 to automated browsers (checked 2026-11-27),
// so these shots use the Secretary of State's help center, which is readable.
const SOLE = "https://help.sosmt.gov/en/article/how-do-i-register-as-a-sole-proprietor-gpqio4/";
const NAME = "https://help.sosmt.gov/en/article/how-do-i-know-if-a-business-name-is-available-r41pbj/";

await captureStep("mt", "01-structure-and-name", [
  {
    n: 1,
    alt: "Montana Secretary of State help article on sole proprietors with the definition of a sole proprietor highlighted",
    caption:
      "The Secretary of State describes a sole proprietor as a business owned by one individual. You only register if you use an assumed business name.",
    setup: async (page) => {
      await page.goto(SOLE);
      await page.getByText("A sole proprietor is a business owned by one individual.").first().waitFor({ timeout: 20000 });
      await markText(page, "A sole proprietor is a business owned by one individual.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Montana Secretary of State help article on business name availability with the sentence on name approval highlighted",
    caption:
      "Search your name in the Secretary of State's business search. A name is not guaranteed until your registration is approved.",
    setup: async (page) => {
      await page.goto(NAME);
      await page.getByText(/Name availability/).first().waitFor({ timeout: 20000 });
      await markText(page, "Name availability isn’t guaranteed until your registration is completed and approved.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
