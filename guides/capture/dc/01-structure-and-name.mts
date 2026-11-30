import { captureStep } from "../lib.mjs";
import { markText } from "../mark.mjs";

const LLC = "https://dlcp.dc.gov/node/1616716";
const LLC_FEES = "https://dlcp.dc.gov/node/1621921";

await captureStep("dc", "01-structure-and-name", [
  {
    n: 1,
    alt: "DLCP Domestic Limited Liability Company page with the sentence on filing articles of organization highlighted",
    caption: "If you are weighing an LLC, read how DLCP says to file the articles of organization.",
    setup: async (page) => {
      await page.goto(LLC);
      await markText(
        page,
        "To register domestic limited liability company in the District, customer shall deliver articles of organization form DLC-1 to the Superintendent for filing either by web or by mail / walk-in.",
      );
    },
    highlight: (page) => [page.locator("[data-guide-mark]")],
  },
  {
    n: 2,
    alt: "DLCP Corporations Division fees for limited liability companies with the certificate of organization fee highlighted",
    caption: "Check the LLC filing fee and the two-year report fee before you decide.",
    setup: async (page) => {
      await page.goto(LLC_FEES);
      await page
        .getByRole("row", { name: /Certificate of organization/i })
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [
      page.getByRole("row", { name: /Certificate of organization \$99/i }).first(),
      page.getByRole("row", { name: /Biennial report \$300/i }).first(),
    ],
  },
]);
