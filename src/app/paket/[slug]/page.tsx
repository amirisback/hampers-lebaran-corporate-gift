import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCurrentLocale } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import {
  OCCASION_LABELS,
  TIER_LABELS,
  getAllPackages,
  getBrandingOptionsForPackage,
  getPackageBySlug,
  getStudioProfile,
} from "@/lib/hampers-data";
import { formatRupiah } from "@/lib/hampers-utils";
import { SiteShell } from "@/app/_components/site-shell";
import { QuotaBar } from "@/app/_components/quota-bar";
import { HamperTierCard } from "@/app/_components/hamper-tier-card";
import {
  PackageDetailGallery,
  PackageDetailInteractive,
} from "./package-detail-client";

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  return getAllPackages().map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  const locale = await getCurrentLocale();

  if (!pkg) {
    return generatePageSeo({
      title: "Paket Tidak Ditemukan",
      description: "Paket hampers yang dicari tidak tersedia.",
      locale,
      pathname: `/paket/${slug}`,
      noIndex: true,
    });
  }

  return generatePageSeo({
    title: `${pkg.name} — Tier ${TIER_LABELS[pkg.tier]}`,
    description: pkg.shortDescription,
    locale,
    pathname: `/paket/${pkg.slug}`,
  });
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<React.JSX.Element> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  if (!pkg) {
    notFound();
  }

  const studio = getStudioProfile();
  const brandingOptions = getBrandingOptionsForPackage(pkg);
  const relatedPackages = getAllPackages()
    .filter((item) => item.slug !== pkg.slug)
    .slice(0, 3);

  return (
    <SiteShell>
      {/* Breadcrumb */}
      <div className="border-b border-border bg-secondary/40 dark:bg-card/40">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3 text-xs text-muted-foreground sm:px-6 lg:px-8"
        >
          <Link href="/" className="hover:text-primary">
            Beranda
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/paket" className="hover:text-primary">
            Katalog Paket
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-foreground">{pkg.name}</span>
        </nav>
      </div>

      {/* Main Package Detail */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Gallery & Specifications */}
          <div className="space-y-6 lg:col-span-5">
            <PackageDetailGallery pkg={pkg} />

            {/* Box Specifications */}
            <div className="rounded-2xl border border-border bg-card p-5 shadow-xs">
              <h2 className="text-sm font-bold tracking-wider text-foreground uppercase">
                Spesifikasi Kemasan
              </h2>
              <dl className="mt-4 divide-y divide-border text-sm">
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-muted-foreground">SKU Produk</dt>
                  <dd className="font-mono font-semibold text-foreground">
                    {pkg.sku}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-muted-foreground">Dimensi Box</dt>
                  <dd className="font-mono text-foreground">{pkg.dimensions}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-muted-foreground">Berat Estimasi</dt>
                  <dd className="font-mono text-foreground">
                    {(pkg.weightGram / 1000).toFixed(2)} kg / box
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-muted-foreground">Material Kemasan</dt>
                  <dd className="max-w-[60%] text-right text-foreground">
                    {pkg.boxMaterial}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-muted-foreground">Lead Time Produksi</dt>
                  <dd className="font-medium text-foreground">
                    {pkg.leadTimeDays}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-muted-foreground">Minimal Order (MOQ)</dt>
                  <dd className="font-mono font-semibold text-primary">
                    {pkg.moq} box
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Info, Contents, Discounts & Interactive CTA */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Tier {TIER_LABELS[pkg.tier]}
                </span>
                <span className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                  {OCCASION_LABELS[pkg.occasion]}
                </span>
                {pkg.badge ? (
                  <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                    {pkg.badge}
                  </span>
                ) : null}
              </div>

              <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {pkg.name}
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {pkg.description}
              </p>

              <div className="flex flex-wrap items-baseline gap-3 pt-1">
                <span className="font-mono text-3xl font-bold text-primary">
                  {formatRupiah(pkg.pricePerBox)}
                </span>
                {pkg.compareAtPrice ? (
                  <span className="font-mono text-base text-muted-foreground line-through">
                    {formatRupiah(pkg.compareAtPrice)}
                  </span>
                ) : null}
                <span className="text-xs text-muted-foreground">
                  per box • belum termasuk PPN {studio.taxRatePercent}%
                </span>
              </div>
            </div>

            {/* Quota Card */}
            <div className="rounded-2xl border border-border bg-secondary/40 p-5 dark:bg-card">
              <h2 className="mb-3 text-sm font-bold text-foreground">
                Status Kuota Pre-Order
              </h2>
              <QuotaBar quota={pkg.quota} />
            </div>

            {/* Full Box Contents */}
            <div className="rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6">
              <h2 className="font-display text-xl font-bold text-foreground">
                Rincian Lengkap Isi Box ({pkg.items.length} item)
              </h2>
              <ul className="mt-4 divide-y divide-border">
                {pkg.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-start justify-between gap-4 py-3"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {item.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-secondary px-2.5 py-0.5 font-mono text-xs font-semibold text-secondary-foreground">
                      {item.qty}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Volume Discount Table */}
            <div className="rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6">
              <h2 className="font-display text-xl font-bold text-foreground">
                Skema Diskon Volume Korporat
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Potongan harga dihitung otomatis pada kalkulator quotation &amp;
                tercantum di surat penawaran resmi.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border text-xs text-muted-foreground uppercase">
                    <tr>
                      <th className="py-2 pr-4">Jumlah Pemesanan</th>
                      <th className="py-2 pr-4">Diskon</th>
                      <th className="py-2">Harga Satuan Setelah Diskon</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {pkg.volumeDiscounts.map((tier) => {
                      const discountedPrice = Math.round(
                        pkg.pricePerBox * (1 - tier.discountPercent / 100)
                      );
                      const qtyLabel =
                        tier.maxQty === null
                          ? `≥ ${tier.minQty} box`
                          : `${tier.minQty} – ${tier.maxQty} box`;
                      return (
                        <tr key={qtyLabel}>
                          <td className="py-2.5 pr-4 font-mono text-xs font-medium text-foreground">
                            {qtyLabel}
                          </td>
                          <td className="py-2.5 pr-4">
                            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-200">
                              Hemat {tier.discountPercent}%
                            </span>
                          </td>
                          <td className="py-2.5 font-mono text-sm font-bold text-primary">
                            {formatRupiah(discountedPrice)} / box
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Interactive Branding + Quick Quote */}
            <PackageDetailInteractive
              pkg={pkg}
              brandingOptions={brandingOptions}
              whatsappNumber={studio.whatsappNumber}
            />
          </div>
        </div>
      </section>

      {/* Related Packages */}
      <section className="border-t border-border bg-secondary/40 py-14 dark:bg-card/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-foreground">
              Alternatif Paket Lainnya
            </h2>
            <Link
              href="/paket"
              className="text-sm font-semibold text-primary underline underline-offset-4"
            >
              Lihat Semua
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedPackages.map((item) => (
              <HamperTierCard
                key={item.id}
                pkg={item}
                whatsappNumber={studio.whatsappNumber}
              />
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
