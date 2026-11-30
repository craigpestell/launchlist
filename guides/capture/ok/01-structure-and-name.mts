import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const STRUCTURES =
  "https://oklahoma.gov/sos/businesses/business-services/business-organization-structures.html";
const FEES = "https://oklahoma.gov/sos/businesses/business-services/fees.html";

await captureStep("ok", "01-structure-and-name", [
  {
    n: 1,
    alt: "Oklahoma Secretary of State Business Organization Structures page with the sole proprietorship description highlighted",
    caption: "Read the Secretary of State's overview of a sole proprietorship, the simplest way to start.",
    setup: async (page) => {
      await page.goto(STRUCTURES);
      // "Sole Proprietorship" is bold, so mark the rest of the sentence (one text node).
      await markText(page, "is one individual or married couple in business alone.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Oklahoma Secretary of State fee table with the Articles of Organization for an Oklahoma LLC row highlighted",
    caption: "If you are weighing an LLC, check the $100 Articles of Organization fee in the fee table.",
    setup: async (page) => {
      await page.goto(FEES);
      await page
        .getByRole("row", { name: /^\s*Articles of Organization - Oklahoma LLC/i })
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [
      page.getByRole("row", { name: /^\s*Articles of Organization - Oklahoma LLC/i }).first(),
    ],
  },
]);
