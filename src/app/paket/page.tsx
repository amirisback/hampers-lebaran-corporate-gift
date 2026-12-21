import type { Metadata } from "next";
import { getCurrentLocale } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { getAllPackages, getStudioProfile } from "@/lib/hampers-data";
import { SiteShell } from "../_components/site-shell";
import { CatalogClient } from "./catalog-client";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  return generatePageSeo({
    title: "Katalog Paket Hampers",
    description:
      "Jelajahi seluruh paket hampers Lebaran, Natal/Tahun Baru, dan onboarding kantor bertingkat Silver, Gold, Platinum, hingga VIP Custom beserta kuota pre-order.",
    locale,
    pathname: "/paket",
  });
}

interface PaketPageProps {
  searchParams: Promise<{ tier?: string; occasion?: string }>;
}

export default async function PaketPage({
  searchParams,
}: PaketPageProps): Promise<React.JSX.Element> {
  const params = await searchParams;
  const packages = getAllPackages();
  const studio = getStudioProfile();

  return (
    <SiteShell>
      <section className="border-b border-border bg-secondary/40 py-10 dark:bg-card/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            Katalog Korporat • Harga Belum Termasuk PPN {studio.taxRatePercent}%
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Katalog Paket Hampers &amp; Corporate Gift
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Filter berdasarkan tier anggaran, momen perusahaan, rentang harga,
            atau kata kunci item. Tersedia tampilan tabel spesifikasi yang siap
            dicetak untuk persetujuan internal tim procurement/HR.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <CatalogClient
          packages={packages}
          whatsappNumber={studio.whatsappNumber}
          initialTier={params.tier}
          initialOccasion={params.occasion}
        />
      </section>
    </SiteShell>
  );
}
