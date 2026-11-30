import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const FAQ =
  "https://tax.wv.gov/Business/SalesAndUseTax/Pages/SalesAndUseTaxQuestionsAndAnswers.aspx";
const MUNICIPAL =
  "https://tax.wv.gov/Business/SalesAndUseTax/MunicipalSalesAndUseTax/Pages/MunicipalSalesAndUseTax.aspx";
const REMOTE =
  "https://tax.wv.gov/Business/SalesAndUseTax/ECommerce/RemoteSellers/Pages/RemoteSellersAndWestVirginiaTax.aspx";

await captureStep("wv", "04-sales-tax", [
  {
    n: 1,
    alt: "West Virginia Tax Division sales and use tax questions page with the answer about the sales certificate highlighted",
    caption:
      "West Virginia has no separate seller's permit. Your business registration certificate is also your sales certificate.",
    setup: async (page) => {
      await page.goto(FAQ);
      await markText(
        page,
        "Your Business Registration certificate can also be considered as your sales certificate.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "West Virginia Tax Division municipal sales and use tax page with the sentence on combining state and municipal rates highlighted",
    caption:
      "The state rate is 6%. Many cities add 1%, so check the list of municipalities on this page.",
    setup: async (page) => {
      await page.goto(MUNICIPAL);
      await markText(
        page,
        "To calculate the tax, combine the state tax rate and the municipal rate(s).",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 3,
    alt: "West Virginia Tax Division remote sellers page with the registration threshold sentence highlighted",
    caption:
      "Sellers outside West Virginia register once they pass $100,000 in sales or 200 transactions delivered into the state.",
    setup: async (page) => {
      await page.goto(REMOTE);
      await markText(
        page,
        "A remote seller should register once they have $100,000 in sales or 200 transactions.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
