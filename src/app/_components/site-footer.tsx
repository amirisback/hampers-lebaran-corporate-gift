import Link from "next/link";
import { getStudioProfile } from "@/lib/hampers-data";
import { WaOrderButton } from "./wa-order-button";

export function SiteFooter(): React.JSX.Element {
  const studio = getStudioProfile();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-secondary/60 text-foreground dark:bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground"
                aria-hidden="true"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="8" width="18" height="4" rx="1" />
                  <path d="M12 8v13" />
                  <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
                  <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
                </svg>
              </span>
              <span className="font-display text-lg font-bold tracking-tight">
                {studio.brandName}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {studio.tagline}. Mendukung surat penawaran resmi (PDF), faktur
              pajak PPN {studio.taxRatePercent}%, dan pengiriman multi-alamat
              dengan rekap resi terpusat.
            </p>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground">
              <span
                className="h-2 w-2 rounded-full bg-whatsapp"
                aria-hidden="true"
              />
              {studio.quotationSla}
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h2 className="text-sm font-semibold tracking-wide text-foreground uppercase">
              Navigasi Katalog
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/paket"
                  className="transition-colors hover:text-primary"
                >
                  Semua Paket Hampers
                </Link>
              </li>
              <li>
                <Link
                  href="/paket?tier=silver"
                  className="transition-colors hover:text-primary"
                >
                  Tier Silver (Efisien &amp; Massal)
                </Link>
              </li>
              <li>
                <Link
                  href="/paket?tier=gold"
                  className="transition-colors hover:text-primary"
                >
                  Tier Gold (Favorit Korporat)
                </Link>
              </li>
              <li>
                <Link
                  href="/paket?tier=platinum"
                  className="transition-colors hover:text-primary"
                >
                  Tier Platinum (Eksekutif)
                </Link>
              </li>
              <li>
                <Link
                  href="/corporate-branding"
                  className="transition-colors hover:text-primary"
                >
                  Opsi Branding Logo &amp; MOQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Procurement Column */}
          <div>
            <h2 className="text-sm font-semibold tracking-wide text-foreground uppercase">
              Layanan Korporat
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/request-quotation"
                  className="transition-colors hover:text-primary"
                >
                  Kalkulator Estimasi &amp; Quotation
                </Link>
              </li>
              <li>
                <Link
                  href="/faq#klien-korporat"
                  className="transition-colors hover:text-primary"
                >
                  Rekam Jejak Klien Korporat
                </Link>
              </li>
              <li>
                <Link
                  href="/faq#multi-alamat"
                  className="transition-colors hover:text-primary"
                >
                  Panduan Pengiriman Multi-Alamat
                </Link>
              </li>
              <li>
                <Link
                  href="/faq#faktur-pajak"
                  className="transition-colors hover:text-primary"
                >
                  Faktur Pajak PPN &amp; Termin PO
                </Link>
              </li>
              <li>
                <span className="text-foreground">
                  Tutup PO Lebaran: <strong>{studio.poDeadlineGlobal}</strong>
                </span>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold tracking-wide text-foreground uppercase">
              Kontak &amp; Jam Kerja
            </h2>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                {studio.address}
                <br />
                {studio.city}
              </p>
              <p className="font-medium text-foreground">
                {studio.operatingHours}
              </p>
              <p className="font-mono text-xs">{studio.whatsappDisplay}</p>
              <p className="text-xs">{studio.email}</p>
            </div>
            <WaOrderButton
              phone={studio.whatsappNumber}
              size="sm"
              label="Chat Tim Corporate"
              message="Halo Tim Corporate RayaGift Studio, saya ingin berkonsultasi mengenai pemesanan hampers perusahaan."
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {year} {studio.brandName}. Seluruh pemesanan diproses melalui
            surat penawaran resmi &amp; konfirmasi WhatsApp (tanpa checkout
            otomatis).
          </p>
          <p>Jakarta Selatan • Pengiriman ke seluruh kota besar Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
