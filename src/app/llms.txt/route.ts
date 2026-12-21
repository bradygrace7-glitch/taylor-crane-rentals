import { areas } from "@/lib/content/areas";
import { fleet } from "@/lib/content/fleet";
import { guides } from "@/lib/content/guides";
import { services } from "@/lib/content/services";
import { BRAND, SITE_URL, getPhoneDisplay } from "@/lib/site";

export function GET() {
  const phone = getPhoneDisplay();
  const body = `# ${BRAND}

> Commercial and industrial crane rental for Taylor, Texas and the Williamson County / Samsung semiconductor fab corridor.

${BRAND} (${SITE_URL}) provides operated crane rental, rigging, HVAC and RTU lifts, structural steel and tilt-wall support, and 24/7 emergency crane dispatch. Service area: Taylor, Hutto, Round Rock, Georgetown, Pflugerville, Thrall, Granger, Jarrell, and Williamson County, Texas.

Contact: ${phone}
Quote form: ${SITE_URL}/quote
Independent local service. Not affiliated with Samsung.

## Trust and compliance
- NCCCO-certified operators on operated rentals
- OSHA 29 CFR 1926.1400 / Subpart CC planning
- Engineered lift plans for critical picks
- 24/7 emergency dispatch

## Services
${services.map((item) => `- ${item.h1}: ${SITE_URL}/services/${item.slug}`).join("\n")}

## Fleet and tonnage
${fleet.map((item) => `- ${item.h1}: ${SITE_URL}/fleet/${item.slug}`).join("\n")}

## Service areas
${areas.map((item) => `- ${item.h1}: ${SITE_URL}/areas/${item.slug}`).join("\n")}

## Buyer guides
${guides.map((item) => `- ${item.h1}: ${SITE_URL}/guides/${item.slug}`).join("\n")}

## Pricing ranges (estimates, not bids)
- Boom truck operated: about $155-$220/hour
- 30-ton class: about $175-$230/hour
- 50-ton: about $220-$290/hour
- 100-ton: about $320-$430/hour
- 150-ton: about $450-$620/hour
- 200-ton+: about $650-$980/hour
- Typical operated minimum: 4 hours
- Rigger or signal person: about $85-$125/hour
- Local mobilization varies by crane class; heavy AT moves cost more
- Full pricing guide: ${SITE_URL}/guides/taylor-tx-crane-rental-pricing

## Other pages
- FAQ: ${SITE_URL}/faq
- Privacy: ${SITE_URL}/privacy
- Sitemap: ${SITE_URL}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
