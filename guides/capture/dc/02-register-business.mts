import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const TRADE_NAME = "https://dlcp.dc.gov/node/1619191";

await captureStep("dc", "02-register-business", [
  {
    n: 1,
    alt: "DLCP Trade Name page with the definition of a trade name highlighted",
    caption: "Check whether your business name counts as a trade name in DC.",
    setup: async (page) => {
      await page.goto(TRADE_NAME);
      await markText(
        page,
        "A trade or fictitious name is any name used in business that does not include the full legal name of all the owners of the business.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "DLCP Trade Name page with the Trade Name Filing Fees section highlighted",
    caption: "Note the trade name fee and that it renews every two years by April 1.",
    setup: async (page) => {
      await page.goto(TRADE_NAME);
      await page
        .getByText(/Trade Name Filing Fees/i)
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [
      page.getByText(/Trade Name Registration Application: fifty-five dollars/i).first(),
    ],
  },
]);
