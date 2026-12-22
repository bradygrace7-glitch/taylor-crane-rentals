import { areas } from "@/lib/content/areas";
import { fleet } from "@/lib/content/fleet";
import { guides } from "@/lib/content/guides";
import { services } from "@/lib/content/services";

export const corePaths = ["/", "/quote", "/faq", "/privacy", "/ai-info"] as const;

export function allPublicPaths(): string[] {
  return [
    ...corePaths,
    "/services",
    ...services.map((item) => `/services/${item.slug}`),
    "/fleet",
    ...fleet.map((item) => `/fleet/${item.slug}`),
    "/areas",
    ...areas.map((item) => `/areas/${item.slug}`),
    "/guides",
    "/guides/taylor-crane-rental-companies-compared",
    ...guides.map((item) => `/guides/${item.slug}`),
  ];
}
