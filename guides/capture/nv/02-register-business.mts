import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// The Secretary of State's site (nvsos.gov) shows an Imperva bot check to automated
// browsers (checked 2026-11-27), so these shots use a county clerk's pages instead.
const FFN = "https://www.clarkcountynv.gov/government/elected_officials/county_clerk/fictitious-firm-name";
const FEES = "https://www.clarkcountynv.gov/government/elected_officials/county_clerk/fees";

await captureStep("nv", "02-register-business", [
  {
    n: 1,
    alt: "Clark County Clerk Fictitious Firm Name page with the sentence about renewing every five years highlighted",
    caption:
      "File a fictitious firm name with your county clerk. This example is Clark County, where it is renewed every five years.",
    setup: async (page) => {
      await page.goto(FFN);
      await page.getByText("Clark County code requires").first().waitFor({ timeout: 20000 });
      await markText(
        page,
        "Clark County code requires that fictitious firm names be renewed five years from the date of filing.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Clark County Clerk fee schedule with the fictitious firm name filing row and its $25.00 fee highlighted",
    caption:
      "Check your county clerk's fee. Clark County charges $25 to file or renew (seen November 2026; confirm current fee).",
    setup: async (page) => {
      await page.goto(FEES);
      await page.getByText("New or renewal - filing fee").first().waitFor({ timeout: 20000 });
      await markText(page, "New or renewal - filing fee includes one uncertified copy");
    },
    highlight: (page) => [page.locator("[data-guide-mark]"), page.getByText("$25.00", { exact: true }).first()],
  },
]);
