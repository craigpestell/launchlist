import type { Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const LICENSING =
  "https://commerce.mt.gov/Business/Programs-and-Services/Small-Business-Development-Center/resources/Business-Licensing";

// Close a cookie consent box if the site shows one, keeping only necessary cookies.
async function closeCookieBox(page: Page): Promise<void> {
  await page
    .locator('#cc-main [data-role="necessary"]')
    .first()
    .click({ timeout: 3_000 })
    .catch(() => {});
}

await captureStep("mt", "05-local-licence", [
  {
    n: 1,
    alt: "Montana SBDC business licensing page with the sentence saying local city and county offices provide all business licensing highlighted",
    caption:
      "Montana's Small Business Development Center explains that city and county offices issue business licenses. Contact your own city and county.",
    setup: async (page) => {
      await page.goto(LICENSING);
      await closeCookieBox(page);
      await markText(page, "Local city and county offices provide all business licensing in Montana.");
      await page.locator("[data-guide-mark]").first().evaluate((el) => { window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 300, behavior: "instant" }); });
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
