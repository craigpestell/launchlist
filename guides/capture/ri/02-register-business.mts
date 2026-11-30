import type { Locator } from "playwright";
import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// www.sos.ri.gov is served through Cloudflare. It answered curl with no bot check
// (checked 2026-11-27), but a headless browser was not tried.
const REGISTER =
  "https://www.sos.ri.gov/divisions/business-services/ri-trade-names/register-trade-name";
const RENEWAL =
  "https://www.sos.ri.gov/divisions/business-services/ri-trade-names/maintain-update-trade-name/annual-renewal";
const ANNUAL_REPORT =
  "https://www.sos.ri.gov/divisions/business-services/ri-business/file-your-annual-report";

async function scrollToLocator(target: Locator): Promise<void> {
  await target.evaluate((el) => {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 300,
      behavior: "instant",
    });
  });
}

await captureStep("ri", "02-register-business", [
  {
    n: 1,
    alt: "RI Department of State Register a Trade Name page with the sentence giving the $20 filing fee highlighted",
    caption: "Register your trade name online with the Department of State. The filing fee is $20.",
    setup: async (page) => {
      await page.goto(REGISTER);
      await page.getByText("The filing fee to register a new trade name").first().waitFor({ timeout: 20000 });
      await markText(page, "The filing fee to register a new trade name is $20.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "RI Department of State File Annual Renewal page with the sentence saying renewals are free highlighted",
    caption: "Renew the trade name each year between September 1 and November 30. The renewal is free.",
    setup: async (page) => {
      await page.goto(RENEWAL);
      await page.getByText("Annual renewals are free to file").first().waitFor({ timeout: 20000 });
      await markText(page, "Annual renewals are free to file and do not ask for financial information.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 3,
    alt: "RI Department of State annual report table with the Limited Liability Company row highlighted",
    caption: "If you formed an LLC, file its annual report between February 1 and May 1. The fee is $50.",
    setup: async (page) => {
      await page.goto(ANNUAL_REPORT);
      const row = page.getByRole("row", { name: /Limited Liability Company \(LLC\)/i }).first();
      await row.waitFor({ timeout: 20000 });
      await scrollToLocator(row);
    },
    highlight: (page) => [
      page.getByRole("row", { name: /Limited Liability Company \(LLC\)/i }).first(),
    ],
  },
]);
