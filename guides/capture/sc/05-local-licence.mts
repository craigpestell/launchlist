import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const LICENSE = "https://scbos.sc.gov/business-compliance/licenses/business-license";

await captureStep("sc", "05-local-licence", [
  {
    n: 1,
    alt: "SC Business One Stop business license page with the sentence saying there is no statewide business license highlighted",
    caption: "South Carolina has no statewide business license. Your county or city issues it.",
    setup: async (page) => {
      await page.goto(LICENSE);
      await markText(page, "South Carolina does not have a statewide business license.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "SC Business One Stop business license page with the Step 1 heading about checking your location highlighted",
    caption: "Start by checking whether your city and county each require a license.",
    setup: async (page) => {
      await page.goto(LICENSE);
      await page
        .getByRole("heading", { name: /Step 1: Determine if your business location requires/i })
        .first()
        .evaluate((el) => {
          window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 140, behavior: "instant" });
        });
    },
    highlight: (page) => [page.getByRole("heading", { name: /Step 1: Determine if your business location requires/i }).first()],
  },
]);
