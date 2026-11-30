import type { Locator } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const BBL_FAQ = "https://dlcp.dc.gov/node/1614551";
const GENERAL_SALES = "https://dlcp.dc.gov/node/1618651";

async function scrollToLocator(target: Locator): Promise<void> {
  await target.evaluate((el) => {
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 300, behavior: "instant" });
  });
}

await captureStep("dc", "05-local-licence", [
  {
    n: 1,
    alt: "DLCP Basic Business License FAQ with the sentence saying General Business licenses go to retail and online retail stores highlighted",
    caption: "Read who gets a General Business license, including online retail stores.",
    setup: async (page) => {
      await page.goto(BBL_FAQ);
      await page
        .getByText("What is the difference between a General Business License and a Basic Business License?")
        .first()
        .click();
      await page.waitForTimeout(800);
      await markText(page, "A General Business License is a type of Basic Business License.");
      await scrollToLocator(page.locator("[data-guide-mark]").first());
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "DLCP General Sales and Services page with the 2-year and 4-year license fees highlighted",
    caption: "Check the General Business license fee for a 2-year or 4-year license.",
    setup: async (page) => {
      await page.goto(GENERAL_SALES);
      // The fee list sits in a closed FAQ answer; click its question to open it.
      await page
        .getByText(/2-year license - \$99/i)
        .first()
        .evaluate((el) => {
          const answer = el.closest(".answer");
          (answer?.previousElementSibling as HTMLElement | null)?.click();
        });
      await page.waitForTimeout(800);
      await page
        .getByText(/2-year license - \$99/i)
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [
      page.getByText(/2-year license - \$99/i).first(),
      page.getByText(/4-year license - \$198/i).first(),
    ],
  },
]);
