import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const TRADE_NAMES = "https://www.sos.alabama.gov/administrative-services/trademarks";
const LLC = "https://www.sos.alabama.gov/business-entities/llcs";
const BPT =
  "https://www.revenue.alabama.gov/individual-corporate/alabama-business-privilege-tax-and-corporate-share-tax/";

await captureStep("al", "02-register-business", [
  {
    n: 1,
    alt: "Alabama Secretary of State trademarks page with the sentence defining a trade name highlighted",
    caption: "Read how a trade name is registered with the Secretary of State. It is optional for a sole proprietor.",
    setup: async (page) => {
      await page.goto(TRADE_NAMES);
      await markText(page, "A trade name is used to identify the business, vocation, occupation, or profession.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Alabama Secretary of State LLC page with the sentence requiring a Certificate of Name Reservation before filing highlighted",
    caption: "For an LLC, reserve the name first, then file the Certificate of Formation.",
    setup: async (page) => {
      await page.goto(LLC);
      await markText(page, "You must obtain a Certificate of Name Reservation [10A-1-4.02(f)] prior to filing your formation documents.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 3,
    alt: "Alabama Department of Revenue business privilege tax page with the sentence on the exemption for tax of $100 or less highlighted",
    caption: "If you have an LLC, check the business privilege tax rules. No return is required when the tax is $100 or less.",
    setup: async (page) => {
      await page.goto(BPT);
      await markText(
        page,
        "Taxpayers whose business privilege tax is calculated to be $100 or less are not required to file a Business Privilege Tax Return (BPTIN/CPT/PPT).",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
