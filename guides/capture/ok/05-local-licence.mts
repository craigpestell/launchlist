import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const HUB = "https://oklahoma.gov/business/operate/licenses-and-permits.html";

await captureStep("ok", "05-local-licence", [
  {
    n: 1,
    alt: "Oklahoma Business Hub licenses and permits page with the Common Licensing Requirements by Industry heading highlighted",
    caption: "Pick your type of business to see common state licensing requirements.",
    setup: async (page) => {
      await page.goto(HUB);
      await page
        .getByRole("heading", { name: /Common Licensing Requirements by Industry/i })
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [
      page.getByRole("heading", { name: /Common Licensing Requirements by Industry/i }).first(),
    ],
  },
  {
    n: 2,
    alt: "Oklahoma Business Hub licenses and permits page with the sentence about city licensing highlighted",
    caption: "Ask your city whether it requires a local business license.",
    setup: async (page) => {
      await page.goto(HUB);
      await markText(page, "Your municipality may require licensing with the city.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
