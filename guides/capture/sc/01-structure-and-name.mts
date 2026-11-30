import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const ENTITIES = "https://sos.sc.gov/online-filings/business-entities";
const FAQ = "https://sos.sc.gov/faqs-about-business-entities";

await captureStep("sc", "01-structure-and-name", [
  {
    n: 1,
    alt: "South Carolina Secretary of State Business Entities page with the sentence about sole proprietorships highlighted",
    caption: "A sole proprietorship does not file with the Secretary of State, so there is nothing to register to start.",
    setup: async (page) => {
      await page.goto(ENTITIES);
      await markText(page, "Sole proprietorships and general partnerships do not file with the Secretary of State’s Office.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Secretary of State business entities FAQ with the answer about exclusive rights to a business name highlighted",
    caption: "If you are weighing an LLC, note that filing one does not give you an exclusive right to the name.",
    setup: async (page) => {
      await page.goto(FAQ);
      await markText(page, "filing as a business entity with the Secretary of State does not provide an exclusive right to use a name.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
