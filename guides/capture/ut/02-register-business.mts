import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const DBA = "https://commerce.utah.gov/corporations/business-entities/dba/";
const LLC = "https://commerce.utah.gov/corporations/business-entities/domestic-limited-liability-company/";
const RENEW = "https://commerce.utah.gov/corporations/faqs/how-to-renew-a-business/";

await captureStep("ut", "02-register-business", [
  {
    n: 1,
    alt: "Utah Division of Corporations Doing Business As page with the page heading highlighted",
    caption: "Start on the Division of Corporations DBA page to register an assumed name with the state.",
    setup: async (page) => {
      await page.goto(DBA);
    },
    highlight: (page) => [page.getByRole("heading", { name: "Doing Business As (DBA)" }).first()],
  },
  {
    n: 2,
    alt: "Utah Division of Corporations Domestic Limited Liability Company page with the page heading highlighted",
    caption: "If you chose an LLC, start on the Domestic Limited Liability Company page instead.",
    setup: async (page) => {
      await page.goto(LLC);
    },
    highlight: (page) => [page.getByRole("heading", { name: "Domestic Limited Liability Company" }).first()],
  },
  {
    n: 3,
    alt: "Utah Division of Corporations renewal page with the renewal due dates highlighted",
    caption: "Note when you renew: every year for an LLC, every 3 years for a DBA.",
    setup: async (page) => {
      await page.goto(RENEW);
      await markText(page, "The renewal is due one year from the date of registration and due annually thereafter");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
