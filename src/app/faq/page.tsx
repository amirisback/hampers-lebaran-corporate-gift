import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentLocale } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import {
  getCaseStudies,
  getCorporateClients,
  getFaqs,
  getStudioProfile,
} from "@/lib/hampers-data";
import { SiteShell } from "../_components/site-shell";
import { ClientLogoStrip } from "../_components/client-logo-strip";
import { WaOrderButton } from "../_components/wa-order-button";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  return generatePageSeo({
    title: "FAQ, Faktur Pajak & Klien Korporat",
    description:
      "Informasi lengkap klien korporat, studi kasus pengiriman multi-alamat, ketentuan PO & termin pembayaran, faktur pajak PPN 11%, dan jadwal produksi RayaGift Studio.",
    locale,
    pathname: "/faq",
  });
}

const MULTI_ADDRESS_STEPS = [
  {
    step: "01",
    title: "Unduh / Terima Template Excel",
    desc: "Tim kami mengirimkan sheet standar untuk daftar nama penerima, nomor aktif, alamat lengkap, kode pos, dan pesan kartu bila berbeda per penerima.",
  },
  {
    step: "02",
    title: "Verifikasi Kode Pos & Ongkir",
    desc: "Sebelum PO final, kami hitung total ongkos kirim aktual berbasis berat volumetrik dan zona ekspedisi (kurir dedicated/kargo/reguler).",
  },
  {
    step: "03",
    title: "Double Packing & QC Foto",
    desc: "Setiap box diberi label penerima unik, dilindungi bubble wrap tebal serta dus luar, dan difoto per batch sebelum berangkat.",
  },
  {
    step: "04",
    title: "Rekap Resi & Laporan Terpusat",
    desc: "Anda menerima satu file tracking gabungan beserta bukti terima hingga seluruh paket dinyatakan sampai di alamat tujuan.",
  },
];

export default function FaqPage(): React.JSX.Element {
  const clients = getCorporateClients();
  const caseStudies = getCaseStudies();
  const faqs = getFaqs();
  const studio = getStudioProfile();

  return (
    <SiteShell>
      {/* Header */}
      <section className="geometric-motif border-b border-border bg-secondary/40 py-12 dark:bg-card/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            Panduan Procurement &amp; Rekam Jejak
          </p>
          <h1 className="font-display mt-2 max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            FAQ Korporat, Faktur Pajak &amp; Portofolio Klien
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Seluruh ketentuan pengadaan kantor — mulai dari PO &amp; termin,
            penerbitan faktur pajak PPN {studio.taxRatePercent}%, pengiriman
            multi-alamat via Excel, hingga rekam jejak pengiriman skala besar.
          </p>
        </div>
      </section>

      {/* Corporate Clients */}
      <section
        id="klien-korporat"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <ClientLogoStrip clients={clients} />

        {/* Case Studies */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {caseStudies.map((cs) => (
            <article
              key={cs.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-semibold text-primary dark:bg-primary/20">
                    {cs.occasion}
                  </span>
                  <span className="text-muted-foreground">{cs.sector}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-foreground">
                  {cs.client}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {cs.highlight}
                </p>
              </div>
              <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
                <div>
                  <dt className="text-[11px] text-muted-foreground">Total</dt>
                  <dd className="font-mono text-sm font-bold text-primary">
                    {cs.totalBoxes} box
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-muted-foreground">Alamat</dt>
                  <dd className="font-mono text-sm font-bold text-foreground">
                    {cs.totalAddresses} titik
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-muted-foreground">Waktu</dt>
                  <dd className="text-xs font-semibold text-foreground">
                    {cs.leadTime}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      {/* Tax Invoice & PO Terms */}
      <section
        id="faktur-pajak"
        className="border-y border-border bg-secondary/40 py-12 dark:bg-card/40"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-xs">
            <p className="text-xs font-semibold tracking-widest text-accent uppercase">
              Administrasi &amp; Pembayaran
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-foreground">
              Ketentuan PO &amp; Termin Kantor
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <span>
                  <strong className="text-foreground">DP 50%</strong> saat
                  Purchase Order (PO) disetujui untuk mengunci slot produksi dan
                  material hardbox.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <span>
                  <strong className="text-foreground">Pelunasan 50%</strong>{" "}
                  sebelum armada pengiriman berangkat / H-1 jadwal kirim.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                <span>
                  <strong className="text-foreground">Termin NET 14</strong>{" "}
                  tersedia untuk perusahaan mitra tetap atau nilai PO di atas
                  Rp75.000.000 (melalui verifikasi dokumen).
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-xs">
            <p className="text-xs font-semibold tracking-widest text-accent uppercase">
              Perpajakan Korporat
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-foreground">
              Faktur Pajak PPN {studio.taxRatePercent}% (e-Faktur)
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                <span>
                  Harga pada katalog ditampilkan{" "}
                  <strong className="text-foreground">sebelum PPN</strong>.
                  Nominal PPN {studio.taxRatePercent}% dapat dihitung otomatis
                  di kalkulator quotation.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                <span>
                  Dokumen lengkap: Quotation PDF, Proforma Invoice, Faktur Pajak
                  (e-Faktur), dan Berita Acara serah terima.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                <span>
                  Cukup kirimkan NPWP/SPPKP perusahaan melalui WhatsApp setelah
                  surat penawaran disetujui.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Multi-Address Delivery Workflow */}
      <section
        id="multi-alamat"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            Logistik Terkoordinasi
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-foreground sm:text-3xl">
            Mekanisme Pengiriman Multi-Alamat via Excel
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MULTI_ADDRESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-border bg-card p-5 shadow-xs"
            >
              <span className="font-mono text-xs font-bold text-accent">
                LANGKAH {item.step}
              </span>
              <h3 className="mt-2 text-base font-bold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Accessible Native Accordion FAQ (non-exclusive for easy comparison) */}
      <section
        aria-labelledby="faq-list-heading"
        className="faq-accordion border-t border-border bg-secondary/40 py-12 dark:bg-card/40"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold tracking-widest text-accent uppercase">
              Pertanyaan Umum
            </p>
            <h2
              id="faq-list-heading"
              className="font-display mt-1 text-2xl font-bold text-foreground sm:text-3xl"
            >
              Hal yang Sering Ditanyakan Tim Procurement
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.id}
                className="group rounded-2xl border border-border bg-card shadow-xs open:border-primary/40"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground transition-colors hover:text-primary sm:text-base">
                  <div className="flex items-start gap-3">
                    <svg
                      className="faq-chevron mt-1 h-4 w-4 shrink-0 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                    <span>{faq.question}</span>
                  </div>
                  <span className="hidden shrink-0 rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-secondary-foreground sm:inline-flex">
                    {faq.category}
                  </span>
                </summary>
                <div className="border-t border-border/70 px-5 py-4 pl-12 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-primary/25 bg-card p-6 text-center sm:flex-row sm:text-left">
            <div>
              <p className="font-display text-lg font-bold text-foreground">
                Masih ada pertanyaan khusus seputar tender atau template PO?
              </p>
              <p className="text-sm text-muted-foreground">
                Tim corporate kami siap membantu pada jam kerja{" "}
                {studio.operatingHours}.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap justify-center gap-2">
              <Link
                href="/request-quotation"
                className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-sm font-semibold text-foreground hover:bg-secondary"
              >
                Kalkulator Quotation
              </Link>
              <WaOrderButton
                phone={studio.whatsappNumber}
                label="Tanya via WhatsApp"
                message="Halo Tim Corporate RayaGift Studio, saya memiliki pertanyaan mengenai proses PO, faktur pajak PPN, atau pengiriman multi-alamat."
              />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
