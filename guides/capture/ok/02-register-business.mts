import { captureStep } from "../lib.mjs";

const FEES = "https://oklahoma.gov/sos/businesses/business-services/fees.html";

await captureStep("ok", "02-register-business", [
  {
    n: 1,
    alt: "Oklahoma Secretary of State fee table with the Trade Name row highlighted",
    caption: "A Trade Name Report filed with the Secretary of State costs $25.",
    setup: async (page) => {
      await page.goto(FEES);
      await page
        .getByRole("row", { name: /^\s*Trade Name 18 OS/i })
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [page.getByRole("row", { name: /^\s*Trade Name 18 OS/i }).first()],
  },
  {
    n: 2,
    alt: "Oklahoma Secretary of State fee table with the Annual Certificates for an Oklahoma or foreign LLC row highlighted",
    caption: "If you form an LLC, budget $25 each year for its annual certificate.",
    setup: async (page) => {
      await page.goto(FEES);
      await page
        .getByRole("row", { name: /^\s*Annual Certificates - Oklahoma\/Foreign LLC/i })
        .first()
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
    },
    highlight: (page) => [
      page.getByRole("row", { name: /^\s*Annual Certificates - Oklahoma\/Foreign LLC/i }).first(),
    ],
  },
]);
