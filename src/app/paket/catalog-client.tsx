"use client";

import { useMemo, useState } from "react";
import type {
  HamperOccasion,
  HamperPackage,
  HamperTier,
} from "@/lib/hampers-types";
import { OCCASION_LABELS, TIER_LABELS, TIER_ORDER } from "@/lib/hampers-data";
import { formatRupiah } from "@/lib/hampers-utils";
import { HamperTierCard } from "../_components/hamper-tier-card";

type PriceRangeId = "all" | "under-350" | "350-700" | "above-700";

const PRICE_RANGES: Array<{ id: PriceRangeId; label: string }> = [
  { id: "all", label: "Semua Harga" },
  { id: "under-350", label: "< Rp350.000" },
  { id: "350-700", label: "Rp350.000 – Rp700.000" },
  { id: "above-700", label: "> Rp700.000" },
];

const OCCASION_KEYS: readonly HamperOccasion[] = [
  "lebaran",
  "natal-tahun-baru",
  "onboarding-event",
];

interface CatalogClientProps {
  packages: HamperPackage[];
  whatsappNumber: string;
  initialTier?: string;
  initialOccasion?: string;
}

export function CatalogClient({
  packages,
  whatsappNumber,
  initialTier,
  initialOccasion,
}: CatalogClientProps): React.JSX.Element {
  const validInitialTier = TIER_ORDER.includes(initialTier as HamperTier)
    ? (initialTier as HamperTier)
    : "all";
  const validInitialOccasion = OCCASION_KEYS.includes(
    initialOccasion as HamperOccasion
  )
    ? (initialOccasion as HamperOccasion)
    : "all";

  const [tierFilter, setTierFilter] = useState<HamperTier | "all">(
    validInitialTier
  );
  const [occasionFilter, setOccasionFilter] = useState<HamperOccasion | "all">(
    validInitialOccasion
  );
  const [priceRange, setPriceRange] = useState<PriceRangeId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showPrintable, setShowPrintable] = useState(false);

  const filteredPackages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return packages.filter((pkg) => {
      if (tierFilter !== "all" && pkg.tier !== tierFilter) return false;
      if (occasionFilter !== "all" && pkg.occasion !== occasionFilter) {
        return false;
      }
      if (priceRange === "under-350" && pkg.pricePerBox >= 350000) return false;
      if (
        priceRange === "350-700" &&
        (pkg.pricePerBox < 350000 || pkg.pricePerBox > 700000)
      ) {
        return false;
      }
      if (priceRange === "above-700" && pkg.pricePerBox <= 700000) return false;

      if (q) {
        const haystack = [
          pkg.name,
          pkg.sku,
          pkg.shortDescription,
          TIER_LABELS[pkg.tier],
          OCCASION_LABELS[pkg.occasion],
          ...pkg.items.map((item) => item.name),
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  }, [packages, tierFilter, occasionFilter, priceRange, searchQuery]);

  const resetFilters = (): void => {
    setTierFilter("all");
    setOccasionFilter("all");
    setPriceRange("all");
    setSearchQuery("");
  };

  const hasActiveFilter =
    tierFilter !== "all" ||
    occasionFilter !== "all" ||
    priceRange !== "all" ||
    searchQuery.trim() !== "";

  return (
    <div className="space-y-8">
      {/* Filter Controls Card */}
      <div className="no-print space-y-5 rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-5">
            <label
              htmlFor="catalog-search"
              className="mb-1.5 block text-xs font-semibold tracking-wider text-muted-foreground uppercase"
            >
              Pencarian Cepat
            </label>
            <input
              id="catalog-search"
              type="search"
              placeholder="Cari nama paket, SKU, nastar, tumbler..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-11 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary/30"
            />
          </div>

          <div className="md:col-span-4">
            <label
              htmlFor="occasion-filter"
              className="mb-1.5 block text-xs font-semibold tracking-wider text-muted-foreground uppercase"
            >
              Kategori Momen
            </label>
            <select
              id="occasion-filter"
              value={occasionFilter}
              onChange={(e) =>
                setOccasionFilter(e.target.value as HamperOccasion | "all")
              }
              className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary/30"
            >
              <option value="all">Semua Momen</option>
              {OCCASION_KEYS.map((key) => (
                <option key={key} value={key}>
                  {OCCASION_LABELS[key]}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label
              htmlFor="price-filter"
              className="mb-1.5 block text-xs font-semibold tracking-wider text-muted-foreground uppercase"
            >
              Rentang Harga
            </label>
            <select
              id="price-filter"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceRangeId)}
              className="h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary/30"
            >
              {PRICE_RANGES.map((range) => (
                <option key={range.id} value={range.id}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tier quick pill buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter tier paket">
            <button
              type="button"
              onClick={() => setTierFilter("all")}
              className={`h-9 cursor-pointer rounded-full border px-4 text-xs font-semibold transition-colors ${
                tierFilter === "all"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-secondary/60 text-foreground hover:border-primary/40"
              }`}
            >
              Semua Tier
            </button>
            {TIER_ORDER.map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setTierFilter(tier)}
                className={`h-9 cursor-pointer rounded-full border px-4 text-xs font-semibold transition-colors ${
                  tierFilter === tier
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-secondary/60 text-foreground hover:border-primary/40"
                }`}
              >
                {TIER_LABELS[tier]}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasActiveFilter ? (
              <button
                type="button"
                onClick={resetFilters}
                className="h-9 cursor-pointer rounded-full border border-border px-3.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                Reset Filter
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => setShowPrintable((prev) => !prev)}
              className="h-9 cursor-pointer rounded-full border border-primary/30 bg-primary/5 px-3.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/10"
            >
              {showPrintable ? "Tampilan Kartu" : "Ringkasan Tabel / Cetak"}
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <p>
          Menampilkan{" "}
          <strong className="font-mono text-foreground">
            {filteredPackages.length}
          </strong>{" "}
          dari{" "}
          <strong className="font-mono text-foreground">
            {packages.length}
          </strong>{" "}
          paket hampers korporat.
        </p>
        {showPrintable ? (
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print cursor-pointer rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary"
          >
            Cetak / Simpan PDF Ringkas
          </button>
        ) : null}
      </div>

      {/* Empty State */}
      {filteredPackages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
          <p className="font-display text-xl font-bold text-foreground">
            Paket tidak ditemukan
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Coba ubah kata kunci pencarian, tier, atau rentang harga yang
            dipilih.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
          >
            Tampilkan Semua Paket
          </button>
        </div>
      ) : showPrintable ? (
        /* Printable Specification Summary Table for HR / Procurement */
        <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-xs">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-border bg-secondary/70 text-xs tracking-wider text-muted-foreground uppercase">
              <tr>
                <th className="px-4 py-3">SKU</th>
                <th className="px-4 py-3">Nama Paket &amp; Tier</th>
                <th className="px-4 py-3">Momen</th>
                <th className="px-4 py-3">Harga/Box</th>
                <th className="px-4 py-3">MOQ</th>
                <th className="px-4 py-3">Sisa Kuota</th>
                <th className="px-4 py-3">Lead Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredPackages.map((pkg) => (
                <tr key={pkg.id} className="hover:bg-secondary/30">
                  <td className="px-4 py-3 font-mono text-xs">{pkg.sku}</td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-foreground">{pkg.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {TIER_LABELS[pkg.tier]} • {pkg.dimensions}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {OCCASION_LABELS[pkg.occasion]}
                  </td>
                  <td className="px-4 py-3 font-mono font-semibold text-primary">
                    {formatRupiah(pkg.pricePerBox)}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{pkg.moq} box</td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {Math.max(pkg.quota.total - pkg.quota.booked, 0)} /{" "}
                    {pkg.quota.total}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {pkg.leadTimeDays}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPackages.map((pkg) => (
            <HamperTierCard
              key={pkg.id}
              pkg={pkg}
              whatsappNumber={whatsappNumber}
            />
          ))}
        </div>
      )}
    </div>
  );
}
