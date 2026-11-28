import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// Shots use the state business portal. The Secretary of State's own sites
// (sos.idaho.gov, sosbiz.idaho.gov) sit behind Cloudflare.
const STRUCTURE = "https://business.idaho.gov/legal-structure/";
const DBA = "https://business.idaho.gov/dba/";

await captureStep("id", "01-structure-and-name", [
  {
    n: 1,
    alt: "Idaho business portal Legal Structure page with the Business Names and Entity Types heading highlighted",
    caption: "Read how Idaho registers a sole proprietor's business name and an LLC.",
    setup: async (page) => {
      await page.goto(STRUCTURE);
      await page
        .getByRole("heading", { name: /Business Names and Entity Types/ })
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [page.getByRole("heading", { name: /Business Names and Entity Types/ }).first()],
  },
  {
    n: 2,
    alt: "Idaho business portal Assumed Business Name page with the name search rule for sole proprietorships highlighted",
    caption: "Search the name first. An LLC must choose a name no other business has registered.",
    setup: async (page) => {
      await page.goto(DBA);
      await markText(page, "Only sole proprietorships can register a name currently being used by another business.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
