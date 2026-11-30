import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const STRUCTURE = "https://onestop.delaware.gov/Start_Structure";
const LLC_TAX = "https://corp.delaware.gov/alt-entitytaxinstructions/";

await captureStep("de", "01-structure-and-name", [
  {
    n: 1,
    alt: "Delaware One Stop page on forming a business with the sentence on sole proprietors highlighted",
    caption:
      "Read how One Stop describes a sole proprietorship. It is not a legal entity, so there is nothing to form.",
    setup: async (page) => {
      await page.goto(STRUCTURE);
      await page.getByText("Sole proprietors by definition").first().waitFor({ timeout: 20000 });
      await markText(page, "Sole proprietors by definition are not legal entities.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Delaware Division of Corporations LLC tax page with the $400 annual tax sentence highlighted",
    caption:
      "Compare the yearly cost of an LLC. Every Delaware LLC pays a $400 annual tax, due by June 1.",
    setup: async (page) => {
      await page.goto(LLC_TAX);
      await markText(
        page,
        "All Domestic and Foreign Limited Liability Companies, Limited Partnerships, and General Partnerships formed or registered in Delaware are required to pay an annual tax of $400.00.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
