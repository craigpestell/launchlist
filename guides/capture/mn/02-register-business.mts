import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// Statute pages: sos.mn.gov shows a Radware bot check to automated browsers (checked 2026-11-27).
const CERTIFICATE = "https://www.revisor.mn.gov/statutes/cite/333.01";
const FEES = "https://www.revisor.mn.gov/statutes/cite/333.055";

await captureStep("mn", "02-register-business", [
  {
    n: 1,
    alt: "Minnesota Statutes section 333.01 with the newspaper publication requirement for an assumed name certificate highlighted",
    caption: "Read the rule that an assumed name certificate is filed with the Secretary of State and then published.",
    setup: async (page) => {
      await page.goto(CERTIFICATE);
      await markText(page, "The certificate shall be published after it has been filed with the secretary of state in a qualified newspaper in the county in which the person has a principal or registered office for two successive issues.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Minnesota Statutes section 333.055 with the $30 assumed name filing fee highlighted",
    caption: "Check the assumed name filing fee and that the annual renewal has no fee.",
    setup: async (page) => {
      await page.goto(FEES);
      await markText(page, "The secretary of state shall charge and collect a fee of $30 for each filing submitted with respect to an assumed name except for the annual renewal, for which no fee will be charged.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
