import { captureStep } from "../lib.mjs";

const HOME = "https://geauxbiz.sos.la.gov/";

await captureStep("la", "05-local-licence", [
  {
    n: 1,
    alt: "geauxBIZ home page with the business license checklist link highlighted",
    caption: "Open the geauxBIZ business license checklist to list possible licenses for your industry and parish.",
    setup: async (page) => {
      await page.goto(HOME);
    },
    highlight: (page) => [page.getByRole("link", { name: /business license checklist/i }).first()],
  },
]);
