import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const REGISTER = "https://otr.cfo.dc.gov/page/new-business-registration";

await captureStep("dc", "04-sales-tax", [
  {
    n: 1,
    alt: "OTR New Business Registration page with the FR-500 New Business Registration link highlighted",
    caption: "Open the FR-500 New Business Registration on MyTax.DC.gov to get your sales tax account.",
    setup: async (page) => {
      await page.goto(REGISTER);
      await page
        .getByRole("link", { name: /FR-500 New Business Registration/i })
        .last()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [page.getByRole("link", { name: /FR-500 New Business Registration/i }).last()],
  },
  {
    n: 2,
    alt: "OTR New Business Registration page with the sentence on the order of DLCP and OTR registration highlighted",
    caption: "Follow OTR's order: DLCP first, then the FR-500, then your business license.",
    setup: async (page) => {
      await page.goto(REGISTER);
      await markText(
        page,
        "Register with DLCP if required, then complete the FR 500, then go back to DLCP to obtain your business license.",
      );
      await page.locator("[data-guide-mark]").first().evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
