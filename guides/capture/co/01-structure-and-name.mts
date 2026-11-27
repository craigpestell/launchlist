import { captureStep } from "../lib.mjs";
import type { Page } from "playwright";
import { markText } from "../mark.mjs";

const FEES = "https://www.coloradosos.gov/pubs/info_center/fees/business.html";
const HOME = "https://www.coloradosos.gov/pubs/business/businessHome.html";

// Several entity tables have an "Articles of Organization" row; pick the LLC one.
const llcRow = (page: Page) =>
  page
    .locator("table")
    .filter({ has: page.locator("th", { hasText: /^\s*Limited liability company\s*$/ }) })
    .first()
    .getByRole("row", { name: /^Articles of Organization/ })
    .first();

await captureStep("co", "01-structure-and-name", [
  {
    n: 1,
    alt: "Colorado Secretary of State business fee schedule with the limited liability company Articles of Organization row highlighted",
    caption:
      "Note the $50 fee to file Articles of Organization if you choose an LLC. A sole proprietorship has no formation filing.",
    setup: async (page) => {
      await page.goto(FEES);
      await llcRow(page).evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [llcRow(page)],
  },
  {
    n: 2,
    alt: "Colorado Secretary of State business home page with the name availability search link highlighted",
    caption: "Use the free name availability search to check an LLC name before you file.",
    setup: async (page) => {
      await page.goto(HOME);
      await markText(page, "Name availability search");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
