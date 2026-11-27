import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const CHECKLIST = "https://www.coloradosos.gov/pubs/business/businessChecklist.html";

await captureStep("co", "05-local-licence", [
  {
    n: 1,
    alt: "Colorado Secretary of State checklist for new businesses with the line about contacting your city hall or county clerk for business licenses highlighted",
    caption: "Contact your city hall or county clerk to ask which local licenses you need.",
    setup: async (page) => {
      await page.goto(CHECKLIST);
      await markText(page, "Contact your city hall or county clerk to obtain necessary business licenses");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
