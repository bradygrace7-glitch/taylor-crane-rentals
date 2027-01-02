import type { FaqItem } from "@/lib/content/types";
import { faqPreview } from "@/lib/content/faqs";

export const homeServiceLines: Record<string, string> = {
  "all-terrain-crane-rental": "Roadable AT cranes for commercial and industrial radii.",
  "mobile-hydraulic-crane-rental": "Everyday truck cranes for HVAC, steel, and equipment.",
  "rough-terrain-crane-rental": "RT cranes for unfinished pads and pick-and-carry work.",
  "crawler-crane-rental": "Heavy, long-duration picks on prepared industrial pads.",
  "boom-truck-rental": "Lighter commercial picks, signs, and short-setback RTUs.",
  "heavy-rigging-machinery-moving": "Generators, chillers, skids, and indoor machinery moves.",
  "hvac-rooftop-unit-lifts": "RTU changeouts sized from weight, roof height, and setback.",
  "structural-steel-erection": "Operated cranes for commercial steel sequences.",
  "modular-tilt-wall-panel-erection": "Radius-sensitive panel and modular picks.",
  "emergency-crane-service": "24/7 storm, dock, and plant-downtime dispatch.",
  "tree-removal-crane-service": "Crane support for sectional tree picks over houses.",
  "truss-setting-crane-rental": "Roof truss lifts for Taylor-area framers.",
  "hot-tub-spa-pool-crane-lifts": "Over-the-house spa, swim spa, and pool-shell picks.",
  "shipping-container-placement": "Container sets a tilt-bed truck cannot reach.",
  "boom-truck-material-delivery": "Haul-and-set delivery for lumber, trusses, steel, and rooftop loads.",
};

export const homeFleetLines: Record<string, string> = {
  "30-ton-crane-rental": "Step-up from a boom truck for heavier HVAC and light steel.",
  "50-ton-crane-rental": "Core commercial class for mid-size RTUs, steel, and equipment.",
  "100-ton-crane-rental": "Longer radii, larger RTUs, and fab-support equipment.",
  "150-ton-crane-rental": "Heavy steel, tilt-wall, and industrial equipment.",
  "200-ton-heavy-lift-crane-rental": "Process equipment and planned corridor heavy lifts.",
  "operated-vs-bare-crane-rental": "Operated hourly rental versus equipment-only bare rental.",
};

export const homeUseCases = [
  {
    city: "Taylor and the Samsung fab corridor",
    href: "/areas/taylor-tx",
    body: "Taylor jobs mix Main Street commercial roofs, SH-79 retail, and industrial pads tied to semiconductor and supplier construction. Corridor picks often sit farther from a clean setup point than a downtown storefront, so 100-ton to 200-ton-plus all-terrain or crawler capacity is common once process equipment, duct banks, precast, and long steel enter the plan. Gate windows, orientation, insurance certificates, and a written lift plan belong on the quote before the crane rolls. Taylor Crane Rentals is an independent local dispatch and quote-matching service. It is not affiliated with Samsung.",
  },
  {
    city: "Hutto",
    href: "/areas/hutto-tx",
    body: "Hutto sits on US-79 between Taylor and Round Rock, with new retail roofs, warehouse steel, and unfinished pads. See Hutto crane rental for Innovation Corridor and clay-after-rain notes.",
  },
  {
    city: "Round Rock",
    href: "/areas/round-rock-tx",
    body: "Round Rock lifts are tighter: occupied retail, medical campuses, and street permits. See Round Rock crane rental for I-35, University Boulevard, and hospital-campus setups.",
  },
  {
    city: "Georgetown",
    href: "/areas/georgetown-tx",
    body: "Georgetown mixes square-adjacent alleys with I-35 and SH-130 industrial parks. See Georgetown crane rental for downtown permits and limestone ground checks.",
  },
  {
    city: "Pflugerville",
    href: "/areas/pflugerville-tx",
    body: "Pflugerville is heavy on commercial HVAC and light industrial sets along SH-130 and SH-45. See Pflugerville crane rental for parking-lot, fire-lane, and Sunday-window notes.",
  },
] as const;

const homeUniqueFaqs: FaqItem[] = [
  {
    q: "Which costs usually sit outside the hourly crane rate?",
    a: "Mobilization both ways, road permits, escorts, mats, riggers, a signal person, engineered lift plans, overtime, Sunday or holiday premiums, and after-hours emergency rates. Fuel surcharges appear on some Texas rate sheets. The written quote states the minimum and which adders apply to your pick.",
  },
  {
    q: "Can you support industrial lifts around Taylor without claiming to be Samsung’s contractor?",
    a: "Yes. Taylor Crane Rentals is a local crane rental dispatch and quote service for contractors working Taylor, Hutto, Thrall, Granger, and the wider Williamson County corridor. Rentals are fulfilled by local crane companies whose operators are NCCCO-certified. The service is independent and not affiliated with Samsung. Owner site rules, credentials, and lift-plan requirements are scoped during quoting.",
  },
];

export const homepageFaqs: FaqItem[] = [...faqPreview, ...homeUniqueFaqs];
