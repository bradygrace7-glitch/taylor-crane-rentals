export const SITE_URL = "https://taylorcranerentals.com";
export const BRAND = "Taylor Crane Rentals";
export const BRAND_SHORT = "Taylor Crane";
export const DEFAULT_PHONE_DISPLAY = "(512) 555-0194";
export const DEFAULT_PHONE_HREF = "tel:+15125550194";
export const CONTACT_EMAIL = "dispatch@taylorcranerentals.com";
export const CONTACT_EMAIL_HREF = "mailto:dispatch@taylorcranerentals.com";

export function getPhoneDisplay(): string {
  return process.env.NEXT_PUBLIC_PHONE_DISPLAY?.trim() || DEFAULT_PHONE_DISPLAY;
}

export function getPhoneHref(): string {
  const href = process.env.NEXT_PUBLIC_PHONE_HREF?.trim() || DEFAULT_PHONE_HREF;
  return href.startsWith("tel:") ? href : DEFAULT_PHONE_HREF;
}

export const SERVICE_CITIES = [
  "Taylor",
  "Hutto",
  "Round Rock",
  "Georgetown",
  "Pflugerville",
  "Thrall",
  "Granger",
  "Jarrell",
] as const;

export const TRUST_SIGNALS = [
  {
    title: "NCCCO-certified operators",
    body: "Operated rentals are fulfilled by local crane companies whose operators are NCCCO-certified for Texas commercial and industrial jobsites.",
  },
  {
    title: "OSHA 1926.1400 planning",
    body: "Quoted lifts are planned to OSHA crane and derrick rules, including assembly, inspections, and qualified signal persons.",
  },
  {
    title: "Engineered lift plans",
    body: "Critical picks, steel, tilt-wall, and fab-corridor work get a written lift plan covering radius, capacity, ground bearing, and rigging.",
  },
  {
    title: "24/7 dispatch",
    body: "Emergency crane requests and after-hours industrial calls are dispatched around the clock across Williamson County.",
  },
] as const;

export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/fleet", label: "Fleet" },
  { href: "/areas", label: "Service Areas" },
  { href: "/guides", label: "Guides" },
  { href: "/guides/taylor-crane-rental-companies-compared", label: "Compare" },
  { href: "/faq", label: "FAQ" },
  { href: "/quote", label: "Get a Quote" },
] as const;
