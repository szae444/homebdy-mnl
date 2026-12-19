export interface PriceOption {
  label: string;
  price: number;
  note?: string;
}

export interface SofaPiece {
  id: string;
  name: string;
  displayBreak: [string, string?];
  subtitle: string;
  category: 'Modular' | 'Lounge' | 'Architectural';
  startingPrice: number;
  priceUnit: string;
  priceOptions: PriceOption[];
  description: string;
  dimensions: string[];
  specs?: string[];
  materials: string[];
  materialNote?: string;
  disclaimer?: string;
  heroImage: string;
  gallery: { src: string; caption: string }[];
  featured?: boolean;
}

export interface MaterialSwatch {
  id: string;
  name: string;
  tier: 'Standard' | 'Upgrade';
  character: string;
  detail: string;
  image: string;
}

export interface ColorSwatch {
  name: string;
  hex: string;
}

export const INSTAGRAM_URL =
  'https://www.instagram.com/homebdymnl';

export const LOOKBOOK_DRIVE_URL =
  'https://drive.google.com/drive/folders/1VYL1zGVHPhmYjSLquE-H41dEmNS7ZcKS?usp=sharing';

export const STUDIO_COLORS: ColorSwatch[] = [
  { name: 'Slate Blue', hex: '#4B617A' },
  { name: 'Obsidian', hex: '#141414' },
  { name: 'Terracotta', hex: '#C05A2B' },
  { name: 'Charcoal', hex: '#5D6164' },
  { name: 'Burnt Sienna', hex: '#D45B12' },
  { name: 'Warm Ochre', hex: '#E3C069' },
  { name: 'Oxblood', hex: '#8C2D2B' },
  { name: 'Dove Gray', hex: '#B8B8B8' },
  { name: 'Pewter', hex: '#757778' },
  { name: 'Rust Clay', hex: '#A54328' },
  { name: 'Cobalt', hex: '#2F71A3' },
];

export const MATERIAL_SWATCHES: MaterialSwatch[] = [
  {
    id: 'gamuza',
    name: 'Gamuza',
    tier: 'Standard',
    character: 'Matte, velvety microfiber suede',
    detail: 'Soft matte hand-feel with quiet light absorption and everyday durability across curved seams.',
    image: './images/swatch-gamuza.jpg',
  },
  {
    id: 'leather',
    name: 'Leather',
    tier: 'Standard',
    character: 'Supple pebbled upholstery',
    detail: 'Wear-resistant, wipe-clean grain that sharpens architectural silhouettes and welted tailoring.',
    image: './images/swatch-leather.jpg',
  },
  {
    id: 'velvet',
    name: 'Velvet',
    tier: 'Upgrade',
    character: 'Luminous deep-pile plush',
    detail: 'Rich tonal sheen that catches daylight across tufted folds and sculpted contours.',
    image: './images/swatch-velvet.jpg',
  },
  {
    id: 'corduroy',
    name: 'Corduroy',
    tier: 'Upgrade',
    character: 'Plush wide-wale texture',
    detail: 'Tactile vertical ribs engineered for warmth, depth, and high-traffic lounging.',
    image: './images/swatch-corduroy.jpg',
  },
];

export const SOFA_CATALOG: SofaPiece[] = [
  {
    id: 'bolai',
    name: 'BOLAI',
    displayBreak: ['BO\\', 'LAI'],
    subtitle: 'Wrapped Tubular Modular Sofa',
    category: 'Architectural',
    startingPrice: 23000,
    priceUnit: 'Per Block',
    priceOptions: [
      { label: '1 Seater', price: 23000 },
      { label: '2 Seater', price: 42000 },
    ],
    description:
      'Inspired by the gesture of wrapping one soft form around another, Bolai pairs clear sculptural geometry with inviting, rounded proportions. Finalist of the Bolia Design Award 2024 concept series.',
    dimensions: ['Modular per-block configuration', 'Custom multi-block arrangements available'],
    specs: ['Soft rounded tubular cushions', 'Interlocking low-profile silhouette'],
    materials: ['Gamuza', 'Leather'],
    heroImage: './images/bolai-hero.jpg',
    gallery: [
      { src: './images/bolai-hero.jpg', caption: 'Living room composition' },
      { src: './images/bolai-duo.jpg', caption: 'Bouclé & terracotta study' },
      { src: './images/bolai-stack.jpg', caption: 'Colorway stack study' },
      { src: './images/bolai-side.jpg', caption: 'Low architectural profile' },
    ],
    featured: true,
  },
  {
    id: 'togo',
    name: 'TOGO',
    displayBreak: ['TO', 'GO'],
    subtitle: 'Iconic 1973 All-Foam Lounger',
    category: 'Lounge',
    startingPrice: 15000,
    priceUnit: 'Starting From',
    priceOptions: [
      { label: 'Footstool', price: 15000 },
      { label: 'Single (1 Seater)', price: 16000 },
      { label: 'Double (2 Seater)', price: 26000 },
      { label: 'Corner Sofa', price: 28000, note: 'Standard Corner ₱28,000–₱29,000' },
      { label: '3 Seater', price: 30000 },
      { label: '4 Seater', price: 42000 },
    ],
    description:
      'Conceived by Michel Ducaroy in 1973, the slouchy, pleated silhouette revolutionized modern lounging. Built for unhurried afternoon siestas and effortless comfort in contemporary or classic interiors.',
    dimensions: [
      'Single: H 700 × W 870 × D 1020 mm',
      'Seat Height: 380 mm · Weight: 11 kg (packaged)',
    ],
    specs: [
      'All-foam body-hugging construction',
      'Available in custom sizes & modular corner sets',
    ],
    materials: ['Gamuza', 'Leather', 'Velvet', 'Corduroy'],
    materialNote: 'Additional amount applies for Velvet, Suede, Bouclé, and Corduroy upholstery.',
    heroImage: './images/togo-hero.jpg',
    gallery: [
      { src: './images/togo-hero.jpg', caption: 'Warm ochre in sunlit interior' },
      { src: './images/togo-terracotta.jpg', caption: 'Single in terracotta' },
      { src: './images/togo-dove.jpg', caption: 'Single in dove gray' },
      { src: './images/togo-slate.jpg', caption: 'Single in slate blue' },
    ],
    featured: true,
  },
  {
    id: 'camaleonda',
    name: 'CAMALEONDA',
    displayBreak: ['CAMA', 'LEONDA'],
    subtitle: 'Modular Cloud Block System',
    category: 'Modular',
    startingPrice: 18000,
    priceUnit: 'Per Block',
    priceOptions: [
      { label: 'Single Block (90×90 cm)', price: 18000 },
      { label: '2-Block Set', price: 36000 },
      { label: '3-Block Sofa', price: 54000 },
      { label: '4-Block Lounge + Ottoman', price: 72000 },
    ],
    description:
      'Endless modular configurations for any gathering—rearrange seamlessly from a generous linear sofa into lounge chairs, corner sectionals, and freestanding ottomans.',
    dimensions: [
      'Per Block: W 90.0 × D 90.0 × H 65.0 cm',
      'Seat Height: 38.0 cm',
    ],
    specs: [
      'Deep-tufted cloud block geometry',
      'Reconfigurable carabiner & tie-down architecture',
    ],
    materials: ['Velvet', 'Leather'],
    materialNote: 'Additional amount applies for Velvet, Suede, Bouclé, and Corduroy upholstery.',
    disclaimer:
      'Not produced by or associated with the original designer(s) and associated parties. No claims are made on third-party trademarks.',
    heroImage: './images/camaleonda-hero.jpg',
    gallery: [
      { src: './images/camaleonda-hero.jpg', caption: 'Cognac corduroy sectional' },
      { src: './images/camaleonda-cobalt.jpg', caption: 'Cobalt velvet arrangement' },
      { src: './images/camaleonda-navy.jpg', caption: 'Midnight & slate configuration' },
      { src: './images/camaleonda-ivory.jpg', caption: 'Ivory modular set' },
    ],
    featured: true,
  },
  {
    id: 'teddy',
    name: 'TEDDY SOFA',
    displayBreak: ['TEDDY', 'SOFA'],
    subtitle: 'Convertible Modular Mattress Sofa',
    category: 'Modular',
    startingPrice: 35000,
    priceUnit: 'Per Seat',
    priceOptions: [
      { label: '1 Seater', price: 35000 },
      { label: '2 Seaters', price: 40000 },
      { label: '3 Seaters', price: 48000 },
      { label: '4 Seaters', price: 60000 },
    ],
    description:
      'Comprising two high-grade cold-foam mattresses and two angled cushions secured by chrome-plated iron bars, Teddy converts effortlessly from structured sofa to full lounge bed. Interchangeable cover sets extend its life sustainably.',
    dimensions: [
      'Overall: W 200 × D 100 × H 70 cm',
      'Seat Height: 34 cm · Seat Depth: 65 cm (Area 130×65 cm)',
    ],
    specs: [
      'All parts Oeko-Tex certified · Foam density T30 / ILD 45',
      '35,000 Martindale upholstery · Removable washable outer covers',
      'Upgradable to Corner configuration with modular add-ons',
    ],
    materials: ['Gamuza', 'Leather', 'Velvet', 'Corduroy'],
    materialNote: 'Additional amount applies for Velvet, Suede, Bouclé, and Corduroy upholstery.',
    heroImage: './images/teddy-hero.jpg',
    gallery: [
      { src: './images/teddy-hero.jpg', caption: 'Unfolded terracotta daybed mode' },
      { src: './images/teddy-editorial.jpg', caption: 'Espresso wide-wale corduroy' },
      { src: './images/teddy-espresso.jpg', caption: 'Studio profile in espresso' },
      { src: './images/teddy-ash.jpg', caption: 'Studio profile in ash gray' },
    ],
  },
  {
    id: 'whale',
    name: 'WHALE',
    displayBreak: ['WH', 'ALE'],
    subtitle: 'Organic Curvilinear Modular Sofa',
    category: 'Modular',
    startingPrice: 45000,
    priceUnit: 'Per Block',
    priceOptions: [
      { label: '2 Seater', price: 45000 },
      { label: '3 Seater', price: 55000 },
      { label: '4 Seater', price: 70000 },
      { label: '6 Seater (Rounded)', price: 155000 },
    ],
    description:
      'With sweeping contours reminiscent of a whale silhouette, the Whale sofa balances quiet architectural poise with organic, modular flexibility—from linear benches to full 360-degree rounded rings.',
    dimensions: ['Modular curved & straight block system', 'Available up to 6-Seater Rounded'],
    specs: ['Continuous piped contour seams', 'Seamless modular linking'],
    materials: ['Gamuza', 'Leather'],
    heroImage: './images/whale-hero.jpg',
    gallery: [
      { src: './images/whale-hero.jpg', caption: 'Sculpted saddle profile' },
      { src: './images/whale-ring.jpg', caption: '6-Seater rounded ring plan' },
      { src: './images/whale-suede.jpg', caption: 'Charcoal gamuza seam detail' },
      { src: './images/whale-modular.jpg', caption: 'Serpentine modular run' },
    ],
  },
  {
    id: 'barcelona',
    name: 'BARCELONA',
    displayBreak: ['BAR', 'CELONA'],
    subtitle: 'Architectural Steel & Welted Sofa',
    category: 'Architectural',
    startingPrice: 28000,
    priceUnit: 'Per Seat',
    priceOptions: [
      { label: 'Per Seat (152 / 182 cm)', price: 28000 },
    ],
    description:
      'Pure compositional structure that epitomizes modern architecture. From its polished stainless steel core frame to individually welted leather squares, Barcelona anchors modern residences, offices, and receptions.',
    dimensions: [
      'Width: 152.0 / 182.0 × Depth: 76.0 × Height: 78.0 cm',
      'Seat Height: 46.0 cm',
    ],
    specs: [
      'Polished stainless steel core frame',
      'Wear-resistant faux leather upholstery & high-density cushion',
    ],
    materials: ['Gamuza', 'Leather', 'Velvet', 'Corduroy'],
    materialNote: 'Additional amount applies for Velvet, Suede, Bouclé, and Corduroy upholstery.',
    heroImage: './images/barcelona-hero.jpg',
    gallery: [
      { src: './images/barcelona-hero.jpg', caption: 'Hand-welted leather & steel detail' },
      { src: './images/barcelona-angle.jpg', caption: 'Three-quarter architectural angle' },
      { src: './images/barcelona-front.jpg', caption: 'Front elevation' },
    ],
  },
  {
    id: 'bubbles',
    name: 'ROCHE-BOBOIS (BUBBLES)',
    displayBreak: ['ROCHE-', 'BOBOIS'],
    subtitle: 'Hand-Sculpted Stretch-Fabric Cloud',
    category: 'Lounge',
    startingPrice: 28000,
    priceUnit: 'Per Block',
    priceOptions: [
      { label: '1 Seater', price: 28000 },
      { label: '2 Seater', price: 33000 },
      { label: '3 Seater', price: 41000 },
      { label: '4 Seater', price: 50000 },
    ],
    description:
      'Inspired by natural and mineral forms, Bubbles expresses the balance between innovation, function, and emotion. Handmade with specialized stretch fabrics that hug its organic tufted curves in straight or rounded forms.',
    dimensions: [
      'Single Seater: W 120 × H 76 × D 114 cm',
      '2.5 Seat Sofa: W 198 × H 80 × D 123 cm',
    ],
    specs: [
      'Handmade sculpted stretch-fabric upholstery',
      'Available in straight or rounded silhouette',
    ],
    materials: ['Gamuza', 'Leather', 'Velvet', 'Corduroy'],
    materialNote: 'Additional amount applies for Velvet, Suede, Bouclé, and Corduroy upholstery.',
    heroImage: './images/bubbles-hero.jpg',
    gallery: [
      { src: './images/bubbles-hero.jpg', caption: 'Ochre, olive & rust salon' },
      { src: './images/bubbles-editorial.jpg', caption: 'Architectural gallery setting' },
      { src: './images/bubbles-stone.jpg', caption: 'Warm stone linear sofa' },
      { src: './images/bubbles-forest.jpg', caption: 'Forest green edition' },
      { src: './images/bubbles-cobalt.jpg', caption: 'Cobalt single armchair' },
    ],
    featured: true,
  },
];

export function formatPHP(amount: number): string {
  return `₱${amount.toLocaleString('en-PH')}`;
}
