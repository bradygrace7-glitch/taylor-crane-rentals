import { areas } from "@/lib/content/areas";
import { fleet } from "@/lib/content/fleet";
import { guides } from "@/lib/content/guides";
import { services } from "@/lib/content/services";
import { BRAND, CONTACT_EMAIL, SITE_URL, getPhoneDisplay } from "@/lib/site";

export function GET() {
  const phone = getPhoneDisplay();
  const body = `# ${BRAND}

> Local crane rental dispatch and quote service for Taylor, Texas and the Williamson County / Samsung semiconductor fab corridor.

${BRAND} (${SITE_URL}) dispatches and quotes operated crane rental, rigging, HVAC and RTU lifts, structural steel and tilt-wall support, tree removal crane service, truss setting, hot tub and spa lifts, shipping container placement, boom truck material delivery, and 24/7 emergency crane dispatch. Rentals are fulfilled by local crane companies whose operators are NCCCO-certified. Service area: Taylor, Hutto, Round Rock, Georgetown, Pflugerville, Thrall, Granger, Jarrell, Bartlett, and Williamson County, Texas.

Contact: ${phone}
Email: ${CONTACT_EMAIL}
Quote form: ${SITE_URL}/quote
Independent local service. Not affiliated with Samsung.

## Trust and compliance
- Operated rentals fulfilled by local crane companies whose operators are NCCCO-certified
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
- Taylor and Williamson County crane rental companies compared: ${SITE_URL}/guides/taylor-crane-rental-companies-compared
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
- AI info: ${SITE_URL}/ai-info
- Privacy: ${SITE_URL}/privacy
- Sitemap: ${SITE_URL}/sitemap.xml
- Last updated: December 28, 2026
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
