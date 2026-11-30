import type { Locator } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const FEES = "https://sdsos.gov/general-information/filing-fees.aspx";
const DBA =
  "https://sosenterprise.sd.gov/BusinessServices/Fictitious/FictitiousHome.aspx";

// The capture library does not scroll, so bring the target into view.
async function scrollToLocator(target: Locator): Promise<void> {
  await target.evaluate((el) => {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 300,
      behavior: "instant",
    });
  });
}

await captureStep("sd", "02-register-business", [
  {
    n: 1,
    alt: "South Dakota Secretary of State filing fees page with the DBA business name registration fee highlighted",
    caption:
      "Find the Register a DBA (Fictitious) Business Name table: (1) the registration fee and (2) the renewal fee.",
    setup: async (page) => {
      await page.goto(FEES);
      await scrollToLocator(
        page
          .getByRole("heading", { name: /Register a DBA \(Fictitious\) Business Name/ })
          .first(),
      );
    },
    highlight: (page) => [
      page
        .getByRole("row", { name: /^DBA \(Fictitious\) Business Name Registration/ })
        .first(),
      page.getByRole("row", { name: /Renewal of DBA \(Fictitious\)/ }).first(),
    ],
  },
  {
    n: 2,
    alt: "South Dakota Secretary of State DBA business name services page with the Register a New DBA option highlighted",
    caption:
      "Open DBA business name services and choose Register a New DBA. Renewals are listed below it.",
    setup: async (page) => {
      await page.goto(DBA);
      await markText(
        page,
        "File for a new DBA - Business Name online by entering the required information.",
      );
    },
    highlight: (page) => [
      page.getByRole("link", { name: /Register a New DBA/ }).first(),
      page.locator("[data-guide-mark]"),
    ],
  },
]);
