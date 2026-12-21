"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { BrandingOption, HamperPackage } from "@/lib/hampers-types";
import {
  calculateQuotation,
  formatQuickPackageWhatsAppMessage,
  formatRupiah,
} from "@/lib/hampers-utils";
import { BrandingOptionPicker } from "@/app/_components/branding-option-picker";
import { WaOrderButton } from "@/app/_components/wa-order-button";

interface PackageDetailClientProps {
  pkg: HamperPackage;
  brandingOptions: BrandingOption[];
  whatsappNumber: string;
}

export function PackageDetailGallery({
  pkg,
}: {
  pkg: HamperPackage;
}): React.JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentImage = pkg.gallery[activeIndex] ?? pkg.image;

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted shadow-xs">
        <Image
          src={currentImage}
          alt={`Preview kemasan dan branding ${pkg.name} (${activeIndex + 1})`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      {pkg.gallery.length > 1 ? (
        <div
          className="grid grid-cols-4 gap-2.5"
          role="group"
          aria-label="Galeri gambar paket"
        >
          {pkg.gallery.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={activeIndex === idx}
              aria-label={`Lihat gambar ${idx + 1} untuk ${pkg.name}`}
              className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                activeIndex === idx
                  ? "border-primary ring-2 ring-primary/30"
                  : "border-border opacity-80 hover:opacity-100"
              }`}
            >
              <Image
                src={src}
                alt={`Thumbnail ${idx + 1} ${pkg.name}`}
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function PackageDetailInteractive({
  pkg,
  brandingOptions,
  whatsappNumber,
}: PackageDetailClientProps): React.JSX.Element {
  const [quantity, setQuantity] = useState(Math.max(pkg.moq, 25));
  const [selectedBrandingIds, setSelectedBrandingIds] = useState<string[]>([
    "kartu-ucapan",
  ]);

  const breakdown = useMemo(
    () =>
      calculateQuotation(
        {
          quantity,
          selectedBrandingIds,
          needsTaxInvoice: false,
          addressCount: 1,
        },
        pkg,
        brandingOptions
      ),
    [quantity, selectedBrandingIds, pkg, brandingOptions]
  );

  const selectedNames = useMemo(
    () =>
      brandingOptions
        .filter((opt) => selectedBrandingIds.includes(opt.id))
        .map((opt) => opt.shortLabel),
    [brandingOptions, selectedBrandingIds]
  );

  const waMessage = useMemo(
    () => formatQuickPackageWhatsAppMessage(pkg, quantity, selectedNames),
    [pkg, quantity, selectedNames]
  );

  const toggleBranding = (id: string): void => {
    setSelectedBrandingIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6 rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
        <div>
          <label
            htmlFor="detail-qty"
            className="block text-xs font-semibold tracking-wider text-muted-foreground uppercase"
          >
            Simulasi Jumlah Box (MOQ {pkg.moq})
          </label>
          <div className="mt-2 flex items-center gap-2">
            <input
              id="detail-qty"
              type="number"
              min={1}
              max={2000}
              inputMode="numeric"
              value={quantity}
              onChange={(e) => {
                const val = Number.parseInt(e.target.value, 10);
                setQuantity(Number.isNaN(val) ? 1 : Math.max(1, val));
              }}
              className="h-10 w-24 rounded-xl border border-input bg-background px-3 font-mono text-sm font-semibold text-foreground"
            />
            {[25, 50, 100, 250].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setQuantity(preset)}
                className={`hidden h-9 cursor-pointer rounded-full border px-3 font-mono text-xs font-semibold transition-colors sm:inline-flex sm:items-center ${
                  quantity === preset
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-secondary/60 text-foreground hover:border-primary/40"
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">
            Estimasi subtotal (belum PPN &amp; ongkir)
          </p>
          <p className="font-mono text-2xl font-bold text-primary">
            {formatRupiah(breakdown.subtotalBeforeTax)}
          </p>
          {breakdown.volumeDiscountPercent > 0 ? (
            <p className="text-xs font-semibold text-whatsapp dark:text-emerald-400">
              Hemat diskon volume {breakdown.volumeDiscountPercent}% (−
              {formatRupiah(breakdown.volumeDiscountAmount)})
            </p>
          ) : null}
        </div>
      </div>

      <BrandingOptionPicker
        options={brandingOptions}
        selectedIds={selectedBrandingIds}
        quantity={quantity}
        onToggle={toggleBranding}
        title="Tambahkan Opsi Branding Logo"
      />

      <div className="flex flex-col gap-3 sm:flex-row">
        <WaOrderButton
          message={waMessage}
          phone={whatsappNumber}
          size="lg"
          label="Minta Quotation via WhatsApp"
          className="flex-1"
        />
        <Link
          href={`/request-quotation?paket=${pkg.slug}`}
          className="inline-flex h-12 items-center justify-center rounded-full border border-primary/35 bg-card px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
        >
          Hitung Faktur Pajak &amp; Multi-Alamat
        </Link>
      </div>
    </div>
  );
}
