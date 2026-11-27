import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

// The Iowa Secretary of State site (sos.iowa.gov) shows a bot check to automated
// browsers (checked 2026-11-27), and the Iowa Code is published as PDF only, so
// these shots use one county recorder's page as an example. Forms differ by county.
const RECORDER = "https://washingtoncounty.iowa.gov/308/Trade-Name-Forms";

await captureStep("ia", "02-register-business", [
  {
    n: 1,
    alt: "Washington County, Iowa Recorder Trade Name Forms page with the sentence about recording trade names for sole proprietorships highlighted",
    caption: "Sole proprietors record a trade name with their county recorder. This example is Washington County; use your own county's page.",
    setup: async (page) => {
      await page.goto(RECORDER);
      await markText(page, "records, maintains and retrieves trade names for Sole Proprietorships or Co-Partnerships.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "Washington County, Iowa Recorder Trade Name Forms page with the recording fee sentence highlighted",
    caption: "Check the recording fee and download your county's trade name form.",
    setup: async (page) => {
      await page.goto(RECORDER);
      await markText(page, "The recording fee for a Trade Name is $7.00 for the first page and $5.00 for each additional page.");
    },
    highlight: (page) => [page.locator("[data-guide-mark]"), page.getByRole("link", { name: /Trade Name Form/ }).first()],
  },
]);
