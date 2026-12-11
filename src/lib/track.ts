import { sendGAEvent } from "@next/third-parties/google";
import { track as vercelTrack } from "@vercel/analytics";
import { splitLocale } from "@/lib/i18n/locales";

type Props = Record<string, string | boolean>;

/** Sends one event to both Google Analytics and Vercel Web Analytics. */
export function track(name: string, props: Props) {
  if (typeof window === "undefined") return;
  // GA only exists in production (NEXT_PUBLIC_GA_ID); without it the dataLayer is absent.
  if ("dataLayer" in window) sendGAEvent("event", name, props);
  vercelTrack(name, props);
}

/** The guide and step a path belongs to: "/es/tx/steps/ein" is tx + ein, "/topics/ip-address" is ip-address. */
export function pageContext(pathname: string) {
  const [locale, rest] = splitLocale(pathname);
  const parts = rest.split("/").filter(Boolean);
  const topic = parts[0] === "topics";
  const guide = (topic ? parts[1] : parts[0]) ?? "home";
  const i = parts.indexOf("steps");
  const step = i >= 0 ? parts[i + 1] : undefined;
  return { locale, guide, ...(step && { step }) };
}

/** Government hosts: US .gov and state .us, Canada.ca and .gc.ca, and provincial, territorial and city sites. */
const GOV =
  /(\.gov|\.gc\.ca|\.us|^canada\.ca|(^|\.)gov\.[a-z]{2}\.ca|(^|\.)gouv\.qc\.ca|(^|\.)(alberta|saskatchewan|ontario|quebec|revenuquebec|novascotia|princeedwardisland|yukon|gnb|snb|toronto|ottawa|montreal|vancouver|calgary|edmonton|winnipeg|halifax|regina|saskatoon|whitehorse|yellowknife|iqaluit|stjohns|charlottetown|fredericton|victoria)\.ca)$/;

export const isGovHost = (host: string) => GOV.test(host.replace(/^www\./, ""));
