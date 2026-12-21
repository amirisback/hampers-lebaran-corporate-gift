"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type {
  BrandingOption,
  HamperPackage,
  StudioProfile,
} from "@/lib/hampers-types";
import {
  calculateQuotation,
  formatQuotationWhatsAppMessage,
  formatRupiah,
} from "@/lib/hampers-utils";
import { BrandingOptionPicker } from "./branding-option-picker";
import { WaOrderButton } from "./wa-order-button";
import { QuotaBar } from "./quota-bar";

interface QuotationEstimatorProps {
  packages: HamperPackage[];
  brandingOptions: BrandingOption[];
  studio: StudioProfile;
  initialPackageSlug?: string;
}

export function QuotationEstimator({
  packages,
  brandingOptions,
  studio,
  initialPackageSlug,
}: QuotationEstimatorProps): React.JSX.Element {
  const defaultPkg =
    packages.find((p) => p.slug === initialPackageSlug) ??
    packages.find((p) => p.featured) ??
    packages[0];

  const [companyName, setCompanyName] = useState("");
  const [picName, setPicName] = useState("");
  const [packageSlug, setPackageSlug] = useState(defaultPkg?.slug ?? "");
  const [quantity, setQuantity] = useState(50);
  const [selectedBrandingIds, setSelectedBrandingIds] = useState<string[]>([
    "kartu-ucapan",
  ]);
  const [needsQuotationLetter, setNeedsQuotationLetter] = useState(true);
  const [needsTaxInvoice, setNeedsTaxInvoice] = useState(true);
  const [addressCount, setAddressCount] = useState(5);
  const [targetDeliveryDate, setTargetDeliveryDate] = useState("2027-03-17");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedPkg = useMemo(
    () => packages.find((p) => p.slug === packageSlug) ?? defaultPkg,
    [packages, packageSlug, defaultPkg]
  );

  const availableBranding = useMemo(() => {
    if (!selectedPkg) return [];
    return brandingOptions.filter((opt) =>
      selectedPkg.allowedBrandingIds.includes(opt.id)
    );
  }, [brandingOptions, selectedPkg]);

  const effectiveSelectedBrandingIds = useMemo(() => {
    const allowedSet = new Set(availableBranding.map((b) => b.id));
    return selectedBrandingIds.filter((id) => allowedSet.has(id));
  }, [availableBranding, selectedBrandingIds]);

  const breakdown = useMemo(
    () =>
      calculateQuotation(
        {
          quantity,
          selectedBrandingIds: effectiveSelectedBrandingIds,
          needsTaxInvoice,
          addressCount,
        },
        selectedPkg,
        availableBranding,
        {
          taxRatePercent: studio.taxRatePercent,
          multiAddressHandlingPerPoint: studio.multiAddressHandlingPerPoint,
        }
      ),
    [
      quantity,
      effectiveSelectedBrandingIds,
      needsTaxInvoice,
      addressCount,
      selectedPkg,
      availableBranding,
      studio.taxRatePercent,
      studio.multiAddressHandlingPerPoint,
    ]
  );

  const whatsappMessage = useMemo(
    () =>
      formatQuotationWhatsAppMessage(
        {
          companyName,
          picName,
          packageSlug: selectedPkg.slug,
          quantity: breakdown.quantity,
          selectedBrandingIds: effectiveSelectedBrandingIds,
          needsQuotationLetter,
          needsTaxInvoice,
          addressCount: breakdown.addressCount,
          targetDeliveryDate,
          notes,
        },
        selectedPkg,
        breakdown
      ),
    [
      companyName,
      picName,
      selectedPkg,
      breakdown,
      effectiveSelectedBrandingIds,
      needsQuotationLetter,
      needsTaxInvoice,
      targetDeliveryDate,
      notes,
    ]
  );

  const toggleBranding = (id: string): void => {
    setSelectedBrandingIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyMessage = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handlePackageChange = (slug: string): void => {
    setPackageSlug(slug);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Form Column */}
      <form
        className="space-y-6 rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-8 lg:col-span-7"
        onSubmit={(e) => e.preventDefault()}
        aria-label="Formulir kalkulator estimasi dan request quotation"
      >
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Detail Kebutuhan Korporat
          </h2>
          <p className="text-sm text-muted-foreground">
            Lengkapi parameter pesanan di bawah. Estimasi harga &amp; draf pesan
            WhatsApp diperbarui otomatis tanpa pembayaran online.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="companyName"
              className="block text-sm font-medium text-foreground"
            >
              Nama Perusahaan / Instansi
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              autoComplete="organization"
              placeholder="cth. PT Nusantara Karya Sejahtera"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary/30"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="picName"
              className="block text-sm font-medium text-foreground"
            >
              Nama PIC / Divisi (opsional)
            </label>
            <input
              id="picName"
              name="picName"
              type="text"
              autoComplete="name"
              placeholder="cth. Budi Santoso — Procurement"
              value={picName}
              onChange={(e) => setPicName(e.target.value)}
              className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary/30"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="packageSlug"
            className="block text-sm font-medium text-foreground"
          >
            Pilih Paket Hampers
          </label>
          <select
            id="packageSlug"
            name="packageSlug"
            value={selectedPkg.slug}
            onChange={(e) => handlePackageChange(e.target.value)}
            className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary/30"
          >
            {packages.map((pkg) => (
              <option key={pkg.id} value={pkg.slug}>
                {pkg.name} ({pkg.sku}) — {formatRupiah(pkg.pricePerBox)}/box
                (MOQ {pkg.moq})
              </option>
            ))}
          </select>
          <div className="pt-2">
            <QuotaBar quota={selectedPkg.quota} compact />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label
              htmlFor="quantity"
              className="block text-sm font-medium text-foreground"
            >
              Jumlah Box
            </label>
            <input
              id="quantity"
              name="quantity"
              type="number"
              min={1}
              max={2000}
              inputMode="numeric"
              value={quantity}
              onChange={(e) => {
                const val = Number.parseInt(e.target.value, 10);
                setQuantity(Number.isNaN(val) ? 1 : Math.max(1, val));
              }}
              className="h-11 w-full rounded-xl border border-input bg-background px-3.5 font-mono text-sm text-foreground focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary/30"
            />
            <p className="text-[11px] text-muted-foreground">
              MOQ paket: {selectedPkg.moq} box
            </p>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="addressCount"
              className="block text-sm font-medium text-foreground"
            >
              Titik Alamat Kirim
            </label>
            <input
              id="addressCount"
              name="addressCount"
              type="number"
              min={1}
              max={500}
              inputMode="numeric"
              value={addressCount}
              onChange={(e) => {
                const val = Number.parseInt(e.target.value, 10);
                setAddressCount(Number.isNaN(val) ? 1 : Math.max(1, val));
              }}
              className="h-11 w-full rounded-xl border border-input bg-background px-3.5 font-mono text-sm text-foreground focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary/30"
            />
            <p className="text-[11px] text-muted-foreground">
              1 alamat utama gratis sortir
            </p>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="targetDeliveryDate"
              className="block text-sm font-medium text-foreground"
            >
              Target Tanggal Kirim
            </label>
            <input
              id="targetDeliveryDate"
              name="targetDeliveryDate"
              type="date"
              value={targetDeliveryDate}
              onChange={(e) => setTargetDeliveryDate(e.target.value)}
              className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary/30"
            />
          </div>
        </div>

        {/* Quick Volume Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Pilihan cepat:
          </span>
          {[25, 50, 100, 250].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setQuantity(preset)}
              className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-xs font-semibold transition-colors ${
                quantity === preset
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-secondary/70 text-foreground hover:border-primary/40"
              }`}
            >
              {preset} box
            </button>
          ))}
        </div>

        <BrandingOptionPicker
          options={availableBranding}
          selectedIds={effectiveSelectedBrandingIds}
          quantity={breakdown.quantity}
          onToggle={toggleBranding}
        />

        {/* Corporate Documents Checkboxes */}
        <fieldset className="space-y-3 rounded-xl border border-border bg-secondary/40 p-4 dark:bg-muted/40">
          <legend className="px-1 text-sm font-semibold text-foreground">
            Dokumen Administrasi Perusahaan
          </legend>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={needsQuotationLetter}
              onChange={(e) => setNeedsQuotationLetter(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-primary"
            />
            <span className="text-sm text-foreground">
              Butuh <strong>Surat Penawaran Resmi (Quotation PDF)</strong>{" "}
              <span className="block text-xs text-muted-foreground">
                Berkop perusahaan lengkap dengan rincian SKU, diskon volume, dan
                syarat termin pembayaran.
              </span>
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={needsTaxInvoice}
              onChange={(e) => setNeedsTaxInvoice(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-primary"
            />
            <span className="text-sm text-foreground">
              Butuh <strong>Faktur Pajak (PPN {studio.taxRatePercent}%)</strong>
              <span className="block text-xs text-muted-foreground">
                e-Faktur diterbitkan sesuai data NPWP/SPPKP perusahaan saat PO
                diproses.
              </span>
            </span>
          </label>
        </fieldset>

        <div className="space-y-1.5">
          <label
            htmlFor="notes"
            className="block text-sm font-medium text-foreground"
          >
            Catatan Tambahan (opsional)
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            placeholder="Contoh: minta kombinasi kartu ucapan Indonesia & Inggris, kirim ke cabang Jakarta & Bandung, atau butuh sampel terlebih dahulu."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary/30"
          />
        </div>
      </form>

      {/* Right Summary & WhatsApp Output Column */}
      <aside className="space-y-5 lg:col-span-5">
        <div className="sticky top-28 space-y-5 rounded-2xl border border-primary/25 bg-card p-5 shadow-sm sm:p-6">
          <div className="flex items-start justify-between gap-2 border-b border-border pb-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-accent uppercase">
                Ringkasan Estimasi
              </p>
              <h3 className="font-display mt-0.5 text-xl font-bold text-foreground">
                {selectedPkg.name}
              </h3>
            </div>
            <Link
              href={`/paket/${selectedPkg.slug}`}
              className="shrink-0 text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-80"
            >
              Lihat Isi Box
            </Link>
          </div>

          {breakdown.exceedsQuota ? (
            <div
              role="status"
              className="rounded-xl border border-amber-400/70 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-100"
            >
              Jumlah <strong>{breakdown.quantity} box</strong> melebihi sisa
              kuota batch saat ini ({breakdown.remainingQuota} box). Tim kami
              dapat membuka slot tambahan di batch berikutnya saat konfirmasi
              WhatsApp.
            </div>
          ) : null}

          {breakdown.hasMoqWarning ? (
            <div
              role="status"
              className="rounded-xl border border-amber-400/70 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-100"
            >
              Perhatian: jumlah box saat ini di bawah MOQ paket atau salah satu
              opsi branding. Konfirmasi alternatif kustomisasi bersama tim kami.
            </div>
          ) : null}

          <dl className="space-y-2.5 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">
                Harga Box ({breakdown.quantity} ×{" "}
                {formatRupiah(breakdown.unitPrice)})
              </dt>
              <dd className="font-mono font-medium text-foreground">
                {formatRupiah(breakdown.baseSubtotal)}
              </dd>
            </div>

            {breakdown.volumeDiscountPercent > 0 ? (
              <div className="flex justify-between gap-2 text-whatsapp dark:text-emerald-400">
                <dt>Diskon Volume ({breakdown.volumeDiscountPercent}%)</dt>
                <dd className="font-mono font-semibold">
                  −{formatRupiah(breakdown.volumeDiscountAmount)}
                </dd>
              </div>
            ) : null}

            {breakdown.brandingItems.map((item) => (
              <div key={item.id} className="flex justify-between gap-2">
                <dt className="text-muted-foreground">
                  Branding: {item.name}
                </dt>
                <dd className="shrink-0 font-mono font-medium text-foreground">
                  {item.freeApplied ? "Gratis" : formatRupiah(item.totalCost)}
                </dd>
              </div>
            ))}

            <div className="flex justify-between gap-2">
              <dt className="text-muted-foreground">
                Sortir Multi-Alamat ({breakdown.addressCount} titik)
              </dt>
              <dd className="font-mono font-medium text-foreground">
                {breakdown.multiAddressHandlingFee === 0
                  ? "Gratis"
                  : formatRupiah(breakdown.multiAddressHandlingFee)}
              </dd>
            </div>

            <div className="flex justify-between gap-2 border-t border-border pt-2.5">
              <dt className="font-medium text-foreground">
                Estimasi Subtotal (sebelum PPN)
              </dt>
              <dd className="font-mono font-semibold text-foreground">
                {formatRupiah(breakdown.subtotalBeforeTax)}
              </dd>
            </div>

            {needsTaxInvoice ? (
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">
                  PPN {breakdown.taxRatePercent}% (Faktur Pajak)
                </dt>
                <dd className="font-mono font-medium text-foreground">
                  {formatRupiah(breakdown.taxAmount)}
                </dd>
              </div>
            ) : null}

            <div className="flex items-baseline justify-between gap-2 border-t border-border pt-3">
              <dt className="text-base font-bold text-foreground">
                Total Estimasi
              </dt>
              <dd className="text-right">
                <span className="font-mono block text-xl font-bold text-primary">
                  {formatRupiah(breakdown.estimatedGrandTotal)}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  ~{formatRupiah(breakdown.estimatedPerBoxAllIn)} / box
                </span>
              </dd>
            </div>
          </dl>

          <p className="rounded-xl bg-secondary/70 p-3 text-[11px] leading-relaxed text-muted-foreground dark:bg-muted/60">
            Catatan: Ongkos kirim ekspedisi aktual antar kota tidak termasuk
            dalam estimasi di atas dan akan dirinci final pada surat penawaran
            resmi (PDF).
          </p>

          <div className="space-y-2.5">
            <WaOrderButton
              message={whatsappMessage}
              phone={studio.whatsappNumber}
              label="Kirim Request Quotation via WhatsApp"
              size="lg"
              fullWidth
            />
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-full border border-border bg-card text-xs font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {copied
                ? "Teks quotation berhasil disalin!"
                : "Salin Format Pesan Quotation"}
            </button>
          </div>

          <details className="rounded-xl border border-border bg-background/80 p-3 text-xs">
            <summary className="cursor-pointer font-semibold text-foreground">
              Preview Pesan WhatsApp Otomatis
            </summary>
            <pre className="mt-3 max-h-60 overflow-auto whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-muted-foreground">
              {whatsappMessage}
            </pre>
          </details>
        </div>
      </aside>
    </div>
  );
}
