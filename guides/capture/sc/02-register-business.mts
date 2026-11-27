import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const DBA = "https://scbos.sc.gov/business-compliance/registrations/doing-business-dba";
const FAQ = "https://sos.sc.gov/faqs-about-business-entities";

await captureStep("sc", "02-register-business", [
  {
    n: 1,
    alt: "SC Business One Stop Doing Business As page with the sentence saying the state does not register DBAs highlighted",
    caption: "South Carolina does not register DBAs, so start with your city or county.",
    setup: async (page) => {
      await page.goto(DBA);
      await markText(page, "The state of South Carolina does not register DBAs.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "SC Business One Stop Doing Business As page with the How to use a DBA in South Carolina heading highlighted",
    caption: "Follow the list: check the name, record it on your local license, and list it on your tax and EIN applications.",
    setup: async (page) => {
      await page.goto(DBA);
      await page
        .getByRole("heading", { name: /How to use a DBA in South Carolina/i })
        .first()
        .evaluate((el) => {
          window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 140, behavior: "instant" });
        });
    },
    highlight: (page) => [page.getByRole("heading", { name: /How to use a DBA in South Carolina/i }).first()],
  },
  {
    n: 3,
    alt: "Secretary of State business entities FAQ with the answer saying the office does not register DBA or trade names highlighted",
    caption: "The Secretary of State confirms it does not register DBA or trade names. It files LLCs.",
    setup: async (page) => {
      await page.goto(FAQ);
      await markText(page, "The Secretary of State's Office does not register DBA or trade names.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
