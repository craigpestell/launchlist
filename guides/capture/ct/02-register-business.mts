import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const TRADE_NAMES =
  "https://business.ct.gov/knowledge-base/articles/trade-names";
const LLC_FEES =
  "https://business.ct.gov/knowledge-base/articles/domestic-limited-liability-companies-forms-and-fees";

await captureStep("ct", "02-register-business", [
  {
    n: 1,
    alt: "Business.CT.gov Trade names page with the sentence about filing with the local town clerk highlighted",
    caption:
      "File your trade name with the clerk of the one town where you mainly do business.",
    setup: async (page) => {
      await page.goto(TRADE_NAMES);
      await markText(
        page,
        "A trade name is filed with the local town clerk where the business is primarily transacted.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Business.CT.gov Trade names page with the $20 filing fee sentence highlighted",
    caption: "The trade name filing fee is $20, paid to the town clerk.",
    setup: async (page) => {
      await page.goto(TRADE_NAMES);
      await markText(
        page,
        "When you deliver the trade name application to the town clerk, you must pay a $20 filing fee payable to the town clerk.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 3,
    alt: "Business.CT.gov domestic LLC forms and fees table with the Annual Report row highlighted",
    caption:
      "An LLC files an $80 annual report online between January 1 and March 31.",
    setup: async (page) => {
      await page.goto(LLC_FEES);
      await page
        .getByRole("row", { name: /Annual Report/i })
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
    ],
  },
]);
