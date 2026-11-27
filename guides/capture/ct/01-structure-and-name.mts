import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const STRUCTURE =
  "https://business.ct.gov/knowledge-base/articles/start-your-business/business-types-in-ct/choose-a-business-structure";
const LLC_FEES =
  "https://business.ct.gov/knowledge-base/articles/domestic-limited-liability-companies-forms-and-fees";

await captureStep("ct", "01-structure-and-name", [
  {
    n: 1,
    alt: "Business.CT.gov Choose a business structure page with the sentence saying sole proprietorships file no forms highlighted",
    caption:
      "Connecticut does not ask a sole proprietor to file forms or pay fees to set up.",
    setup: async (page) => {
      await page.goto(STRUCTURE);
      await markText(
        page,
        "Sole proprietorships are not required to file forms and pay fees to establish their businesses in Connecticut.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Business.CT.gov domestic LLC forms and fees table with the Certificate of Organization and Annual Report rows highlighted",
    caption:
      "If you are weighing an LLC, check the $120 filing fee and the $80 annual report.",
    setup: async (page) => {
      await page.goto(LLC_FEES);
      await page
        .getByRole("row", { name: /Certificate of Organization/i })
        .first()
        .evaluate((el) =>
          window.scrollTo({
            top: el.getBoundingClientRect().top + window.scrollY - 140,
            behavior: "instant",
          }),
        );
    },
    highlight: (page) => [
      page.getByRole("row", { name: /Annual Report/i }).first(),
      page.getByRole("row", { name: /Certificate of Organization/i }).first(),
    ],
  },
]);
