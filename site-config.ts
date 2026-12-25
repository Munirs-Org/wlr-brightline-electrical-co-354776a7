/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "Brightline Electrical Co.",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Services","href":"/electrical-services"},{"label":"Areas","href":"/service-areas"},{"label":"Repair","href":"/emergency-electrical-repair"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"}] },
    cta: {"label":"Schedule a Free Electrical Estimate","href":"/contact","action":"open_modal","target":"popup-get-a-quote","variant":"pill"},
    topBar: {"background":"#3871b0","phone":"(512) 555-0194","email":"hello@brightlineelectricaltx.com","promoText":"Austin, TX · Round Rock, TX · Cedar Park, TX · Georgetown, TX · Pflugerville, TX"},
    headerBackground: "#101820",
    navAlignment: "center",
  },
  footer: {
    siteName: "Brightline Electrical Co.",
    columns: [{"title":"Service Areas","links":[{"label":"All Service Areas","href":"/service-areas"},{"label":"Austin, TX","href":"/contact?area=austin"},{"label":"Round Rock, TX","href":"/contact?area=round-rock"},{"label":"Cedar Park, TX","href":"/contact?area=cedar-park"},{"label":"Georgetown, TX","href":"/contact?area=georgetown"}]},{"title":"Company","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Blog","href":"/blog"},{"label":"Contact","href":"/contact"}]},{"title":"Explore","links":[{"label":"Services","href":"/electrical-services"},{"label":"Emergency Repair","href":"/emergency-electrical-repair"}]}],
    footerVariants: [],
    backgroundColor: "#18222c",
    logoImageSrc: "/assets/brand/logo.png",
    tagline: "Electrical panel upgrades, EV charger installation, recessed lighting, whole-home surge protection, outlet and switch repair, ceiling fan mounting, and emergency troubleshooting. Based in Austin, TX.",
    contact: {"phone":"(512) 555-0194","address":"2840 South Congress Avenue, Unit 104, Austin, TX 78704","serviceAreas":["Austin, TX","Round Rock, TX","Cedar Park, TX","Georgetown, TX","Pflugerville, TX"],"email":"hello@brightlineelectricaltx.com"},
    legal: "© 2026 Brightline Electrical Co.. All rights reserved.",
  },
};
