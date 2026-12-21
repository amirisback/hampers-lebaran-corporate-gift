import Image from "next/image";
import Link from "next/link";
import type { HamperPackage, HamperTier } from "@/lib/hampers-types";
import { OCCASION_LABELS, TIER_LABELS } from "@/lib/hampers-data";
import {
  formatQuickPackageWhatsAppMessage,
  formatRupiah,
} from "@/lib/hampers-utils";
import { QuotaBar } from "./quota-bar";
import { WaOrderButton } from "./wa-order-button";

const TIER_BADGE_CLASS: Record<HamperTier, string> = {
  silver:
    "bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600",
  gold: "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-700",
  platinum:
    "bg-emerald-900 text-amber-200 border-amber-500/40 dark:bg-emerald-950 dark:text-amber-300 dark:border-amber-600/50",
  "vip-custom":
    "bg-stone-900 text-amber-200 border-amber-500/60 dark:bg-amber-950 dark:text-amber-100 dark:border-amber-500/50",
};

interface HamperTierCardProps {
  pkg: HamperPackage;
  whatsappNumber?: string;
}

export function HamperTierCard({
  pkg,
  whatsappNumber,
}: HamperTierCardProps): React.JSX.Element {
  const maxDiscount = pkg.volumeDiscounts.reduce(
    (max, item) => Math.max(max, item.discountPercent),
    0
  );
  const waMessage = formatQuickPackageWhatsAppMessage(pkg, pkg.moq, []);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
      <Link
        href={`/paket/${pkg.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-muted focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
      >
        <Image
          src={pkg.image}
          alt={`Ilustrasi paket hampers ${pkg.name}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${TIER_BADGE_CLASS[pkg.tier]}`}
          >
            {TIER_LABELS[pkg.tier]}
          </span>
          {pkg.badge ? (
            <span className="inline-flex items-center rounded-full bg-card/95 px-2.5 py-0.5 text-[11px] font-semibold text-foreground shadow-xs backdrop-blur-xs">
              {pkg.badge}
            </span>
          ) : null}
        </div>
        {maxDiscount > 0 ? (
          <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-accent-foreground shadow-xs">
            Diskon s.d. {maxDiscount}%
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>{OCCASION_LABELS[pkg.occasion]}</span>
            <span className="font-mono">{pkg.sku}</span>
          </div>
          <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
            <Link
              href={`/paket/${pkg.slug}`}
              className="transition-colors hover:text-primary"
            >
              {pkg.name}
            </Link>
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {pkg.shortDescription}
          </p>
        </div>

        {/* Highlights of box items */}
        <div className="rounded-xl border border-border/80 bg-secondary/40 p-3 dark:bg-muted/50">
          <p className="mb-1.5 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
            Isi Box ({pkg.items.length} item)
          </p>
          <ul className="space-y-1 text-xs text-foreground/90">
            {pkg.items.slice(0, 3).map((item) => (
              <li key={item.name} className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  aria-hidden="true"
                />
                <span className="line-clamp-1">
                  {item.name}{" "}
                  <span className="text-muted-foreground">({item.qty})</span>
                </span>
              </li>
            ))}
            {pkg.items.length > 3 ? (
              <li className="pl-3.5 text-[11px] font-medium text-primary">
                + {pkg.items.length - 3} item lainnya di detail paket
              </li>
            ) : null}
          </ul>
        </div>

        {/* Pricing */}
        <div className="flex items-end justify-between gap-2 border-t border-border pt-3">
          <div>
            <p className="text-[11px] font-medium text-muted-foreground">
              Harga satuan / box (MOQ {pkg.moq})
            </p>
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-mono text-xl font-bold text-primary">
                {formatRupiah(pkg.pricePerBox)}
              </span>
              {pkg.compareAtPrice ? (
                <span className="font-mono text-xs text-muted-foreground line-through">
                  {formatRupiah(pkg.compareAtPrice)}
                </span>
              ) : null}
            </div>
          </div>
          <span className="text-right text-[11px] text-muted-foreground">
            Belum PPN
          </span>
        </div>

        <QuotaBar quota={pkg.quota} compact />

        <div className="mt-auto flex flex-col gap-2 pt-1 sm:flex-row">
          <Link
            href={`/paket/${pkg.slug}`}
            className="inline-flex h-10 flex-1 items-center justify-center rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Detail Isi Box
          </Link>
          <WaOrderButton
            message={waMessage}
            phone={whatsappNumber}
            label="Quotation"
            size="sm"
            className="flex-1"
          />
        </div>
      </div>
    </article>
  );
}
