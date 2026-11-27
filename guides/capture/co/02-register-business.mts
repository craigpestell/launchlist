import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const TRADE_NAMES = "https://www.coloradosos.gov/pubs/business/FAQs/tradeNames.html";
const FEES = "https://www.coloradosos.gov/pubs/info_center/fees/business.html";
const REPORTS = "https://www.coloradosos.gov/pubs/business/FAQs/reports.html";

await captureStep("co", "02-register-business", [
  {
    n: 1,
    alt: "Colorado Secretary of State trade names FAQ with the sentence that a Statement of Trade Name must be filed and paid for online highlighted",
    caption:
      "File your Statement of Trade Name online with the Secretary of State. There is no county filing.",
    setup: async (page) => {
      await page.goto(TRADE_NAMES);
      await markText(page, "A Statement of Trade Name must be filed and paid for online.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Colorado Secretary of State business fee schedule with the Trade Name Statement and Trade Name Renewal rows highlighted",
    caption: "Pay $20 to file a trade name. A sole proprietor renews it each year for $5.",
    setup: async (page) => {
      await page.goto(FEES);
      await page
        .getByRole("row", { name: /^Trade Name Statement/ })
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [
      page.getByRole("row", { name: /^Trade Name Statement/ }).first(),
      page.getByRole("row", { name: /^Trade Name Renewal/ }).first(),
    ],
  },
  {
    n: 3,
    alt: "Colorado Secretary of State periodic reports FAQ with the sentence about filing two months before or after the report month highlighted",
    caption:
      "If you have an LLC, file its $25 Periodic Report each year within two months either side of your report month.",
    setup: async (page) => {
      await page.goto(REPORTS);
      await markText(
        page,
        "The Periodic Report can be filed two months prior to the Periodic Report month or two months after without any penalty.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
