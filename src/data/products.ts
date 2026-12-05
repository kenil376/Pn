export type ProductCategory =
  | 'all'
  | 'whey'
  | 'plant'
  | 'clear'
  | 'recovery';

export type PackSize = '900g' | '1.8kg' | '6-Pack';

export interface ProductFlavor {
  name: string;
  swatchHex: string;
  note: string;
}

export interface NutraProduct {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  image?: string;
  isVaultVisual?: boolean;
  priceBySize: Partial<Record<PackSize, number>>;
  mrpBySize: Partial<Record<PackSize, number>>;
  availableSizes: PackSize[];
  proteinGrams: number;
  sugarGrams: number;
  calories: number;
  bcaaGrams: number;
  servings900g: number;
  rating: number;
  reviewCount: number;
  badgeText: string;
  description: string;
  absorptionSpeed: string;
  digestionScore: number;
  mixabilityNote: string;
  flavors: ProductFlavor[];
  ingredients: string[];
}

export interface ProductReview {
  id: string;
  productId: string;
  userId: string;
  authorName: string;
  flavor: string;
  rating: number;
  headline: string;
  comment: string;
  createdAtLabel: string;
}

export const HERO_IMAGE_URL =
  '/src/assets/images/hero_nutrapol_protein_1796281109849.jpg';

export const NUTRAPOL_PRODUCTS: NutraProduct[] = [
  {
    id: 'whey-obsidian-cacao',
    name: 'Obsidian Whey Isolate',
    subtitle: 'Cold-filtered cross-flow whey with single-origin cacao',
    category: 'whey',
    categoryLabel: 'Whey Isolate',
    image: '/src/assets/images/product_whey_cacao_1796281113438.jpg',
    priceBySize: {
      '900g': 2899,
      '1.8kg': 5299,
    },
    mrpBySize: {
      '900g': 3499,
      '1.8kg': 6499,
    },
    availableSizes: ['900g', '1.8kg'],
    proteinGrams: 27,
    sugarGrams: 0,
    calories: 118,
    bcaaGrams: 6.2,
    servings900g: 30,
    rating: 4.9,
    reviewCount: 318,
    badgeText: 'Best Seller',
    description:
      'Micro-filtered at 4°C to preserve native whey peptides without gums, fillers, or synthetic aftertaste. Dissolves effortlessly in cold water in under 8 seconds.',
    absorptionSpeed: '20 min rapid uptake',
    digestionScore: 98,
    mixabilityNote: 'Zero foam, silky cold-brew texture',
    flavors: [
      { name: 'Dark Cacao', swatchHex: '#5A3A2E', note: 'Dutch-process Ghanaian cacao' },
      { name: 'Salted Espresso', swatchHex: '#845D44', note: 'Cold-extracted Arabica kick' },
      { name: 'Pure Unflavored', swatchHex: '#D8D4C9', note: '100% neutral for smoothies' },
    ],
    ingredients: [
      'Cold-Filtered Grass-Fed Whey Protein Isolate',
      'Single-Origin Alkalized Cacao',
      'Sunflower Lecithin',
      'Papain & Bromelain Digestive Enzymes',
      'Monk Fruit Extract',
    ],
  },
  {
    id: 'plant-ceremonial-matcha',
    name: 'Botanical Plant Blend',
    subtitle: 'Organic pea & fermented pumpkin seed with Uji matcha',
    category: 'plant',
    categoryLabel: 'Plant Protein',
    image: '/src/assets/images/product_plant_matcha_1796281111307.jpg',
    priceBySize: {
      '900g': 2599,
      '1.8kg': 4799,
    },
    mrpBySize: {
      '900g': 3199,
      '1.8kg': 5899,
    },
    availableSizes: ['900g', '1.8kg'],
    proteinGrams: 24,
    sugarGrams: 0,
    calories: 124,
    bcaaGrams: 4.8,
    servings900g: 28,
    rating: 4.8,
    reviewCount: 204,
    badgeText: '100% Vegan',
    description:
      'Fermented yellow pea and sprouted pumpkin seed milled to 150 microns for zero grittiness. Paired with shade-grown Kyoto matcha for clean morning energy.',
    absorptionSpeed: '45 min balanced release',
    digestionScore: 96,
    mixabilityNote: 'Ultra-fine 150-micron silk mill',
    flavors: [
      { name: 'Ceremonial Matcha', swatchHex: '#5FA343', note: 'First-harvest Uji green tea' },
      { name: 'Chai Cardamom', swatchHex: '#C5935A', note: 'Warm green cardamom & ginger' },
      { name: 'Raw Cacao', swatchHex: '#634436', note: 'Unroasted Peruvian nibs' },
    ],
    ingredients: [
      'Fermented European Yellow Pea Isolate',
      'Organic Sprouted Pumpkin Seed Protein',
      'First-Harvest Uji Matcha',
      'Chicory Root Prebiotic Fiber',
      'Himalayan Pink Salt',
    ],
  },
  {
    id: 'clear-yuzu-hydrate',
    name: 'Clear Hydro Whey',
    subtitle: 'Juice-like hydrolyzed isolate + marine electrolytes',
    category: 'clear',
    categoryLabel: 'Clear Hydration',
    image: '/src/assets/images/product_clear_yuzu_1796281109793.jpg',
    priceBySize: {
      '900g': 2699,
      '1.8kg': 4999,
    },
    mrpBySize: {
      '900g': 3299,
      '1.8kg': 6099,
    },
    availableSizes: ['900g', '1.8kg'],
    proteinGrams: 22,
    sugarGrams: 0,
    calories: 92,
    bcaaGrams: 5.4,
    servings900g: 32,
    rating: 4.9,
    reviewCount: 276,
    badgeText: 'Zero Milky Feel',
    description:
      'Tastes like a chilled citrus spritz, never a heavy milkshake. Acid-treated hydrolyzed whey delivers fast amino recovery alongside 400mg sea-mineral electrolytes.',
    absorptionSpeed: '15 min ultra-fast',
    digestionScore: 99,
    mixabilityNote: 'Crystal-clear in ice water',
    flavors: [
      { name: 'Yuzu Citrus', swatchHex: '#E5B82E', note: 'Bright Japanese yuzu zest' },
      { name: 'Blood Orange', swatchHex: '#EC633E', note: 'Tart Sicilian citrus' },
      { name: 'Lychee Mint', swatchHex: '#7BC8A4', note: 'Crisp cooling botanical' },
    ],
    ingredients: [
      'Hydrolyzed Whey Protein Isolate',
      'Natural Yuzu Fruit Extract',
      'Aquamin Marine Electrolyte Complex',
      'Citric Acid',
      'Stevia Leaf Reb-M',
    ],
  },
  {
    id: 'vanilla-madagascar-casein',
    name: 'Slow-Release Night Fuel',
    subtitle: 'Micellar casein + oat milk creaminess for overnight repair',
    category: 'whey',
    categoryLabel: 'Micellar Casein',
    image: '/src/assets/images/product_vanilla_oat_1796281110798.jpg',
    priceBySize: {
      '900g': 2749,
      '1.8kg': 5099,
    },
    mrpBySize: {
      '900g': 3399,
      '1.8kg': 6299,
    },
    availableSizes: ['900g', '1.8kg'],
    proteinGrams: 25,
    sugarGrams: 1,
    calories: 120,
    bcaaGrams: 5.1,
    servings900g: 28,
    rating: 4.8,
    reviewCount: 149,
    badgeText: '7-Hour Drip',
    description:
      'Engineered for overnight muscle synthesis and creamy oat-latte mornings. Releases amino acids steadily for up to 7 hours while remaining light on the stomach.',
    absorptionSpeed: '7 hr sustained drip',
    digestionScore: 95,
    mixabilityNote: 'Velvety oat-creamer body',
    flavors: [
      { name: 'Madagascar Vanilla', swatchHex: '#E6D7B9', note: 'Whole-bean bourbon vanilla' },
      { name: 'Toasted Almond', swatchHex: '#C5A982', note: 'Roasted marzipan warmth' },
      { name: 'Cinnamon Oat', swatchHex: '#A77B54', note: 'Ceylon cinnamon swirl' },
    ],
    ingredients: [
      'Cold-Separated Micellar Casein',
      'Hydrolyzed Oat Flour',
      'Madagascar Bourbon Vanilla Bean',
      'L-Glycine',
      'Digestive Enzyme Blend',
    ],
  },
  {
    id: 'creatine-berry-matrix',
    name: 'Micronized Creatine + Fuel',
    subtitle: '200-mesh Creapure monohydrate + wild berry polyphenols',
    category: 'recovery',
    categoryLabel: 'Creatine + Fuel',
    image: '/src/assets/images/product_creatine_berry_1796281109941.jpg',
    priceBySize: {
      '900g': 1499,
      '1.8kg': 2699,
    },
    mrpBySize: {
      '900g': 1899,
      '1.8kg': 3499,
    },
    availableSizes: ['900g', '1.8kg'],
    proteinGrams: 5,
    sugarGrams: 0,
    calories: 15,
    bcaaGrams: 3.0,
    servings900g: 60,
    rating: 4.9,
    reviewCount: 412,
    badgeText: 'Lab Tested 99.9%',
    description:
      'Ultra-micronized 200-mesh creatine monohydrate paired with wild blackberry anthocyanins and taurine for explosive ATP output and zero water-retention bloat.',
    absorptionSpeed: 'Instant cellular uptake',
    digestionScore: 99,
    mixabilityNote: 'Dissolves clear with zero grit',
    flavors: [
      { name: 'Wild Blackberry', swatchHex: '#69407A', note: 'Nordic berry antioxidant burst' },
      { name: 'Unflavored Pure', swatchHex: '#D0D5DD', note: 'Stack into any shake' },
      { name: 'Sour Cherry', swatchHex: '#B63241', note: 'Tart Montmorency recovery' },
    ],
    ingredients: [
      '200-Mesh Micronized Creatine Monohydrate',
      'Freeze-Dried Blackberry Extract',
      'L-Taurine',
      'Magnesium Bisglycinate',
      'Electrolyte Salt Complex',
    ],
  },
  {
    id: 'discovery-sample-vault',
    name: 'Discovery Sachet Vault',
    subtitle: '6 single-serve travel sachets across every NutraPol series',
    category: 'plant',
    categoryLabel: 'Starter Pack',
    isVaultVisual: true,
    priceBySize: {
      '6-Pack': 799,
    },
    mrpBySize: {
      '6-Pack': 999,
    },
    availableSizes: ['6-Pack'],
    proteinGrams: 25,
    sugarGrams: 0,
    calories: 112,
    bcaaGrams: 5.5,
    servings900g: 6,
    rating: 4.9,
    reviewCount: 185,
    badgeText: 'Limited Drop',
    description:
      'Not sure which flavor fits your routine? Test all six signature sachets—from Dark Cacao Whey to Yuzu Clear Hydro—before committing to a full tub.',
    absorptionSpeed: 'Multi-phase pack',
    digestionScore: 97,
    mixabilityNote: 'Tear, shake 8s, fuel up',
    flavors: [
      { name: 'All 6 Flavors', swatchHex: '#22D3EE', note: 'Includes 1 of every formula' },
    ],
    ingredients: [
      '2x Obsidian Whey Isolate Sachets',
      '2x Botanical Plant Blend Sachets',
      '1x Clear Hydro Whey Yuzu Sachet',
      '1x Slow-Release Vanilla Sachet',
    ],
  },
];

export const INITIAL_COMMUNITY_REVIEWS: ProductReview[] = [
  {
    id: 'seed-1',
    productId: 'whey-obsidian-cacao',
    userId: 'seed-user-1',
    authorName: 'Aarav Mehta',
    flavor: 'Dark Cacao',
    rating: 5,
    headline: 'Actually tastes like cold cacao, zero bloat',
    comment:
      'Switched from chalky mainstream tubs three months ago. Mixes in cold water in five seconds flat after morning lifts.',
    createdAtLabel: 'Verified Buyer · 2 days ago',
  },
  {
    id: 'seed-2',
    productId: 'clear-yuzu-hydrate',
    userId: 'seed-user-2',
    authorName: 'Rhea Kapoor',
    flavor: 'Yuzu Citrus',
    rating: 5,
    headline: 'Game changer for humid summer runs',
    comment:
      'Feels like iced yuzu lemonade rather than heavy milk. Keeping a shaker in my college backpack every day.',
    createdAtLabel: 'Verified Buyer · 5 days ago',
  },
  {
    id: 'seed-3',
    productId: 'plant-ceremonial-matcha',
    userId: 'seed-user-3',
    authorName: 'Kabir Shah',
    flavor: 'Ceremonial Matcha',
    rating: 5,
    headline: 'Zero pea-protein grit, real Kyoto matcha vibe',
    comment:
      'First plant blend that blends smooth with oat milk over ice. Replaced my second iced latte with this.',
    createdAtLabel: 'Verified Buyer · 1 week ago',
  },
];
