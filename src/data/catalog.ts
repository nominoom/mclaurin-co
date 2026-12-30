export type CategoryKey = 'equipment' | 'lifestyle' | 'accessories' | 'shop-all';

export interface PagerSlide {
  id: CategoryKey;
  index: string;
  label: string;
  tag: string;
  headline: string;
  subline: string;
  verticalCaption: string;
  metaLeft: string;
  metaRight: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  accentInverted?: boolean;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Exclude<CategoryKey, 'shop-all'>;
  price: number;
  tag?: string;
  description: string;
  specs: string[];
  sizes: string[];
  image: string;
}

export interface GuidanceProgram {
  id: string;
  code: string;
  title: string;
  cadence: string;
  price: string;
  focus: string;
  deliverables: string[];
}

export interface LiftingSocial {
  id: string;
  code: string;
  date: string;
  day: string;
  title: string;
  location: string;
  spotsLeft: number;
  focus: string;
}

export const PAGER_SLIDES: PagerSlide[] = [
  {
    id: 'equipment',
    index: '001',
    label: 'Equipment',
    tag: 'IRON / HARDWARE',
    headline: 'Precision iron built for heavy sessions.',
    subline:
      'Calibrated plates, aggressive knurling, and 13mm lever support engineered to disappear under maximal load.',
    verticalCaption: 'MCLAURIN CO / MATERIALS OF STRENGTH',
    metaLeft: 'FOR AUTHENTICATION OF MCLAURIN HARDWARE — SERIES 01',
    metaRight: 'WINTER / SPRING COLLECTION 2026',
    image: '/images/cat-equipment.jpg',
    imageAlt: 'McLaurin Co matte black Olympic barbell, calibrated plates, and lever belt',
    highlights: ['20kg Competition Bars', '13mm Lever Belts', 'Calibrated Cast Iron'],
  },
  {
    id: 'lifestyle',
    index: '002',
    label: 'Lifestyle',
    tag: 'APPAREL / UNIFORM',
    headline: 'Heavyweight uniforms for the floor and beyond.',
    subline:
      '500GSM washed-black pump covers, architectural boxy tees, and monochrome training silhouettes cut for athletic frames.',
    verticalCaption: 'MCLAURIN CO / STUDIO UNIFORM 02',
    metaLeft: 'HEAVYWEIGHT COTTON & TECHNICAL KNITS — DROP 02',
    metaRight: 'CUT FOR ATHLETIC PROPORTIONS',
    image: '/images/cat-lifestyle.jpg',
    imageAlt: 'Weightlifter in McLaurin Co oversized heavyweight monochrome hoodie',
    highlights: ['500GSM Pump Covers', 'Raw-Edge Cuts', 'Monochrome Palette'],
  },
  {
    id: 'accessories',
    index: '003',
    label: 'Accessories',
    tag: 'GRIP / ESSENTIALS',
    headline: 'Tactile grip systems & gym floor essentials.',
    subline:
      'High-tension woven lifting straps, competition chalk blocks, wrist wraps, and insulated matte vessels.',
    verticalCaption: 'MCLAURIN CO / TACTILE SYSTEMS 03',
    metaLeft: 'ZERO-SLIP GRIP ARCHITECTURE — SERIES 03',
    metaRight: 'TESTED ON HEAVY PULLS',
    image: '/images/cat-accessories.jpg',
    imageAlt: 'McLaurin Co black leather lifting grips, woven cotton straps, and chalk block',
    highlights: ['Figure-8 & Lasso Straps', 'Competition Chalk', 'Stiff Wrist Wraps'],
    accentInverted: true,
  },
  {
    id: 'shop-all',
    index: '004',
    label: 'Shop All',
    tag: 'FULL ARCHIVE',
    headline: 'The complete McLaurin Co. system.',
    subline:
      'Every piece of hardware, apparel, and tactile gear curated by Emcee McLaurin — unified in stark monochrome.',
    verticalCaption: 'MCLAURIN CO / COMPLETE ARCHIVE 04',
    metaLeft: 'ALL CATEGORIES — LIMITED SMALL-BATCH RUNS',
    metaRight: 'WORLDWIDE DISPATCH',
    image: '/images/hero-athlete.jpg',
    imageAlt: 'Athlete training with matte black barbell in monochrome studio',
    highlights: ['Hardware + Apparel', 'Small-Batch Drops', 'Athlete Verified'],
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'eq-lever-belt',
    sku: 'MC-EQ-01',
    name: 'Monolith 13mm Lever Belt',
    category: 'equipment',
    price: 165,
    tag: 'FLAGSHIP',
    description:
      'Full-grain matte black vegetable-tanned leather with a bead-blasted steel quick-release lever buckle. IPF-spec 13mm thickness for unyielding midline stability.',
    specs: ['13mm full-grain sole leather', 'Matte obsidian stainless lever', 'Lifetime buckle warranty'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/cat-equipment.jpg',
  },
  {
    id: 'eq-knurl-bar',
    sku: 'MC-EQ-02',
    name: 'Series 01 Power Bar — 20kg',
    category: 'equipment',
    price: 385,
    tag: 'LIMITED',
    description:
      '29mm stiff shaft with mountain-cut volcano knurling, dual IPF/IWF markings, and black zinc oxide sleeves built to handle 1,500 lb static loads.',
    specs: ['205,000 PSI tensile steel', '29mm diameter / zero whip', 'Bronze bushing spin'],
    sizes: ['20KG'],
    image: '/images/guidance-training.jpg',
  },
  {
    id: 'eq-sleeve-pair',
    sku: 'MC-EQ-03',
    name: '7mm Neoprene Knee Sleeves',
    category: 'equipment',
    price: 78,
    description:
      'Dense competition-grade neoprene engineered for heavy squats with reinforced flat-lock seams and subtle tonal McLaurin wordmark.',
    specs: ['7mm high-density neoprene', '30cm competition length', 'Sold as pair'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/hero-athlete.jpg',
  },
  {
    id: 'ls-pump-hoodie',
    sku: 'MC-LS-01',
    name: '500GSM Architectural Pump Hoodie',
    category: 'lifestyle',
    price: 118,
    tag: 'BESTSELLER',
    description:
      'Drop-shoulder heavyweight French terry in pigment-washed charcoal black. Structured double-lined hood with tonal embroidered "mclaurin." chest mark.',
    specs: ['500GSM 100% combed cotton', 'Boxy drop-shoulder drape', 'Pre-shrunk enzyme wash'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: '/images/cat-lifestyle.jpg',
  },
  {
    id: 'ls-studio-tee',
    sku: 'MC-LS-02',
    name: 'Heavyweight Training Tee — 002',
    category: 'lifestyle',
    price: 54,
    description:
      '310GSM structured jersey cut wide through the chest and lats with a thick ribbed mock-neck collar that never loses tension.',
    specs: ['310GSM heavy jersey', 'High-density back spec print', 'Matte black / Bone white'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/socials-club.jpg',
  },
  {
    id: 'ls-mesh-short',
    sku: 'MC-LS-03',
    name: '5" Double-Layer Lifting Short',
    category: 'lifestyle',
    price: 68,
    description:
      'Above-the-knee cut engineered for unrestricted squat depth with matte metal aglets, deep zip pockets, and breathable dual-mesh construction.',
    specs: ['5-inch athletic inseam', 'YKK concealed zip pockets', 'Anti-chafe inner liner'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/hero-athlete.jpg',
  },
  {
    id: 'ac-grip-straps',
    sku: 'MC-AC-01',
    name: 'Tactile Woven Lifting Straps',
    category: 'accessories',
    price: 34,
    tag: 'ESSENTIAL',
    description:
      'Heavy-duty dual-ply cotton webbing with neoprene wrist cushioning and triple-box stitching for heavy deadlifts and rowing sessions.',
    specs: ['24" extended wrap length', 'Reinforced box-stitching', 'Zero-slip matte weave'],
    sizes: ['ONE SIZE'],
    image: '/images/cat-accessories.jpg',
  },
  {
    id: 'ac-wrist-wraps',
    sku: 'MC-AC-02',
    name: 'Stiff Competition Wrist Wraps',
    category: 'accessories',
    price: 38,
    description:
      '24-inch cast-like elastic support built for maximal bench and overhead pressing, finished with heavy industrial hook-and-loop closures.',
    specs: ['24" heavy stiffness rating', 'Reinforced thumb loop', 'Black on black weave'],
    sizes: ['24 IN'],
    image: '/images/cat-accessories.jpg',
  },
  {
    id: 'ac-chalk-pack',
    sku: 'MC-AC-03',
    name: 'Pure Magnesium Chalk Block (4-Pack)',
    category: 'accessories',
    price: 24,
    description:
      'Lab-grade 100% pure magnesium carbonate with zero fillers or drying agents. Packaged in a reusable matte black zip pouch.',
    specs: ['4 x 56g crisp blocks', 'Zero additives', 'Resealable studio pouch'],
    sizes: ['4-PACK'],
    image: '/images/cat-equipment.jpg',
  },
];

export const GUIDANCE_PROGRAMS: GuidanceProgram[] = [
  {
    id: 'guide-1on1',
    code: 'G-01',
    title: '1-on-1 Strength & Hypertrophy',
    cadence: 'MONTHLY COACHING',
    price: '$220 / mo',
    focus: 'Custom block periodization, weekly video form audits, and direct check-ins with Emcee McLaurin.',
    deliverables: [
      'Bespoke 4-to-6 day split tailored to your leverages',
      '48-hour lift video breakdown & cueing',
      'Macro & recovery targets synced to training blocks',
    ],
  },
  {
    id: 'guide-powerbuild',
    code: 'G-02',
    title: '12-Week Powerbuilding Blueprint',
    cadence: 'SELF-GUIDED PROTOCOL',
    price: '$79 one-time',
    focus: 'Progressive overload architecture blending heavy compound SBD peaks with high-volume hypertrophy.',
    deliverables: [
      '12-week spreadsheet + RPE autoregulation tracker',
      'Warm-up, bracing & mobility sequence library',
      'Deload & peak week execution guide',
    ],
  },
  {
    id: 'guide-audit',
    code: 'G-03',
    title: 'Single Lift Mechanics Audit',
    cadence: 'ON-DEMAND REVIEW',
    price: '$45 / session',
    focus: 'Submit up to 3 working sets (Squat, Bench, or Deadlift) for a frame-by-frame biomechanical teardown.',
    deliverables: [
      'Annotated slow-motion voiceover breakdown',
      '3 corrective accessory drills prescribed',
      'Delivered within 72 hours',
    ],
  },
];

export const LIFTING_SOCIALS: LiftingSocial[] = [
  {
    id: 'soc-01',
    code: 'SOC // 014',
    date: 'JAN 18',
    day: 'SAT · 10:00 AM',
    title: 'Saturday Heavy Session + Espresso Bar',
    location: 'Detroit Warehouse Studio — Bay 04',
    spotsLeft: 6,
    focus: 'Open deadlift & squat platforms, community PR bell, monochrome film shoot.',
  },
  {
    id: 'soc-02',
    code: 'SOC // 015',
    date: 'FEB 01',
    day: 'SAT · 11:30 AM',
    title: 'Back Day Collective & Form Clinic',
    location: 'Ironworks Lab — Ann Arbor, MI',
    spotsLeft: 11,
    focus: 'Guided back-routine workshop led by @emcee.mclaurin + early drop try-ons.',
  },
  {
    id: 'soc-03',
    code: 'SOC // 016',
    date: 'FEB 15',
    day: 'SUN · 09:00 AM',
    title: 'Lift & Cold Plunge Recovery Social',
    location: 'McLaurin Co. Pop-Up Loft',
    spotsLeft: 4,
    focus: 'Upper hypertrophy session followed by contrast therapy and community hang.',
  },
];
