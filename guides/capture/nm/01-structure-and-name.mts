import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const STRUCTURE = "https://biz.nm.gov/business-navigator/register-legal-business-structure/";

await captureStep("nm", "01-structure-and-name", [
  {
    n: 1,
    alt: "New Mexico Business Portal page on registering a business structure with the sentence that sole proprietorships do not have to register highlighted",
    caption:
      "A sole proprietorship does not register with the Secretary of State. An LLC does.",
    setup: async (page) => {
      await page.goto(STRUCTURE);
      await markText(
        page,
        "If you form a Sole Proprietorship or a General Partnership, you do NOT have to register.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
