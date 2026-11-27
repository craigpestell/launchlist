import { captureStep } from "../lib.mjs";

const DIRECTORY = "https://apps.oregon.gov/SOS/LicenseDirectory";

await captureStep("or", "05-local-licence", [
  {
    n: 1,
    alt: "Oregon Business Xpress License Directory page with the Start Your License Search heading highlighted",
    caption:
      "Search the Business Xpress License Directory by keyword to see whether what you sell needs a state license, then check with your city and county.",
    setup: async (page) => {
      await page.goto(DIRECTORY);
      await page
        .getByRole("heading", { name: /Start Your License Search/i })
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [page.getByRole("heading", { name: /Start Your License Search/i }).first()],
  },
]);
