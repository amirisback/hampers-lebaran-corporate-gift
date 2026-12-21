import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCurrentLocale } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { getAllBrandingOptions, getStudioProfile } from "@/lib/hampers-data";
import { formatRupiah } from "@/lib/hampers-utils";
import { SiteShell } from "../_components/site-shell";
import { WaOrderButton } from "../_components/wa-order-button";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  return generatePageSeo({
    title: "Opsi Branding Korporat",
    description:
      "Showcase penerapan logo perusahaan pada kartu ucapan, sleeve box, pita satin, hot stamp emboss foil emas, dan laser grafir tumbler lengkap dengan MOQ & panduan file logo.",
    locale,
    pathname: "/corporate-branding",
  });
}

const FILE_GUIDELINES = [
  {
    title: "Format File Vektor Utama",
    detail:
      "Kirimkan logo dalam format .AI, .EPS, .SVG, atau .PDF vector (semua teks/font sudah di-convert to outline) agar hasil emboss dan grafir laser tajam.",
  },
  {
    title: "Alternatif Resolusi Tinggi",
    detail:
      "Khusus untuk cetak kartu ucapan dan belly band/sleeve berwarna, kami menerima PNG transparan atau TIFF dengan resolusi minimal 300 DPI (CMYK).",
  },
  {
    title: "Warna Brand & Kode Pantone",
    detail:
      "Sertakan brand guideline singkat (kode CMYK, HEX, atau Pantone) bila memilih opsi hardbox custom warna agar hasil produksi seragam.",
  },
  {
    title: "Tahap Approval Dummy",
    detail:
      "Tim desain kami menyiapkan digital mockup dalam 1×24 jam kerja dan foto sampel fisik (proof) sebelum produksi massal dimulai.",
  },
];

export default function CorporateBrandingPage(): React.JSX.Element {
  const brandingOptions = getAllBrandingOptions();
  const studio = getStudioProfile();

  return (
    <SiteShell>
      <section className="geometric-motif border-b border-border bg-secondary/40 py-12 dark:bg-card/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            Personalization &amp; Brand Identity
          </p>
          <h1 className="font-display mt-2 max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Opsi Branding Logo Perusahaan pada Setiap Detail Kemasan
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Tampilkan identitas perusahaan Anda secara elegan pada kartu ucapan,
            sleeve &amp; pita satin, tutup hardbox emboss foil emas, hingga
            laser grafir tumbler dan mug keramik.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/request-quotation"
              className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              Simulasikan Biaya Branding
            </Link>
            <WaOrderButton
              phone={studio.whatsappNumber}
              label="Konsultasi File Logo via WhatsApp"
              message="Halo Tim Corporate RayaGift Studio, saya ingin berkonsultasi mengenai opsi branding logo custom dan mengirimkan file logo perusahaan untuk dicek."
            />
          </div>
        </div>
      </section>

      {/* Showcase Cards */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {brandingOptions.map((opt) => (
            <article
              key={opt.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all hover:border-primary/40 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <Image
                  src={opt.previewImage}
                  alt={`Contoh penerapan ${opt.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-primary px-3 py-1 font-mono text-[11px] font-semibold text-primary-foreground shadow-xs">
                  MOQ {opt.moq} box
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-3 p-5">
                <h2 className="font-display text-xl font-bold text-foreground">
                  {opt.name}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {opt.description}
                </p>

                <dl className="mt-auto space-y-2 border-t border-border pt-4 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">Biaya Tambahan</dt>
                    <dd className="font-mono font-bold text-primary">
                      {formatRupiah(opt.pricePerBox)} / box
                      {opt.freeMinQty !== null
                        ? ` (Gratis ≥ ${opt.freeMinQty})`
                        : ""}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">Media Aplikasi</dt>
                    <dd className="max-w-[60%] text-right text-foreground">
                      {opt.surface}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">Tambahan Waktu</dt>
                    <dd className="font-medium text-foreground">
                      +{opt.leadTimeExtraDays} hari kerja
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">Format Logo</dt>
                    <dd className="max-w-[60%] text-right font-mono text-[11px] text-foreground">
                      {opt.acceptedFormats}
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* MOQ Comparison Table */}
      <section className="border-y border-border bg-secondary/40 py-12 dark:bg-card/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Ringkasan Ketentuan MOQ &amp; Lead Time Branding
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Gunakan tabel ini sebagai acuan saat menyusun spesifikasi PO dan
              jadwal distribusi perusahaan.
            </p>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card shadow-xs">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-border bg-secondary/70 text-xs tracking-wider text-muted-foreground uppercase">
                <tr>
                  <th className="px-4 py-3">Opsi Branding</th>
                  <th className="px-4 py-3">Minimal Order (MOQ)</th>
                  <th className="px-4 py-3">Harga / Box</th>
                  <th className="px-4 py-3">Tambahan Lead Time</th>
                  <th className="px-4 py-3">Catatan Gratis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {brandingOptions.map((opt) => (
                  <tr key={opt.id} className="hover:bg-secondary/30">
                    <td className="px-4 py-3 font-semibold text-foreground">
                      {opt.shortLabel}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-semibold">
                      {opt.moq} box
                    </td>
                    <td className="px-4 py-3 font-mono text-primary font-semibold">
                      {formatRupiah(opt.pricePerBox)}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      +{opt.leadTimeExtraDays} hari kerja
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {opt.freeMinQty !== null
                        ? `Gratis min. ${opt.freeMinQty} box`
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Logo File Submission Guidelines */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            Panduan Desain
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-foreground sm:text-3xl">
            Persiapan &amp; Pengiriman File Logo
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FILE_GUIDELINES.map((step, idx) => (
            <div
              key={step.title}
              className="rounded-2xl border border-border bg-card p-5 shadow-xs"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 font-mono text-xs font-bold text-primary dark:bg-primary/20">
                0{idx + 1}
              </span>
              <h3 className="mt-4 text-base font-bold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
