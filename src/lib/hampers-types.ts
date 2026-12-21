export type HamperTier = "silver" | "gold" | "platinum" | "vip-custom";

export type HamperOccasion =
  | "lebaran"
  | "natal-tahun-baru"
  | "onboarding-event";

export interface BoxItem {
  name: string;
  detail: string;
  qty: string;
}

export interface VolumeDiscount {
  minQty: number;
  maxQty: number | null;
  discountPercent: number;
}

export interface PreOrderQuota {
  batchLabel: string;
  booked: number;
  total: number;
  closingDate: string;
  estimatedDispatchWindow: string;
}

export interface HamperPackage {
  id: string;
  slug: string;
  sku: string;
  name: string;
  tier: HamperTier;
  occasion: HamperOccasion;
  pricePerBox: number;
  compareAtPrice?: number;
  badge?: string;
  featured?: boolean;
  shortDescription: string;
  description: string;
  dimensions: string;
  weightGram: number;
  boxMaterial: string;
  leadTimeDays: string;
  moq: number;
  image: string;
  gallery: string[];
  items: BoxItem[];
  volumeDiscounts: VolumeDiscount[];
  quota: PreOrderQuota;
  allowedBrandingIds: string[];
}

export interface BrandingOption {
  id: string;
  name: string;
  shortLabel: string;
  surface: string;
  pricePerBox: number;
  freeMinQty: number | null;
  moq: number;
  leadTimeExtraDays: number;
  description: string;
  acceptedFormats: string;
  previewImage: string;
  includedOnTiers?: HamperTier[];
}

export interface CorporateClient {
  id: string;
  name: string;
  initials: string;
  sector: string;
  boxesDelivered: number;
  addresses: number;
  year: number;
}

export interface CaseStudy {
  id: string;
  client: string;
  sector: string;
  occasion: string;
  tierLabel: string;
  totalBoxes: number;
  totalAddresses: number;
  leadTime: string;
  highlight: string;
}

export interface ProcurementTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  orderScale: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface StudioProfile {
  brandName: string;
  tagline: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  address: string;
  city: string;
  operatingHours: string;
  quotationSla: string;
  activeSeasonLabel: string;
  poDeadlineGlobal: string;
  taxRatePercent: number;
  multiAddressHandlingPerPoint: number;
}

export interface HampersDataset {
  studio: StudioProfile;
  packages: HamperPackage[];
  brandingOptions: BrandingOption[];
  clients: CorporateClient[];
  caseStudies: CaseStudy[];
  testimonials: ProcurementTestimonial[];
  faqs: FaqItem[];
}

export interface QuotationInput {
  companyName: string;
  picName?: string;
  packageSlug: string;
  quantity: number;
  selectedBrandingIds: string[];
  needsQuotationLetter: boolean;
  needsTaxInvoice: boolean;
  addressCount: number;
  targetDeliveryDate: string;
  notes?: string;
}

export interface BrandingLineItem {
  id: string;
  name: string;
  unitPrice: number;
  effectiveUnitPrice: number;
  totalCost: number;
  moq: number;
  meetsMoq: boolean;
  freeApplied: boolean;
}

export interface QuotationBreakdown {
  quantity: number;
  unitPrice: number;
  baseSubtotal: number;
  volumeDiscountPercent: number;
  volumeDiscountAmount: number;
  discountedBoxSubtotal: number;
  brandingItems: BrandingLineItem[];
  brandingTotal: number;
  addressCount: number;
  multiAddressHandlingFee: number;
  subtotalBeforeTax: number;
  taxRatePercent: number;
  taxAmount: number;
  estimatedGrandTotal: number;
  estimatedPerBoxAllIn: number;
  hasMoqWarning: boolean;
  exceedsQuota: boolean;
  remainingQuota: number;
}

export interface QuotaSummary {
  remaining: number;
  percentFilled: number;
  status: "available" | "limited" | "almost-full";
  statusLabel: string;
}
