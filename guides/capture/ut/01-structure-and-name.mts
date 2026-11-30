import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const DBA = "https://commerce.utah.gov/corporations/business-entities/dba/";
const NAMES = "https://commerce.utah.gov/business-name-conventions-and-policies/";

await captureStep("ut", "01-structure-and-name", [
  {
    n: 1,
    alt: "Utah Division of Corporations DBA page with the sole proprietor description highlighted",
    caption: "Read how the Division of Corporations describes a sole proprietor, including personal liability for debts.",
    setup: async (page) => {
      await page.goto(DBA);
      await markText(page, "A Sole Proprietor is one individual in business alone.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Utah business name conventions page with the limited liability company name rule highlighted",
    caption: "Check the words an LLC name must include, and the rule for DBA names just above it.",
    setup: async (page) => {
      await page.goto(NAMES);
      await markText(page, "Limited Liability Company - The name must include");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
