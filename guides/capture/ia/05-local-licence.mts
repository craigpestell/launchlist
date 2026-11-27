import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const LICENSE = "https://www.iowaeda.com/small-business/business-license/";

await captureStep("ia", "05-local-licence", [
  {
    n: 1,
    alt: "Iowa Economic Development Authority Business License Information Center page with the sentence saying Iowa has no general business license highlighted",
    caption: "Iowa has no general business license. Follow the link to the Business License Information Center to search by activity.",
    setup: async (page) => {
      await page.goto(LICENSE);
      await markText(page, "Iowa does not have a “general business license.”");
    },
    highlight: (page) => [
      page.locator("[data-guide-mark]"),
      page.getByRole("link", { name: /Business License Information Center/ }).first(),
    ],
  },
]);
