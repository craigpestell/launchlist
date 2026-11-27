import { captureStep } from "../lib.mjs";

const LICENSES =
  "https://business.ct.gov/knowledge-base/articles/business-licenses-and-permits";

await captureStep("ct", "05-local-licence", [
  {
    n: 1,
    alt: "Business.CT.gov Business licenses and permits page with the New Business Checklist link highlighted",
    caption:
      "Use the New Business Checklist to see which state licenses a business like yours needs.",
    setup: async (page) => {
      await page.goto(LICENSES);
      await page
        .getByRole("main")
        .getByRole("link", { name: /New Business Checklist/i })
        .first()
        .evaluate((el) =>
          window.scrollTo({
            top: el.getBoundingClientRect().top + window.scrollY - 140,
            behavior: "instant",
          }),
        );
    },
    highlight: (page) => [
      page
        .getByRole("main")
        .getByRole("link", { name: /New Business Checklist/i })
        .first(),
    ],
  },
]);
