import type { FaqItem } from "@/lib/content/types";

export const homeUseCases = [
  {
    city: "Taylor and the Samsung fab corridor",
    body: "Taylor jobs mix Main Street commercial roofs, SH-79 retail, and industrial pads tied to semiconductor and supplier construction. Corridor picks often sit farther from a clean setup point than a downtown storefront, so 100-ton to 200-ton-plus all-terrain or crawler capacity is common once process equipment, duct banks, precast, and long steel enter the plan. Gate windows, orientation, insurance certificates, and a written lift plan belong on the quote before the crane rolls. Taylor Crane Rentals is an independent local dispatch and quote-matching service. It is not affiliated with Samsung.",
  },
  {
    city: "Hutto",
    body: "Hutto work sits between Taylor and Round Rock: new commercial roofs, warehouse steel, and unfinished pads with soft shoulders. Tell dispatch whether the crane will set up on pavement, gravel, or dirt. A truck crane fits a finished lot. A rough-terrain crane is the better arrival when the access road is still caliche or fill. US-79 keeps Hutto inside a short Williamson County mobilization, but rain-soaked clay can still force mats.",
  },
  {
    city: "Round Rock",
    body: "Round Rock lifts are often tighter than a rural pad. Occupied retail, medical campuses, office roofs, and downtown streets shrink the outrigger footprint and add traffic control. An RTU that looks like a boom-truck pick on paper can need a 50-ton or 100-ton crane once the machine sits across a parking lot. Street or lane occupancy frequently needs a city permit. Weekend and early-morning windows are common when the building stays open.",
  },
  {
    city: "Georgetown",
    body: "Georgetown combines square-adjacent commercial setups with newer corridors and industrial parks north of Austin. Downtown alleys and overhead lines punish a long boom. Limestone, fill, and recently backfilled utility trenches still need a ground check before outriggers go down. Supplier and logistics work feeding the Taylor corridor should be flagged on the quote so documentation and lift-plan scope are set early.",
  },
  {
    city: "Pflugerville",
    body: "Pflugerville is heavy on commercial HVAC, retail construction, and light industrial sets along SH-130 and SH-45. Parking-lot setups look simple until light poles, landscaping, fire lanes, and drive-thru canopies cut the crane pad. Multi-unit RTU changeouts can share one mobilization when the roof plan allows. Sunday windows are available when the site requires them and a crew is on the board.",
  },
] as const;

export const homeContractorFaqs: FaqItem[] = [
  {
    q: "What should a GC send before asking for a Taylor crane quote?",
    a: "Send load weight including rigging, dimensions, pick radius, set radius, hook height, job city, ground notes, overhead obstructions, preferred date, and whether the owner requires an engineered lift plan. Photos of the setup side and the set point save a site visit. Steel, tilt-wall, and fab-corridor jobs move faster with drawings or a panel schedule.",
  },
  {
    q: "How is crane size chosen if nameplate tonnage is not capacity?",
    a: "Capacity falls as radius grows. A 12,000 lb HVAC unit at a 70-foot radius can need a larger crane than a 20,000 lb pick at 25 feet. Dispatch starts from weight, radius, and height, then confirms against the manufacturer chart for the boom, jib, and counterweight that will actually be on the machine.",
  },
  {
    q: "When is operated rental the right buy versus bare crane rental?",
    a: "Most commercial customers book operated rental: crane plus an NCCCO-certified operator, billed hourly with a minimum. Bare rental is equipment only. It fits contractors who already employ certified operators, carry the insurance, and run their own lift plans. If you are unsure, start with operated rental.",
  },
  {
    q: "What site prep should be done before the crane arrives?",
    a: "Provide firm, level bearing for outriggers or tracks, a clear swing and assembly area, and a known path for counterweight trucks. Flag vaults, recently backfilled trenches, slopes, overhead lines, and wet clay. Mats or plates may be required. Street setups may need a city occupancy permit or TxDOT coordination for the oversize move.",
  },
  {
    q: "Which costs usually sit outside the hourly crane rate?",
    a: "Mobilization both ways, road permits, escorts, mats, riggers, a signal person, engineered lift plans, overtime, Sunday or holiday premiums, and after-hours emergency rates. Fuel surcharges appear on some Texas rate sheets. The written quote states the minimum and which adders apply to your pick.",
  },
  {
    q: "Can you support industrial lifts around Taylor without claiming to be Samsung’s contractor?",
    a: "Yes. Taylor Crane Rentals quotes operated cranes, rigging, and lift planning for contractors working Taylor, Hutto, Thrall, Granger, and the wider Williamson County corridor. The service is independent and not affiliated with Samsung. Owner site rules, credentials, and lift-plan requirements are scoped during quoting.",
  },
];
