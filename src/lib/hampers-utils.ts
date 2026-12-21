import type {
  BrandingLineItem,
  BrandingOption,
  HamperPackage,
  PreOrderQuota,
  QuotationBreakdown,
  QuotationInput,
  QuotaSummary,
} from "./hampers-types";

export const DEFAULT_TAX_RATE_PERCENT = 11;
export const DEFAULT_MULTI_ADDRESS_FEE = 18000;
export const DEFAULT_WHATSAPP_NUMBER = "6281290008812";

const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatRupiah(amount: number): string {
  return rupiahFormatter.format(Math.round(amount));
}

export function formatIndonesianDate(isoDate: string): string {
  if (!isoDate) return "-";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

export function getVolumeDiscountRate(
  pkg: HamperPackage,
  quantity: number
): number {
  const safeQty = Math.max(0, Math.floor(quantity));
  let bestRate = 0;

  for (const tier of pkg.volumeDiscounts) {
    const meetsMin = safeQty >= tier.minQty;
    const meetsMax = tier.maxQty === null || safeQty <= tier.maxQty;
    if (meetsMin && meetsMax && tier.discountPercent > bestRate) {
      bestRate = tier.discountPercent;
    }
  }

  return bestRate;
}

export function getQuotaSummary(quota: PreOrderQuota): QuotaSummary {
  const remaining = Math.max(quota.total - quota.booked, 0);
  const percentFilled =
    quota.total > 0
      ? Math.min(Math.round((quota.booked / quota.total) * 100), 100)
      : 0;

  if (percentFilled >= 80 || remaining <= 25) {
    return {
      remaining,
      percentFilled,
      status: "almost-full",
      statusLabel: "Hampir Penuh",
    };
  }

  if (percentFilled >= 60) {
    return {
      remaining,
      percentFilled,
      status: "limited",
      statusLabel: "Slot Terbatas",
    };
  }

  return {
    remaining,
    percentFilled,
    status: "available",
    statusLabel: "Kuota Tersedia",
  };
}

export function calculateQuotation(
  input: Pick<
    QuotationInput,
    "quantity" | "selectedBrandingIds" | "needsTaxInvoice" | "addressCount"
  >,
  pkg: HamperPackage,
  availableBranding: BrandingOption[],
  options?: {
    taxRatePercent?: number;
    multiAddressHandlingPerPoint?: number;
  }
): QuotationBreakdown {
  const quantity = Math.max(1, Math.floor(input.quantity || 1));
  const addressCount = Math.max(1, Math.floor(input.addressCount || 1));
  const taxRatePercent = options?.taxRatePercent ?? DEFAULT_TAX_RATE_PERCENT;
  const multiAddressHandlingPerPoint =
    options?.multiAddressHandlingPerPoint ?? DEFAULT_MULTI_ADDRESS_FEE;

  const baseSubtotal = pkg.pricePerBox * quantity;
  const volumeDiscountPercent = getVolumeDiscountRate(pkg, quantity);
  const volumeDiscountAmount = Math.round(
    (baseSubtotal * volumeDiscountPercent) / 100
  );
  const discountedBoxSubtotal = baseSubtotal - volumeDiscountAmount;

  const selectedSet = new Set(input.selectedBrandingIds);
  const brandingItems: BrandingLineItem[] = availableBranding
    .filter((opt) => selectedSet.has(opt.id))
    .map((opt) => {
      const freeApplied =
        opt.freeMinQty !== null && quantity >= opt.freeMinQty;
      const effectiveUnitPrice = freeApplied ? 0 : opt.pricePerBox;
      return {
        id: opt.id,
        name: opt.name,
        unitPrice: opt.pricePerBox,
        effectiveUnitPrice,
        totalCost: effectiveUnitPrice * quantity,
        moq: opt.moq,
        meetsMoq: quantity >= opt.moq,
        freeApplied,
      };
    });

  const brandingTotal = brandingItems.reduce(
    (sum, item) => sum + item.totalCost,
    0
  );

  const extraAddresses = Math.max(0, addressCount - 1);
  const multiAddressHandlingFee =
    extraAddresses * multiAddressHandlingPerPoint;

  const subtotalBeforeTax =
    discountedBoxSubtotal + brandingTotal + multiAddressHandlingFee;
  const taxAmount = input.needsTaxInvoice
    ? Math.round((subtotalBeforeTax * taxRatePercent) / 100)
    : 0;
  const estimatedGrandTotal = subtotalBeforeTax + taxAmount;
  const estimatedPerBoxAllIn = Math.round(estimatedGrandTotal / quantity);

  const remainingQuota = Math.max(pkg.quota.total - pkg.quota.booked, 0);
  const exceedsQuota = quantity > remainingQuota;
  const hasMoqWarning =
    quantity < pkg.moq || brandingItems.some((item) => !item.meetsMoq);

  return {
    quantity,
    unitPrice: pkg.pricePerBox,
    baseSubtotal,
    volumeDiscountPercent,
    volumeDiscountAmount,
    discountedBoxSubtotal,
    brandingItems,
    brandingTotal,
    addressCount,
    multiAddressHandlingFee,
    subtotalBeforeTax,
    taxRatePercent,
    taxAmount,
    estimatedGrandTotal,
    estimatedPerBoxAllIn,
    hasMoqWarning,
    exceedsQuota,
    remainingQuota,
  };
}

export function normalizeWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  return digits || DEFAULT_WHATSAPP_NUMBER;
}

export function buildWhatsAppUrl(
  message: string,
  phone: string = DEFAULT_WHATSAPP_NUMBER
): string {
  const cleanPhone = normalizeWhatsAppNumber(phone);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function formatQuotationWhatsAppMessage(
  input: QuotationInput,
  pkg: HamperPackage,
  breakdown: QuotationBreakdown
): string {
  const companyDisplay = input.companyName.trim() || "(Mohon diisi)";
  const picDisplay = input.picName?.trim();
  const brandingLines =
    breakdown.brandingItems.length > 0
      ? breakdown.brandingItems
          .map((item) => {
            const label = item.freeApplied
              ? `${item.name} (Gratis)`
              : `${item.name} (${formatRupiah(item.effectiveUnitPrice)}/box)`;
            const moqFlag = item.meetsMoq ? "" : ` [Di bawah MOQ ${item.moq}]`;
            return `- ${label}${moqFlag}`;
          })
          .join("\n")
      : "- Tanpa branding tambahan (standar studio)";

  const deliveryDateText = input.targetDeliveryDate
    ? formatIndonesianDate(input.targetDeliveryDate)
    : "Menyesuaikan jadwal batch PO";

  const lines: string[] = [
    "Halo Tim Corporate RayaGift Studio,",
    "",
    "Saya ingin mengajukan *Request Quotation Resmi* untuk kebutuhan hampers korporat:",
    "",
    `*Nama Perusahaan/Instansi:* ${companyDisplay}`,
  ];

  if (picDisplay) {
    lines.push(`*PIC / Kontak:* ${picDisplay}`);
  }

  lines.push(
    `*Paket Tier Terpilih:* ${pkg.name} (${pkg.sku} — ${formatRupiah(pkg.pricePerBox)}/box)`,
    `*Jumlah Box:* ${breakdown.quantity} box${breakdown.volumeDiscountPercent > 0 ? ` (Diskon volume ${breakdown.volumeDiscountPercent}%)` : ""}`,
    "*Opsi Branding Logo:*",
    brandingLines,
    `*Surat Penawaran Resmi (Quotation):* ${input.needsQuotationLetter ? "Ya" : "Tidak"}`,
    `*Faktur Pajak (PPN ${breakdown.taxRatePercent}%):* ${input.needsTaxInvoice ? "Ya" : "Tidak"}`,
    `*Jumlah Titik Alamat Kirim:* ${breakdown.addressCount} titik alamat`,
    `*Target Tanggal Pengiriman:* ${deliveryDateText}`,
    "",
    `*Estimasi Subtotal:* ${formatRupiah(breakdown.subtotalBeforeTax)}`
  );

  if (input.needsTaxInvoice) {
    lines.push(
      `*Estimasi PPN (${breakdown.taxRatePercent}%):* ${formatRupiah(breakdown.taxAmount)}`,
      `*Estimasi Total (+ PPN):* ${formatRupiah(breakdown.estimatedGrandTotal)}`
    );
  }

  if (input.notes?.trim()) {
    lines.push("", `*Catatan Tambahan:* ${input.notes.trim()}`);
  }

  lines.push(
    "",
    "Mohon informasi ketersediaan kuota produksi, ongkir aktual, serta dokumen penawaran resminya. Terima kasih."
  );

  return lines.join("\n");
}

export function formatQuickPackageWhatsAppMessage(
  pkg: HamperPackage,
  quantity: number,
  selectedBrandingNames: string[]
): string {
  const safeQty = Math.max(pkg.moq, Math.floor(quantity || pkg.moq));
  const discountPercent = getVolumeDiscountRate(pkg, safeQty);
  const unitAfterDiscount = Math.round(
    pkg.pricePerBox * (1 - discountPercent / 100)
  );
  const estimatedSubtotal = unitAfterDiscount * safeQty;
  const brandingText =
    selectedBrandingNames.length > 0
      ? selectedBrandingNames.join(", ")
      : "Standar studio / konsultasi branding";

  return [
    "Halo Tim Corporate RayaGift Studio,",
    "",
    `Saya tertarik meminta *quotation* untuk paket *${pkg.name}* (${pkg.sku}).`,
    `- Estimasi jumlah: ${safeQty} box${discountPercent > 0 ? ` (Diskon volume ${discountPercent}%)` : ""}`,
    `- Opsi branding logo: ${brandingText}`,
    `- Estimasi subtotal box: ${formatRupiah(estimatedSubtotal)}`,
    "- Kebutuhan surat penawaran & faktur pajak: Ya / mohon konfirmasi",
    "",
    "Boleh dibantu cek sisa kuota pre-order dan jadwal pengiriman terdekat? Terima kasih.",
  ].join("\n");
}
