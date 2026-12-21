import { describe, it, expect } from "vitest";
import {
  getAllBrandingOptions,
  getAllPackages,
  getBrandingOptionsForPackage,
  getGlobalQuotaStats,
  getPackageBySlug,
} from "../hampers-data";
import {
  buildWhatsAppUrl,
  calculateQuotation,
  formatQuickPackageWhatsAppMessage,
  formatQuotationWhatsAppMessage,
  formatRupiah,
  getQuotaSummary,
  getVolumeDiscountRate,
  normalizeWhatsAppNumber,
} from "../hampers-utils";

describe("Hampers Data & Corporate Quotation Calculator", () => {
  const goldPkg = getPackageBySlug("gold-raya-nusantara")!;
  const allBranding = getAllBrandingOptions();
  const goldBranding = getBrandingOptionsForPackage(goldPkg);

  it("loads all 8 packages across 4 tiers with valid images and unique slugs", () => {
    const packages = getAllPackages();
    expect(packages.length).toBe(8);

    const slugs = new Set(packages.map((p) => p.slug));
    expect(slugs.size).toBe(packages.length);

    const tiers = new Set(packages.map((p) => p.tier));
    expect(tiers).toEqual(new Set(["silver", "gold", "platinum", "vip-custom"]));

    for (const pkg of packages) {
      expect(pkg.image.startsWith("/images/")).toBe(true);
      expect(pkg.items.length).toBeGreaterThanOrEqual(4);
      expect(pkg.quota.total).toBeGreaterThan(0);
    }
  });

  it("computes global Lebaran pre-order quota statistics accurately", () => {
    const stats = getGlobalQuotaStats();
    expect(stats.totalSlots).toBeGreaterThan(0);
    expect(stats.remaining).toBe(stats.totalSlots - stats.totalBooked);
    expect(stats.percentFilled).toBeGreaterThan(0);
    expect(stats.percentFilled).toBeLessThanOrEqual(100);
  });

  it("determines volume discount tiers correctly", () => {
    expect(getVolumeDiscountRate(goldPkg, 20)).toBe(0);
    expect(getVolumeDiscountRate(goldPkg, 50)).toBe(6);
    expect(getVolumeDiscountRate(goldPkg, 120)).toBe(10);
    expect(getVolumeDiscountRate(goldPkg, 300)).toBe(14);
  });

  it("classifies pre-order quota statuses properly", () => {
    const available = getQuotaSummary({
      batchLabel: "Test",
      booked: 30,
      total: 100,
      closingDate: "2027-03-10",
      estimatedDispatchWindow: "15 Maret",
    });
    expect(available.status).toBe("available");
    expect(available.remaining).toBe(70);

    const limited = getQuotaSummary({
      batchLabel: "Test",
      booked: 70,
      total: 100,
      closingDate: "2027-03-10",
      estimatedDispatchWindow: "15 Maret",
    });
    expect(limited.status).toBe("limited");

    const almostFull = getQuotaSummary({
      batchLabel: "Test",
      booked: 90,
      total: 100,
      closingDate: "2027-03-10",
      estimatedDispatchWindow: "15 Maret",
    });
    expect(almostFull.status).toBe("almost-full");
  });

  it("calculates quotation with volume discount, free greeting card, multi-address fee, and PPN 11%", () => {
    const breakdown = calculateQuotation(
      {
        quantity: 100,
        selectedBrandingIds: ["kartu-ucapan", "sleeve-pita"],
        needsTaxInvoice: true,
        addressCount: 6,
      },
      goldPkg,
      goldBranding,
      {
        taxRatePercent: 11,
        multiAddressHandlingPerPoint: 18000,
      }
    );

    // 100 * 495,000 = 49,500,000; 10% discount = 4,950,000; discounted = 44,550,000
    expect(breakdown.baseSubtotal).toBe(49_500_000);
    expect(breakdown.volumeDiscountPercent).toBe(10);
    expect(breakdown.volumeDiscountAmount).toBe(4_950_000);
    expect(breakdown.discountedBoxSubtotal).toBe(44_550_000);

    // Greeting card free at >=20 box; sleeve-pita 22,000 * 100 = 2,200,000
    const cardItem = breakdown.brandingItems.find((i) => i.id === "kartu-ucapan");
    expect(cardItem?.freeApplied).toBe(true);
    expect(cardItem?.totalCost).toBe(0);
    expect(breakdown.brandingTotal).toBe(2_200_000);

    // 6 addresses => 5 extra * 18,000 = 90,000
    expect(breakdown.multiAddressHandlingFee).toBe(90_000);

    // Subtotal before tax = 44,550,000 + 2,200,000 + 90,000 = 46,840,000
    expect(breakdown.subtotalBeforeTax).toBe(46_840_000);
    // PPN 11% = 5,152,400
    expect(breakdown.taxAmount).toBe(5_152_400);
    expect(breakdown.estimatedGrandTotal).toBe(51_992_400);
    expect(breakdown.hasMoqWarning).toBe(false);
    expect(breakdown.exceedsQuota).toBe(true); // Gold remaining is 82
  });

  it("flags MOQ warning when quantity is below package or branding MOQ", () => {
    const breakdown = calculateQuotation(
      {
        quantity: 12,
        selectedBrandingIds: ["emboss-box"],
        needsTaxInvoice: false,
        addressCount: 1,
      },
      goldPkg,
      allBranding
    );

    expect(breakdown.hasMoqWarning).toBe(true);
    expect(breakdown.brandingItems[0]?.meetsMoq).toBe(false);
    expect(breakdown.taxAmount).toBe(0);
    expect(breakdown.multiAddressHandlingFee).toBe(0);
  });

  it("generates structured WhatsApp quotation message with all required corporate fields", () => {
    const input = {
      companyName: "PT Maju Bersama Tbk",
      picName: "Sari Wulandari",
      packageSlug: goldPkg.slug,
      quantity: 50,
      selectedBrandingIds: ["kartu-ucapan", "emboss-box"],
      needsQuotationLetter: true,
      needsTaxInvoice: true,
      addressCount: 12,
      targetDeliveryDate: "2027-03-17",
      notes: "Mohon kirim sampel dulu.",
    };

    const breakdown = calculateQuotation(input, goldPkg, goldBranding);
    const message = formatQuotationWhatsAppMessage(input, goldPkg, breakdown);

    expect(message).toContain("PT Maju Bersama Tbk");
    expect(message).toContain("Sari Wulandari");
    expect(message).toContain("Gold Raya Nusantara");
    expect(message).toContain("50 box");
    expect(message).toContain("Kartu Ucapan Custom Logo");
    expect(message).toContain("Hot Stamp Foil Emas");
    expect(message).toContain("Surat Penawaran Resmi (Quotation):* Ya");
    expect(message).toContain("Faktur Pajak (PPN 11%):* Ya");
    expect(message).toContain("12 titik alamat");
    expect(message).toContain("17 Maret 2027");
    expect(message).toContain("Estimasi Subtotal:");
    expect(message).toContain("Mohon kirim sampel dulu.");
  });

  it("normalizes Indonesian phone numbers and builds valid encoded wa.me URL", () => {
    expect(normalizeWhatsAppNumber("0812-9000-8812")).toBe("6281290008812");
    expect(normalizeWhatsAppNumber("+62 812 9000 8812")).toBe("6281290008812");

    const quickMsg = formatQuickPackageWhatsAppMessage(goldPkg, 30, [
      "Kartu Ucapan",
    ]);
    const url = buildWhatsAppUrl(quickMsg, "0812-9000-8812");

    expect(url.startsWith("https://wa.me/6281290008812?text=")).toBe(true);
    expect(decodeURIComponent(url.split("?text=")[1] ?? "")).toContain(
      "Gold Raya Nusantara"
    );
  });

  it("formats rupiah currency cleanly without decimals", () => {
    const formatted = formatRupiah(495000);
    expect(formatted).toContain("495.000");
    expect(formatted).not.toContain(",00");
  });
});
