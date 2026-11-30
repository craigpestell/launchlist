import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// sosmt.gov and the filing portal (biz.sosmt.gov) show a firewall or bot check to
// automated browsers (checked 2026-11-27), so these shots use the Secretary of
// State's help center, which is readable.
const SOLE = "https://help.sosmt.gov/en/article/how-do-i-register-as-a-sole-proprietor-gpqio4/";
const ANNUAL = "https://help.sosmt.gov/en-us/article/how-do-i-file-my-annual-report-ywawrv/";

await captureStep("mt", "02-register-business", [
  {
    n: 1,
    alt: "Montana Secretary of State help article on registering an assumed business name with the $20 fee and five-year renewal highlighted",
    caption:
      "Follow the Secretary of State's steps to register an assumed business name online. The fee is $20 and the name renews every five years.",
    setup: async (page) => {
      await page.goto(SOLE);
      await page.getByText(/Registration of an assumed business name is/).first().waitFor({ timeout: 20000 });
      await markText(page, "Registration of an assumed business name is $20 and must be renewed every five years.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Montana Secretary of State help article on annual reports with the fee waiver for reports filed by April 15 highlighted",
    caption:
      "An LLC files an annual report each year. File between January 1 and April 15, when the Secretary of State waives the fee.",
    setup: async (page) => {
      await page.goto(ANNUAL);
      await page.getByText(/will waive the fee for all annual reports/).first().waitFor({ timeout: 20000 });
      await markText(
        page,
        "The Secretary of State's Office will waive the fee for all annual reports filed between January 1st and April 15th.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
