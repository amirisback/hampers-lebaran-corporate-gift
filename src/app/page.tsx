import Image from "next/image";
import Link from "next/link";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generateWebsiteJsonLd } from "@/lib/seo";
import {
  TIER_DESCRIPTIONS,
  TIER_LABELS,
  TIER_ORDER,
  getAllPackages,
  getCorporateClients,
  getFeaturedPackages,
  getGlobalQuotaStats,
  getStudioProfile,
  getTestimonials,
} from "@/lib/hampers-data";
import { formatRupiah } from "@/lib/hampers-utils";
import { SiteShell } from "./_components/site-shell";
import { HamperTierCard } from "./_components/hamper-tier-card";
import { ClientLogoStrip } from "./_components/client-logo-strip";
import { WaOrderButton } from "./_components/wa-order-button";

const B2B_ADVANTAGES = [
  {
    title: "Surat Penawaran Resmi (PDF)",
    desc: "Format berkop perusahaan dengan rincian SKU, diskon volume, syarat termin, dan jadwal produksi — siap diajukan ke divisi finance.",
    icon: (
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5" />
    ),
  },
  {
    title: "Faktur Pajak PPN 11%",
    desc: "Dukungan penerbitan e-Faktur resmi sesuai data NPWP/SPPKP perusahaan dengan invoice dan Berita Acara serah terima.",
    icon: (
      <path d="M9 14 4 9l5-5M20 20v-7a4 4 0 0 0-4-4H4M15 3h6v6M10 14 21 3" />
    ),
  },
  {
    title: "Pengiriman Multi-Alamat",
    desc: "Kirim ke puluhan hingga ratusan alamat rumah karyawan & kantor klien cukup lewat satu template Excel dan rekap resi terpusat.",
    icon: (
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
    ),
  },
  {
    title: "Branding Logo Custom",
    desc: "Kartu ucapan logo direksi, sleeve box & pita foil, hot stamp emboss emas, hingga laser grafir tumbler sesuai panduan merek.",
    icon: (
      <path d="M12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2z" />
    ),
  },
];

export default async function Home(): Promise<React.JSX.Element> {
  const { locale } = await getCurrentDictionary();
  const websiteJsonLd = generateWebsiteJsonLd(locale);
  const studio = getStudioProfile();
  const allPackages = getAllPackages();
  const featuredPackages = getFeaturedPackages();
  const clients = getCorporateClients();
  const testimonials = getTestimonials();
  const globalQuota = getGlobalQuotaStats();

  const tierSummaries = TIER_ORDER.map((tier) => {
    const tierPkgs = allPackages.filter((pkg) => pkg.tier === tier);
    const minPrice = Math.min(...tierPkgs.map((pkg) => pkg.pricePerBox));
    return {
      tier,
      label: TIER_LABELS[tier],
      description: TIER_DESCRIPTIONS[tier],
      count: tierPkgs.length,
      minPrice,
    };
  });

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd),
        }}
      />

      {/* Hero Section */}
      <section className="geometric-motif relative overflow-hidden border-b border-border bg-background">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="space-y-6 lg:col-span-7">
            {/* Live Pre-Order Quota Pill (adapted from umkm-self-service reference pattern) */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-primary/25 bg-card px-3.5 py-1.5 text-xs font-medium text-foreground shadow-xs">
              <span
                className="h-2 w-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span className="font-semibold text-primary">
                {studio.activeSeasonLabel}
              </span>
              <span className="text-border">|</span>
              <span className="font-mono font-semibold text-accent">
                Sisa {globalQuota.remaining} dari {globalQuota.totalSlots} slot
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-3xl leading-[1.15] font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
                Hampers Lebaran &amp; Corporate Gift yang Berkesan untuk Klien
                dan Tim Anda
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Katalog paket bertingkat{" "}
                <strong className="text-foreground">
                  Silver, Gold, Platinum, hingga VIP Custom
                </strong>{" "}
                dengan branding logo perusahaan, surat penawaran resmi (PDF),
                faktur pajak PPN {studio.taxRatePercent}%, dan pengiriman
                multi-alamat. Tanpa checkout otomatis — langsung konsultasi &amp;
                request quotation via WhatsApp.
              </p>
            </div>

            {/* Active Quota Progress Card */}
            <div className="max-w-xl rounded-2xl border border-border bg-card p-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-foreground">
                  Status Kuota Produksi Lebaran 2027
                </span>
                <span className="font-mono font-semibold text-accent">
                  {globalQuota.percentFilled}% terisi
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={globalQuota.percentFilled}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Total kuota pre-order Lebaran terisi ${globalQuota.percentFilled}%`}
                className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-muted"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all"
                  style={{ width: `${globalQuota.percentFilled}%` }}
                />
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                <span>
                  <strong className="font-mono text-foreground">
                    {globalQuota.totalBooked}
                  </strong>{" "}
                  box telah dikunci perusahaan mitra
                </span>
                <span>
                  Tutup PO:{" "}
                  <strong className="text-foreground">
                    {studio.poDeadlineGlobal}
                  </strong>
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <WaOrderButton
                size="lg"
                phone={studio.whatsappNumber}
                label="Minta Quotation via WhatsApp"
                message="Halo Tim Corporate RayaGift Studio, saya ingin meminta surat penawaran resmi (quotation) untuk pemesanan hampers Lebaran / corporate gift."
              />
              <Link
                href="/request-quotation"
                className="inline-flex h-12 items-center justify-center rounded-full border border-primary/30 bg-card px-6 text-base font-semibold text-primary transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Kalkulator Estimasi
              </Link>
              <Link
                href="/paket"
                className="inline-flex h-12 items-center justify-center px-3 text-sm font-semibold text-foreground/80 underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
              >
                Lihat Semua Paket →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-primary shadow-xl">
              <div className="relative aspect-[5/4] w-full">
                <Image
                  src="/images/hamper-hero-showcase.webp"
                  alt="Koleksi box hampers emerald dan aksen foil emas RayaGift Studio"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-3 divide-x divide-primary-foreground/15 border-t border-primary-foreground/15 bg-primary px-2 py-3 text-center text-primary-foreground">
                <div>
                  <p className="font-mono text-base font-bold sm:text-lg">
                    2 Jam
                  </p>
                  <p className="text-[11px] opacity-85">SLA Quotation</p>
                </div>
                <div>
                  <p className="font-mono text-base font-bold sm:text-lg">
                    PPN 11%
                  </p>
                  <p className="text-[11px] opacity-85">Faktur Pajak</p>
                </div>
                <div>
                  <p className="font-mono text-base font-bold sm:text-lg">
                    100+
                  </p>
                  <p className="text-[11px] opacity-85">Titik Alamat</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Tier Filter Strip */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-accent uppercase">
              Pilih Sesuai Anggaran
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Tier Paket Hampers Korporat
            </h2>
          </div>
          <Link
            href="/paket"
            className="text-sm font-semibold text-primary underline underline-offset-4 hover:opacity-80"
          >
            Buka Filter Lengkap ({allPackages.length} paket)
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tierSummaries.map((tier) => (
            <Link
              key={tier.tier}
              href={`/paket?tier=${tier.tier}`}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xl font-bold text-foreground group-hover:text-primary">
                    {tier.label}
                  </span>
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-secondary-foreground">
                    {tier.count} paket
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {tier.description}
                </p>
              </div>
              <div className="mt-5 flex items-baseline justify-between border-t border-border/70 pt-3">
                <span className="text-[11px] text-muted-foreground">Mulai</span>
                <span className="font-mono text-base font-bold text-primary">
                  {formatRupiah(tier.minPrice)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Packages */}
      <section className="border-y border-border bg-secondary/40 py-14 dark:bg-card/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-accent uppercase">
                Paling Banyak Dipesan Perusahaan
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Koleksi Unggulan Edisi Korporat
              </h2>
            </div>
            <Link
              href="/paket"
              className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-secondary"
            >
              Jelajahi Semua {allPackages.length} Paket
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredPackages.map((pkg) => (
              <HamperTierCard
                key={pkg.id}
                pkg={pkg}
                whatsappNumber={studio.whatsappNumber}
              />
            ))}
          </div>
        </div>
      </section>

      {/* B2B Service Advantages */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            Alur Pengadaan Tanpa Hambatan
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Dirancang Khusus untuk Standar Procurement &amp; HR
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Tidak perlu checkout keranjang yang merepotkan. Seluruh proses
            disiapkan agar persetujuan anggaran, perpajakan, hingga distribusi
            berjalan rapi.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {B2B_ADVANTAGES.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-xs"
            >
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-primary/20"
                aria-hidden="true"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {item.icon}
                </svg>
              </div>
              <h3 className="mt-4 text-base font-bold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Branding Banner Callout */}
        <div className="mt-10 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl border border-primary/20 bg-primary p-6 text-primary-foreground sm:p-8 lg:grid-cols-12 lg:p-10">
          <div className="space-y-3 lg:col-span-7">
            <p className="text-xs font-semibold tracking-widest text-amber-300 uppercase">
              Identitas Merek Perusahaan
            </p>
            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              Kustom Logo di Kartu Ucapan, Pita, Tutup Box &amp; Tumbler
            </h3>
            <p className="max-w-xl text-sm leading-relaxed opacity-90 sm:text-base">
              Kartu ucapan custom logo gratis untuk pemesanan minimal 20 box.
              Tersedia hot stamp foil emas (MOQ 50 box) dan grafir laser tumbler
              (MOQ 30 box) dengan approval foto dummy sebelum produksi massal.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/corporate-branding"
                className="inline-flex h-11 items-center justify-center rounded-full bg-amber-400 px-5 text-sm font-bold text-stone-950 transition-colors hover:bg-amber-300"
              >
                Lihat Opsi Branding &amp; MOQ
              </Link>
              <Link
                href="/request-quotation"
                className="inline-flex h-11 items-center justify-center rounded-full border border-primary-foreground/30 px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                Simulasi Harga Box
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-primary-foreground/20">
              <Image
                src="/images/branding-emboss.webp"
                alt="Contoh emboss logo foil emas pada tutup hardbox"
                fill
                sizes="(max-width: 1024px) 45vw, 22vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-primary-foreground/20">
              <Image
                src="/images/branding-tumbler.webp"
                alt="Contoh grafir laser logo pada tumbler stainless dan mug"
                fill
                sizes="(max-width: 1024px) 45vw, 22vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Clients Strip */}
      <section className="border-t border-border bg-secondary/40 py-14 dark:bg-card/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ClientLogoStrip clients={clients} />
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            Ulasan Tim Procurement &amp; GA
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Pengalaman Perusahaan Mitra
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {testimonials.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs"
            >
              <blockquote className="text-sm leading-relaxed text-foreground sm:text-base">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
                <div>
                  <p className="text-sm font-bold text-foreground">
                    {item.author}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.role} — {item.company}
                  </p>
                </div>
                <span className="rounded-full bg-secondary px-3 py-1 font-mono text-[11px] font-semibold text-secondary-foreground">
                  {item.orderScale}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Bottom Quotation CTA */}
      <section className="border-t border-border bg-card py-14">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            Kunci Slot Sebelum {studio.poDeadlineGlobal}
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
            Siap Menyiapkan Surat Penawaran Resmi untuk Perusahaan Anda?
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Hitung estimasi kebutuhan jumlah box, opsi branding logo, kebutuhan
            faktur pajak PPN, serta titik alamat pengiriman — lalu kirimkan
            langsung ke tim corporate kami melalui WhatsApp.
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <Link
              href="/request-quotation"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              Buka Kalkulator Quotation
            </Link>
            <WaOrderButton
              size="lg"
              phone={studio.whatsappNumber}
              label="Konsultasi via WhatsApp"
              message="Halo Tim Corporate RayaGift Studio, saya ingin berkonsultasi mengenai paket hampers, diskon volume, dan jadwal pengiriman multi-alamat."
            />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
