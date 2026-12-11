"use client";

import { useEffect } from "react";
import { isGovHost, pageContext, track } from "@/lib/track";

/**
 * One click listener for the whole site. It reports:
 * - region_select: a region link on the home page (data-region, with
 *   data-source "map", "list" or "search");
 * - language_switch: a link in the language switcher (data-language);
 * - outbound_click: a link to another site, with its domain and whether it
 *   is a government site (gov), plus the guide and step it was on.
 */
export function TrackEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a");
      const href = link?.getAttribute("href");
      if (!link || !href) return;
      const here = pageContext(location.pathname);

      const region = link.getAttribute("data-region");
      if (region) {
        track("region_select", {
          region,
          source: link.getAttribute("data-source") ?? "list",
          locale: here.locale,
        });
        return;
      }

      const language = link.getAttribute("data-language");
      if (language) {
        track("language_switch", { from: here.locale, to: language, guide: here.guide });
        return;
      }

      let url: URL;
      try {
        url = new URL(href, location.href);
      } catch {
        return;
      }
      if (!/^https?:$/.test(url.protocol) || url.host === location.host) return;
      const domain = url.hostname.replace(/^www\./, "");
      track("outbound_click", { link_domain: domain, gov: isGovHost(domain), ...here });
    };
    // Capture phase, so it runs before navigation even when a handler stops propagation.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
