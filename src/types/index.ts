export type CoffeeCategory =
  | 'single-origin'
  | 'signature-blend'
  | 'decaf'
  | 'tasting-set'
  | 'vessel';

export type RoastLevel = 'Light' | 'Light-Medium' | 'Medium' | 'Medium-Dark' | 'Dark';

export type GrindOption =
  | 'Whole Bean'
  | 'Espresso (Fine)'
  | 'AeroPress (Medium-Fine)'
  | 'Pour Over / V60 (Medium)'
  | 'French Press / Cold Brew (Coarse)';

export type BrewMethod =
  | 'Pour Over'
  | 'Espresso'
  | 'AeroPress'
  | 'French Press'
  | 'Cold Brew';

export interface ProductSizeOption {
  id: string;
  label: string;
  weightLabel: string;
  priceInr: number;
  servingsHint?: string;
}

export interface BrewRecipe {
  method: BrewMethod;
  dose: string;
  water: string;
  temperature: string;
  grind: string;
  totalTime: string;
  ratio: string;
  ritualSteps: string[];
}

export interface SensoryProfile {
  acidity: number; // 1-10
  body: number; // 1-10
  sweetness: number; // 1-10
  roastIntensity: number; // 1-10
}

export interface Product {
  id: string;
  slug: string;
  lotCode: string;
  name: string;
  subtitle: string;
  category: CoffeeCategory;
  categoryLabel: string;
  origin: string;
  originGroup: 'Chikmagalur' | 'Biligirirangana' | 'Koraput' | 'Ethiopia' | 'Colombia' | 'Bengaluru Studio';
  estate: string;
  altitude: string;
  varietal: string;
  processingMethod: string;
  roastLevel: RoastLevel | null;
  roastRank: number; // 1 (Light) to 5 (Dark), 0 for non-coffee vessels
  tastingNotes: string[];
  brewMethods: BrewMethod[];
  isCoffee: boolean;
  supportsGrind: boolean;
  featured: boolean;
  featuredOrder?: number;
  harvestSeason: string;
  description: string;
  editorialNote: string;
  image: string;
  imageAlt: string;
  secondaryDetailImage?: string;
  sizes: ProductSizeOption[];
  sensory?: SensoryProfile;
  brewRecipes: BrewRecipe[];
  relatedSlugs: string[];
}

export interface CartItem {
  key: string; // productId::sizeId::grind
  productId: string;
  slug: string;
  name: string;
  origin: string;
  image: string;
  sizeId: string;
  sizeLabel: string;
  grind: GrindOption | 'Standard Edition';
  unitPriceInr: number;
  quantity: number;
}

export interface JournalArticle {
  slug: string;
  issueNumber: string;
  category: 'Craft & Brewing' | 'Origin Dispatches' | 'Culture & Ritual';
  title: string;
  subtitle: string;
  excerpt: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  featured?: boolean;
  pullQuote: string;
  sections: {
    heading?: string;
    paragraphs: string[];
    specBox?: {
      label: string;
      entries: { key: string; value: string }[];
    };
  }[];
  relatedProductSlugs: string[];
}

export interface CustomerProfile {
  fullName: string;
  email: string;
  phone: string;
  defaultGrind: GrindOption;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    pinCode: string;
  };
}

export interface OrderRecord {
  orderNumber: string;
  placedAt: string;
  status: 'Confirmed (Simulated Order)' | 'Roasting Scheduled (Simulated)';
  items: CartItem[];
  subtotalInr: number;
  discountInr: number;
  discountCode?: string;
  shippingInr: number;
  taxIncludedInr: number;
  totalInr: number;
  deliveryMethodLabel: string;
  paymentSimulationMethod: string;
  giftNote?: string;
  shippingDetails: {
    fullName: string;
    email: string;
    phone: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pinCode: string;
  };
}
