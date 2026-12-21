import rawData from "@/data/hampers.json";
import type {
  BrandingOption,
  CaseStudy,
  CorporateClient,
  FaqItem,
  HamperOccasion,
  HamperPackage,
  HamperTier,
  HampersDataset,
  ProcurementTestimonial,
  StudioProfile,
} from "./hampers-types";

const dataset = rawData as HampersDataset;

export const TIER_ORDER: readonly HamperTier[] = [
  "silver",
  "gold",
  "platinum",
  "vip-custom",
];

export const TIER_LABELS: Record<HamperTier, string> = {
  silver: "Silver",
  gold: "Gold",
  platinum: "Platinum",
  "vip-custom": "VIP Custom",
};

export const TIER_DESCRIPTIONS: Record<HamperTier, string> = {
  silver: "Efisien untuk apresiasi tim & distribusi luas",
  gold: "Pilihan favorit klien bisnis & manajer",
  platinum: "Eksekutif untuk direksi & nasabah prioritas",
  "vip-custom": "Bespoke penuh untuk VVIP & komisaris",
};

export const OCCASION_LABELS: Record<HamperOccasion, string> = {
  lebaran: "Lebaran / Idul Fitri",
  "natal-tahun-baru": "Natal & Tahun Baru",
  "onboarding-event": "Onboarding & Event Kantor",
};

export function getStudioProfile(): StudioProfile {
  return dataset.studio;
}

export function getAllPackages(): HamperPackage[] {
  return dataset.packages;
}

export function getFeaturedPackages(): HamperPackage[] {
  return dataset.packages.filter((pkg) => pkg.featured);
}

export function getPackageBySlug(slug: string): HamperPackage | undefined {
  return dataset.packages.find((pkg) => pkg.slug === slug);
}

export function getAllBrandingOptions(): BrandingOption[] {
  return dataset.brandingOptions;
}

export function getBrandingOptionsForPackage(
  pkg: HamperPackage
): BrandingOption[] {
  return dataset.brandingOptions.filter((opt) =>
    pkg.allowedBrandingIds.includes(opt.id)
  );
}

export function getCorporateClients(): CorporateClient[] {
  return dataset.clients;
}

export function getCaseStudies(): CaseStudy[] {
  return dataset.caseStudies;
}

export function getTestimonials(): ProcurementTestimonial[] {
  return dataset.testimonials;
}

export function getFaqs(): FaqItem[] {
  return dataset.faqs;
}

export function getGlobalQuotaStats(): {
  totalBooked: number;
  totalSlots: number;
  remaining: number;
  percentFilled: number;
} {
  const lebaranPackages = dataset.packages.filter(
    (pkg) => pkg.occasion === "lebaran"
  );
  const totalBooked = lebaranPackages.reduce(
    (sum, pkg) => sum + pkg.quota.booked,
    0
  );
  const totalSlots = lebaranPackages.reduce(
    (sum, pkg) => sum + pkg.quota.total,
    0
  );
  const remaining = Math.max(totalSlots - totalBooked, 0);
  const percentFilled =
    totalSlots > 0 ? Math.min(Math.round((totalBooked / totalSlots) * 100), 100) : 0;

  return { totalBooked, totalSlots, remaining, percentFilled };
}
