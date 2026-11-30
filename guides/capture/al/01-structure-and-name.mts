import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const LLC = "https://www.sos.alabama.gov/business-entities/llcs";

await captureStep("al", "01-structure-and-name", [
  {
    n: 1,
    alt: "Alabama Secretary of State LLC page with the $200.00 Secretary of State filing fee for a domestic LLC highlighted",
    caption: "If you are weighing an LLC, note the $200 filing fee before you decide.",
    setup: async (page) => {
      await page.goto(LLC);
      await markText(page, "Secretary of State: $200.00");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Alabama Secretary of State LLC page with the sentence on the words an LLC name must contain highlighted",
    caption: "Check the words an LLC name must contain. A sole proprietor can trade under their own name.",
    setup: async (page) => {
      await page.goto(LLC);
      await markText(
        page,
        "Your entity name must contain the words Limited Liability Company or the abbreviation L.L.C. or LLC.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
