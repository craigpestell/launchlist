import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// Shots use the state business portal. The fee list is on
// https://sos.idaho.gov/business-forms/, which sits behind Cloudflare, and the
// filing site sosbiz.idaho.gov loads a Cloudflare challenge script.
const DBA = "https://business.idaho.gov/dba/";
const REGISTER = "https://business.idaho.gov/register-a-business/";

await captureStep("id", "02-register-business", [
  {
    n: 1,
    alt: "Idaho business portal Assumed Business Name page with the note that a name filing gives no liability protection highlighted",
    caption: "Read the Assumed Business Name page, then file the name with the Secretary of State.",
    setup: async (page) => {
      await page.goto(DBA);
      await markText(page, "Registering only a business name does not offer liability protection");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Idaho business portal Register a Business page with the sentence that annual reports are free to file highlighted",
    caption: "Note that the state does not charge to file an annual report, and assumed names do not file one.",
    setup: async (page) => {
      await page.goto(REGISTER);
      await markText(
        page,
        "There is no charge to file your annual report and assumed business name registrations (DBAs) do not file an annual report.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
