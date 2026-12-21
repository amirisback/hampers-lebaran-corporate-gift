import type { Metadata } from "next";
import { getCurrentLocale } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import {
  getAllBrandingOptions,
  getAllPackages,
  getStudioProfile,
} from "@/lib/hampers-data";
import { SiteShell } from "../_components/site-shell";
import { QuotationEstimator } from "../_components/quotation-estimator";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  return generatePageSeo({
    title: "Kalkulator Estimasi & Request Quotation",
    description:
      "Hitung estimasi kebutuhan hampers korporat Anda: pilih tier paket, volume box, branding logo, surat penawaran resmi, faktur pajak PPN 11%, dan pengiriman multi-alamat.",
    locale,
    pathname: "/request-quotation",
  });
}

interface RequestQuotationPageProps {
  searchParams: Promise<{ paket?: string }>;
}

export default async function RequestQuotationPage({
  searchParams,
}: RequestQuotationPageProps): Promise<React.JSX.Element> {
  const params = await searchParams;
  const packages = getAllPackages();
  const brandingOptions = getAllBrandingOptions();
  const studio = getStudioProfile();

  return (
    <SiteShell>
      <section className="geometric-motif border-b border-border bg-secondary/40 py-10 dark:bg-card/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            Tanpa Checkout Otomatis • {studio.quotationSla}
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Request Quotation &amp; Kalkulator Estimasi Korporat
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Sesuaikan tier paket, jumlah box, opsi branding logo, kebutuhan
            surat penawaran resmi &amp; faktur pajak PPN{" "}
            {studio.taxRatePercent}%, serta perkiraan titik alamat kirim untuk
            langsung menghasilkan pesan WhatsApp terstruktur.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <QuotationEstimator
          packages={packages}
          brandingOptions={brandingOptions}
          studio={studio}
          initialPackageSlug={params.paket}
        />
      </section>
    </SiteShell>
  );
}
