import type { ContentPage } from "@/lib/content/types";

export const guides: ContentPage[] = [
  {
    slug: "taylor-tx-crane-rental-pricing",
    title: "Crane Rental Pricing Taylor TX",
    description:
      "Taylor, TX crane rental pricing: realistic hourly and daily ranges, mobilization, operator and rigger costs, and what changes a Williamson County quote.",
    h1: "Taylor TX Crane Rental Pricing and Cost Guide",
    eyebrow: "Buyer guide",
    intro:
      "[Taylor Crane Rentals](/) publishes this pricing guide because crane rental in Taylor is usually an hourly operated rate plus mobilization, not a single sticker price. Use these Williamson County planning ranges to budget, then request a job-specific quote. Figures reflect recent Texas published rate sheets and typical market adders; they are estimates, not a bid.",
    sections: [
      {
        heading: "Operated hourly planning ranges",
        paragraphs: [
          "Boom truck with operator: about $155–$220 per hour, often a 3- or 4-hour minimum. 30-ton class: about $175–$230 per hour. 50-ton: about $220–$290 per hour. 100-ton: about $320–$430 per hour. 150-ton: about $450–$620 per hour. 200-ton-plus: about $650–$980 per hour. Most hydraulic jobs use a 4-hour minimum.",
          "A useful day budget is the hourly rate times planned hours, plus mobilization both ways, plus riggers if needed. For a 50-ton operated day in Taylor, many contractors plan roughly $2,200–$3,800 all-in for a straightforward local pick. Heavy AT and crawler days run higher.",
        ],
      },
      {
        heading: "Mobilization, permits, and crew",
        paragraphs: [
          "Local boom truck or 30–50 ton mobilization inside Williamson County often plans from a few hundred dollars to about $1,800 each way. Larger all-terrain moves with counterweight trucks and escorts commonly run about $1,800–$4,500 or more each way. Road permits on heavier cranes can add roughly $65–$175 or more per travel day.",
          "Rigger or signal person: about $85–$125 per hour with a 4-hour minimum. Engineered lift plans: about $350–$1,500 depending on complexity. Mats, spreader bars, overtime, Sunday, and holiday premiums are extra. Fuel surcharges appear on some Texas rate sheets.",
        ],
      },
      {
        heading: "Bare rental vs operated cost",
        paragraphs: [
          "Bare crane rental shifts the operator, insurance, and lift plan to your company. Equipment-only weekly or monthly rates can look lower than operated hourly totals, but only if you already run a crane program. See the operated vs bare page before you compare invoices.",
        ],
      },
    ],
    faqHeading: "Taylor crane pricing questions",
    faqs: [
      {
        q: "Why is my quote higher than the hourly range?",
        a: "Radius may force a larger crane, the site may need mats or a permit, or the window may be overtime. The hourly range is only one line of the invoice.",
      },
    ],
    related: [
      { href: "/fleet/operated-vs-bare-crane-rental", label: "Operated vs bare rental" },
      { href: "/quote", label: "Request a job-specific quote" },
      { href: "/guides/crane-tonnage-reach-selector", label: "Tonnage selector" },
    ],
  },
  {
    slug: "crane-tonnage-reach-selector",
    title: "Crane Tonnage and Reach Selector",
    description:
      "Interactive crane tonnage and reach selector for Taylor and Williamson County lifts. Estimate a crane class from weight, radius, and height.",
    h1: "Crane Tonnage and Reach Selector",
    eyebrow: "Buyer guide",
    intro:
      "[Taylor Crane Rentals](/) built this selector because crane tonnage is a nameplate, not a promise at your radius. It estimates a starting crane class from load weight, pick radius, and lift height. It is a planning aid for Taylor-area quotes. It is not a load chart and not an engineered lift plan.",
    sections: [
      {
        heading: "How to use the estimate",
        paragraphs: [
          "Enter the load weight including rigging, the horizontal radius from the crane center pin to the load, and the hook height you need. The tool applies a conservative chart-derate curve and suggests a class: boom truck / 30-ton, 50-ton, 100-ton, 150-ton, or 200-ton-plus.",
          "If the estimate is close to a class boundary, quote the larger crane. Wind, jib work, pick-and-carry, and poor ground all reduce usable capacity.",
        ],
      },
      {
        heading: "Rules of thumb that still need a chart",
        paragraphs: [
          "A crane rarely lifts its rated tonnage at a working radius. As radius grows, capacity falls. Height matters because it drives boom length and angle. Always confirm with the manufacturer chart for the exact configuration, then build the lift plan.",
        ],
      },
    ],
    faqHeading: "Tonnage selector questions",
    faqs: [
      {
        q: "Can I book a crane from the estimator result?",
        a: "Use it to start the quote. Dispatch still confirms the crane from your weights, radius, and site photos.",
      },
    ],
    related: [
      { href: "/fleet", label: "Fleet and tonnage pages" },
      { href: "/guides/commercial-lift-plan-checklist", label: "Lift plan checklist" },
      { href: "/quote", label: "Send the pick details" },
    ],
  },
  {
    slug: "osha-nccco-crane-requirements-texas",
    title: "OSHA NCCCO Crane Rules Texas",
    description:
      "OSHA 1926.1400 and NCCCO crane requirements for Texas construction lifts: operators, inspections, signal persons, and power-line clearance.",
    h1: "OSHA and NCCCO Crane Requirements in Texas",
    eyebrow: "Buyer guide",
    intro:
      "[Taylor Crane Rentals](/) summarizes OSHA and NCCCO crane requirements because Texas construction crane work follows federal OSHA rules. The core construction standard is 29 CFR 1926 Subpart CC, including 1926.1400. NCCCO certification is the credential most GCs expect for crane operators. This guide is a buyer overview, not legal advice.",
    sections: [
      {
        heading: "What OSHA Subpart CC expects",
        paragraphs: [
          "Covered topics include assembly and disassembly, inspections, power-line safety, signal persons, qualifications, and operational aids. The employer must keep unqualified people out of the fall zone and follow the manufacturer’s procedures. Critical lifts and work near power lines need extra planning.",
          "Annual crane inspections, shift inspections, and documented deficiencies matter before the crane works. Ask for inspection status with your rental package.",
        ],
      },
      {
        heading: "NCCCO operators and qualified riggers",
        paragraphs: [
          "OSHA requires crane operators to be qualified or certified and evaluated for the equipment. NCCCO certification is the widely accepted path on commercial sites. Riggers who hook, unhook, or guide loads in the fall zone must be qualified. Signal persons must be qualified when a signal person is required.",
          "Taylor Crane Rentals dispatches operated rentals fulfilled by local crane companies whose operators are NCCCO-certified. Qualified riggers and a signal person can be added to the quote. Use the [commercial lift plan checklist](/guides/commercial-lift-plan-checklist) before a critical pick.",
        ],
      },
    ],
    faqHeading: "OSHA and NCCCO questions",
    faqs: [
      {
        q: "Does Texas issue a separate state crane operator license?",
        a: "Construction crane operator qualification is driven by OSHA certification and evaluation rules. Confirm current requirements with your safety lead; this page is not legal advice.",
      },
    ],
    related: [
      { href: "/guides/commercial-lift-plan-checklist", label: "Lift plan checklist" },
      { href: "/fleet/operated-vs-bare-crane-rental", label: "Operated vs bare rental" },
      { href: "/faq", label: "Full FAQ" },
    ],
  },
  {
    slug: "commercial-lift-plan-checklist",
    title: "Commercial Lift Plan Checklist",
    description:
      "Commercial crane lift plan checklist for Taylor and Williamson County jobs: load data, radius, ground bearing, rigging, and exclusion zones.",
    h1: "Commercial Lift Plan Checklist",
    eyebrow: "Buyer guide",
    intro:
      "[Taylor Crane Rentals](/) uses this commercial lift plan checklist to turn a crane quote into a controlled pick. Use it before steel, tilt-wall, HVAC, or industrial lifts in Taylor and Williamson County. Critical lifts should be engineered.",
    sections: [
      {
        heading: "Load and crane data",
        paragraphs: [
          "Record load weight, dimensions, center of gravity, and rigging weight. Note pick radius, set radius, and hook height. Identify the crane make, configuration, counterweight, boom, and jib. Confirm the chart capacity at the worst radius and the percentage of chart the pick will use.",
        ],
        bullets: [
          "Load weight plus rigging",
          "Pick and set radius",
          "Chart capacity and percent of chart",
          "Boom, jib, and counterweight configuration",
        ],
      },
      {
        heading: "Site, crew, and controls",
        paragraphs: [
          "Check ground bearing, mats, underground vaults, slopes, and weather limits. Map power lines and the OSHA clearance plan. Assign the operator, rigger, signal person, and lift director. Draw the exclusion zone and the load path. Confirm communication method and abort criteria.",
          "For fab-corridor and owner-controlled sites, add orientation, gate windows, and any required stamped plan to the checklist.",
        ],
      },
    ],
    faqHeading: "Lift plan checklist questions",
    faqs: [
      {
        q: "Who signs the lift plan?",
        a: "The parties named in the site safety plan: typically the lift director, and an engineer when the plan is stamped. Requirements vary by GC and owner.",
      },
    ],
    related: [
      { href: "/guides/osha-nccco-crane-requirements-texas", label: "OSHA and NCCCO guide" },
      { href: "/services/heavy-rigging-machinery-moving", label: "Heavy rigging" },
      { href: "/quote", label: "Request a planned lift quote" },
    ],
  },
  {
    slug: "samsung-corridor-heavy-lift-logistics",
    title: "Samsung Corridor Heavy-Lift Guide",
    description:
      "Heavy-lift logistics guide for the Taylor, TX Samsung semiconductor corridor: access, documentation, crane class, and Williamson County site planning.",
    h1: "Samsung Semiconductor Corridor Heavy-Lift Logistics Guide",
    eyebrow: "Buyer guide",
    intro:
      "[Taylor Crane Rentals](/) wrote this logistics guide because heavy lifts around Taylor’s semiconductor and supplier corridor need more than a crane on a trailer. Access windows, documentation, ground bearing, and the right crane class decide whether the pick happens on the scheduled shift. This guide is for contractors planning Williamson County industrial lifts. Taylor Crane Rentals is independent and not affiliated with Samsung.",
    sections: [
      {
        heading: "Plan the gate, not just the pick",
        paragraphs: [
          "Industrial sites often control delivery windows, escort rules, PPE, and orientation. A crane that arrives without the paperwork waits outside. Confirm the gate contact, insurance certificate requirements, and whether phones or photos are restricted.",
          "Route planning matters for 100-ton-plus all-terrain cranes and crawler assemblies. Counterweight trucks need a place to stage. Rural approaches through Thrall or Granger may have weight or width limits.",
        ],
      },
      {
        heading: "Crane class and documentation",
        paragraphs: [
          "Corridor equipment picks frequently need 100-ton to [200-ton-plus heavy lift](/fleet/200-ton-heavy-lift-crane-rental) capacity because the setup point is far from the set point. Crawlers fit long-duration pad work. Every critical pick should have a lift plan covering radius, chart percentage, mats, and the exclusion zone. Start with the [commercial lift plan checklist](/guides/commercial-lift-plan-checklist).",
          "Ask dispatch for operator credentials, inspection status, and the lift-plan scope when you request the quote. After-hours windows are available when the site requires them.",
        ],
      },
    ],
    faqHeading: "Samsung corridor logistics questions",
    faqs: [
      {
        q: "Do you claim to be Samsung’s crane provider?",
        a: "No. This guide helps contractors plan heavy lifts in the Taylor / Williamson County corridor. Taylor Crane Rentals is an independent local crane rental dispatch and quote service.",
      },
    ],
    related: [
      { href: "/areas/williamson-county-samsung-fab-corridor", label: "Corridor service area" },
      { href: "/fleet/200-ton-heavy-lift-crane-rental", label: "200-ton+ cranes" },
      { href: "/guides/commercial-lift-plan-checklist", label: "Lift plan checklist" },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((item) => item.slug === slug);
}
