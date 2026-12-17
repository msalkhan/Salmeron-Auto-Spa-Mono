export const BUSINESS_INFO = {
  name: 'Salmeron Auto Spa',
  category: 'Auto Detailing & Hand Car Wash',
  location: 'Porter, TX 77365, United States',
  shortLocation: 'PORTER, TX 77365',
  serviceArea: 'Porter, Kingwood, New Caney, Humble, Valley Ranch & North Houston, TX',
  communities: [
    'Porter',
    'Kingwood',
    'New Caney',
    'Humble',
    'Valley Ranch',
    'Spring',
    'North Houston',
  ],
  hoursSummary: 'Monday – Saturday: 9:00 AM – 5:00 PM | Sunday: Closed',
  hoursShort: 'OPEN MON–SAT · 9 AM – 5 PM',
  hoursMono: 'MON–SAT 09:00–17:00',
  phoneDisplay: '(346) 240-0173',
  phoneHref: 'tel:+13462400173',
  smsBase: 'sms:+13462400173',
} as const;

export const STUDIO_IMAGES = {
  heroTruck: {
    src: '/src/assets/images/hero_texas_truck_1797438705554.jpg',
    alt: 'Freshly hand-washed gloss black lifted Ford F-150 pickup truck under studio LED lighting at Salmeron Auto Spa in Porter, TX',
    caption: 'LIFTED FORD F-150 · MIRROR CLEARCOAT FINISH',
  },
  foamCannon: {
    src: '/src/assets/images/craft_foam_cannon_1797438706303.jpg',
    alt: 'Thick pH-neutral snow foam cannon pre-soak covering a black Chevrolet Tahoe RST SUV in a Porter, TX detailing bay',
    caption: 'CHEVROLET TAHOE RST · PH-NEUTRAL FOAM PRE-SOAK',
  },
  alloyWheel: {
    src: '/src/assets/images/craft_alloy_wheel_1797438707509.jpg',
    alt: 'Macro view of a deep-cleaned Ram 1500 alloy wheel, spotless brake caliper, and satin-dressed all-terrain tire',
    caption: 'RAM 1500 ALLOY · IRON DECON & SATIN TIRE DRESSING',
  },
  mirrorPaint: {
    src: '/src/assets/images/craft_mirror_paint_1797438707676.jpg',
    alt: 'Swirl-free mirror reflection across jet-black Dodge Challenger hood paintwork under studio detailing lights',
    caption: 'DODGE CHALLENGER · ZERO-SWIRL GLOSS SEALANT',
  },
  cleanInterior: {
    src: '/src/assets/images/craft_clean_interior_1797438709453.jpg',
    alt: 'Deep-cleaned perforated black leather pickup truck interior with UV-conditioned matte dash and freshly extracted floor mats',
    caption: 'FULL CABIN RESET · STEAM SANITIZATION & MATTE UV CARE',
  },
} as const;

export type ZoneId = 'exterior' | 'interior' | 'wheels' | 'headlights';

export interface TargetZone {
  id: ZoneId;
  code: string;
  label: string;
  shortTitle: string;
  summary: string;
  checklist: string[];
  smsLabel: string;
  pinPosition: {
    x: number;
    y: number;
  };
}

export const TARGET_ZONES: TargetZone[] = [
  {
    id: 'exterior',
    code: '01',
    label: '01 // EXTERIOR PAINT',
    shortTitle: 'Exterior Paint',
    summary: 'Foam bath, 2-bucket hand wash, iron/bug removal, gloss sealant',
    checklist: [
      'Thick pH-neutral foam cannon pre-soak',
      '2-bucket grit-guard microfiber hand wash',
      'Highway 59 bug & iron fallout decontamination',
      'Hydrophobic gloss paint sealant & hand dry',
    ],
    smsLabel: 'Exterior Paint (Foam Bath, Hand Wash, Bug/Iron Removal, Sealant)',
    pinPosition: { x: 29, y: 40 },
  },
  {
    id: 'interior',
    code: '02',
    label: '02 // INTERIOR CABIN',
    shortTitle: 'Interior Cabin',
    summary: 'Deep vacuum, steam sanitization, carpet extraction, leather & UV dash treatment',
    checklist: [
      'Deep crevice air-purge & full cabin vacuum',
      'High-temp steam sanitization on consoles & vents',
      'Hot-water carpet & seat fabric extraction',
      'Non-greasy matte leather & Texas UV dash conditioning',
    ],
    smsLabel: 'Interior Cabin (Deep Vacuum, Steam, Extraction, Leather & UV Care)',
    pinPosition: { x: 54, y: 31 },
  },
  {
    id: 'wheels',
    code: '03',
    label: '03 // WHEELS & TIRES',
    shortTitle: 'Wheels & Tires',
    summary: 'Brake-dust iron decon, wheel barrel scrub, fender wells, satin tire dressing',
    checklist: [
      'Dedicated iron-dissolving brake dust treatment',
      'Deep wheel barrel, lug nut & caliper brush scrub',
      'High-pressure lifted fender well & wheel arch degreasing',
      'Sling-free satin black tire sidewall dressing',
    ],
    smsLabel: 'Wheels & Tires (Brake-Dust Decon, Barrel Scrub, Fender Wells, Satin Dressing)',
    pinPosition: { x: 25, y: 74 },
  },
  {
    id: 'headlights',
    code: '04',
    label: '04 // HEADLIGHTS & TRIM',
    shortTitle: 'Headlights & Trim',
    summary: 'Oxidation removal, crystal lens clarity, faded black trim restoration',
    checklist: [
      'Multi-stage yellowing & haze oxidation removal',
      'Optical lens clarity polish + UV clear protection',
      'Sun-faded cowl, bed rail & bumper plastic restoration',
      'Streak-free interior & exterior automotive glass finish',
    ],
    smsLabel: 'Headlights & Trim (Oxidation Removal, Lens Clarity, Black Trim Restoration)',
    pinPosition: { x: 11, y: 50 },
  },
];

export const PREFERRED_DAYS = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
] as const;

export type PreferredDay = (typeof PREFERRED_DAYS)[number];

export interface DetailPackage {
  id: string;
  level: string;
  title: string;
  headerLabel: string;
  featured: boolean;
  tagline: string;
  bestFor: string;
  includes: string[];
}

export const DETAIL_PACKAGES: DetailPackage[] = [
  {
    id: 'level-01',
    level: 'LEVEL 01',
    title: 'HAND WASH',
    headerLabel: 'LEVEL 01 // HAND WASH',
    featured: false,
    tagline: 'Precision maintenance wash that protects your clearcoat between full details.',
    bestFor: 'Weekly & bi-weekly clean drivers, coupes, sedans, daily SUVs',
    includes: [
      'pH-neutral foam cannon pre-soak to lift road grit',
      'Two-bucket scratch-free microfiber hand wash',
      'Deep alloy wheel face clean & satin tire dressing',
      'Streak-free interior & exterior glass cleaning',
      'Quick interior cabin vacuum & dash wipe-down',
    ],
  },
  {
    id: 'level-02',
    level: 'LEVEL 02',
    title: 'FULL SPA DETAIL',
    headerLabel: 'LEVEL 02 // FULL SPA DETAIL',
    featured: true,
    tagline: 'Complete bumper-to-bumper exterior decon and full cabin steam & shampoo restoration.',
    bestFor: 'Family SUVs, daily commuters, leather interiors & show-ready shine',
    includes: [
      'Complete exterior chemical decon + clay-smooth prep',
      'Hydrophobic gloss paint sealant for Texas sun & rain',
      'Full interior steam sanitization & deep carpet shampoo',
      'Perforated leather deep clean & matte UV conditioning',
      'Wheel barrels, fender wells, door jambs & trim dressed',
    ],
  },
  {
    id: 'level-03',
    level: 'LEVEL 03',
    title: 'HEAVY-DUTY RESET',
    headerLabel: 'LEVEL 03 // HEAVY-DUTY RESET',
    featured: false,
    tagline: 'Built for lifted Texas trucks, muddy ranch rigs, heavy pet hair, and Highway 59 lovebugs.',
    bestFor: 'Lifted F-150 / Ram / Silverado trucks, work rigs, muddy SUVs',
    includes: [
      'Heavy Highway 59 lovebug, tar & baked-on mud removal',
      'Undercarriage wheel-well & lifted suspension arch flush',
      'Multi-pass pet hair extraction & stubborn stain removal',
      'Deep odor-neutralizing steam treatment throughout cabin',
      'Full exterior gloss sealant + faded black trim restoration',
    ],
  },
];

export interface GuaranteeItem {
  code: string;
  title: string;
  label: string;
  salmeronSpec: string;
  tunnelProblem: string;
}

export const NO_TUNNEL_GUARANTEE: GuaranteeItem[] = [
  {
    code: '01',
    title: 'ZERO SPINNING BRUSHES',
    label: '01 // ZERO SPINNING BRUSHES',
    salmeronSpec:
      'Every panel is washed exclusively by hand using clean plush microfiber mitts and grit-guarded buckets, keeping black paint and clearcoat swirl-free.',
    tunnelProblem:
      'Automated tunnel slaps trap sand from the muddy truck ahead of you and whip it across your hood at 400 RPM.',
  },
  {
    code: '02',
    title: 'PH-NEUTRAL FOAM & SEALANTS',
    label: '02 // PH-NEUTRAL FOAM & SEALANTS',
    salmeronSpec:
      'Thick pH-neutral pre-soak foam lubricates Texas dust before a mitt ever touches your paint, finished with durable UV-blocking gloss sealant.',
    tunnelProblem:
      'Harsh acidic tunnel detergents strip factory wax, dry out rubber window seals, and fade black plastic trim in Houston heat.',
  },
  {
    code: '03',
    title: 'FULL TRUCK & SUV COVERAGE',
    label: '03 // FULL TRUCK & SUV COVERAGE',
    salmeronSpec:
      'Lifted F-150s, wide offset tires, roof racks, tonneau covers, and Tahoes fit without height restrictions, and every wheel well and tailgate seam gets hand-finished.',
    tunnelProblem:
      'Conveyor rails scrape wide aftermarket alloy wheels, skip pickup truck beds, and miss deep fender arches completely.',
  },
  {
    code: '04',
    title: 'MON–SAT 9 AM – 5 PM IN PORTER',
    label: '04 // MON–SAT 9 AM – 5 PM IN PORTER',
    salmeronSpec:
      'Consistent local studio hours right in Porter, TX 77365 with direct call or text scheduling and no automated call centers. Talk straight to the detailer.',
    tunnelProblem:
      'Rushed 3-minute conveyor lines push volume over inspection, leaving wet water spots and missed bugs baked into your bumper.',
  },
];

export const WEEKLY_SCHEDULE = [
  { day: 'Monday', hours: '9:00 AM – 5:00 PM', open: true },
  { day: 'Tuesday', hours: '9:00 AM – 5:00 PM', open: true },
  { day: 'Wednesday', hours: '9:00 AM – 5:00 PM', open: true },
  { day: 'Thursday', hours: '9:00 AM – 5:00 PM', open: true },
  { day: 'Friday', hours: '9:00 AM – 5:00 PM', open: true },
  { day: 'Saturday', hours: '9:00 AM – 5:00 PM', open: true },
  { day: 'Sunday', hours: 'Closed', open: false },
] as const;

export function buildSmsHref(body: string): string {
  const encoded = encodeURIComponent(body.trim());
  return `${BUSINESS_INFO.smsBase}?body=${encoded}`;
}
