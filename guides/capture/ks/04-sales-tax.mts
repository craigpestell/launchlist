import type { Locator, Page } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const REGISTRATION = "https://www.ksrevenue.gov/busregistration.html";
const FAQ = "https://www.ksrevenue.gov/faqs-taxbusreg.html";
const SALES = "https://www.ksrevenue.gov/bustaxtypessales.html";

async function scrollNear(page: Page, target: Locator) {
  const top = await target.evaluate((el) => el.getBoundingClientRect().top + window.scrollY - 140);
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);
}

await captureStep("ks", "04-sales-tax", [
  {
    n: 1,
    alt: "Kansas Department of Revenue Business Registration page with the Business Tax Registration Online link highlighted",
    caption: "Start your sales tax registration online through the KDOR Customer Service Center.",
    setup: async (page) => {
      await page.goto(REGISTRATION);
      await scrollNear(page, page.getByRole("heading", { name: "Business Registration" }).first());
    },
    highlight: (page) => [page.getByRole("link", { name: /Business Tax Registration Online/ }).first()],
  },
  {
    n: 2,
    alt: "Kansas Department of Revenue business registration FAQ with the answer that there is no registration fee highlighted",
    caption: "Note that there is no fee to register for Kansas sales tax.",
    setup: async (page) => {
      await page.goto(FAQ);
      // Answers are collapsed until the question is clicked.
      await page.getByRole("button", { name: /Is there a fee to register my business for Kansas tax/ }).click();
      await page.getByText(/There is no business tax registration fee/).first().waitFor({ state: "visible" });
      await markText(page, "There is no business tax registration fee.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 3,
    alt: "Kansas Department of Revenue Sales (Retailers) page with the 6.5 percent state rate sentence highlighted",
    caption: "The state rate is 6.5%. City and county sales taxes are added on top.",
    setup: async (page) => {
      await page.goto(SALES);
      await markText(page, "Kansas imposes a 6.5 percent (effective July 1, 2015) state retailers");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
