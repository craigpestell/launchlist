import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const LICENSES =
  "https://business4.wv.gov/startmybusiness/Pages/OccProSpecLicensePermit.aspx";

await captureStep("wv", "05-local-licence", [
  {
    n: 1,
    alt: "Business4WV licenses and permits page with the sentence about local business licenses highlighted",
    caption:
      "The state's business site says most cities and counties require a local license or permit. Use its links to contact yours.",
    setup: async (page) => {
      await page.goto(LICENSES);
      await markText(
        page,
        "Most cities and counties require a local business license or permit to operate legally within city or county limits.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
]);
