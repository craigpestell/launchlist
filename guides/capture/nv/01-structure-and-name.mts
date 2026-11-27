import type { Locator } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const START = "https://tax.nv.gov/manage-a-business/start-run-a-business/";
const INCOME = "https://tax.nv.gov/about-nevada-department-of-taxation/income-tax-in-nevada/";

// Leaves room above the heading so the highlight is not clipped at the top edge.
async function scrollNearTop(target: Locator): Promise<void> {
  await target.evaluate((el) =>
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 140, behavior: "instant" }),
  );
}

await captureStep("nv", "01-structure-and-name", [
  {
    n: 1,
    alt: "Nevada Department of Taxation Start / Run a Business page with the Step 2: Apply for a Business License heading highlighted",
    caption:
      "Note that Nevada expects a State Business License from the Secretary of State, even for a sole proprietor.",
    setup: async (page) => {
      await page.goto(START);
      await scrollNearTop(page.getByRole("heading", { name: /Step 2: Apply for a Business License/i }).first());
    },
    highlight: (page) => [page.getByRole("heading", { name: /Step 2: Apply for a Business License/i }).first()],
  },
  {
    n: 2,
    alt: "Nevada Department of Taxation Income Tax in Nevada section with the sentence saying the state does not impose an income tax on individuals highlighted",
    caption: "Nevada has no state income tax on individuals. You still pay federal income tax.",
    setup: async (page) => {
      await page.goto(INCOME);
      // The answer sits in a collapsed accordion; open it only if it is closed.
      const toggle = page.getByRole("button", { name: /Income Tax in Nevada/i }).first();
      if ((await toggle.getAttribute("aria-expanded")) !== "true") await toggle.click();
      await page.getByText("This means that if you live and work in Nevada").first().waitFor({ state: "visible" });
      await markText(
        page,
        "The State of Nevada does not impose a state income tax on individuals or participate in the administration of Federal Income Tax.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
