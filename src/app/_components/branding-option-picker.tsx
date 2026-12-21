"use client";

import type { BrandingOption } from "@/lib/hampers-types";
import { formatRupiah } from "@/lib/hampers-utils";

interface BrandingOptionPickerProps {
  options: BrandingOption[];
  selectedIds: string[];
  quantity: number;
  onToggle: (id: string) => void;
  title?: string;
}

export function BrandingOptionPicker({
  options,
  selectedIds,
  quantity,
  onToggle,
  title = "Pilih Opsi Branding Logo Perusahaan",
}: BrandingOptionPickerProps): React.JSX.Element {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold text-foreground">{title}</legend>
      <div className="grid grid-cols-1 gap-3">
        {options.map((opt) => {
          const isSelected = selectedIds.includes(opt.id);
          const meetsMoq = quantity >= opt.moq;
          const isFree = opt.freeMinQty !== null && quantity >= opt.freeMinQty;

          return (
            <label
              key={opt.id}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-all ${
                isSelected
                  ? "border-primary bg-primary/5 ring-1 ring-primary/30 dark:bg-primary/10"
                  : "border-border bg-card hover:border-primary/40"
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => onToggle(opt.id)}
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-input accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <span className="text-sm font-semibold text-foreground">
                    {opt.name}
                  </span>
                  <span
                    className={`shrink-0 font-mono text-xs font-bold ${
                      isFree ? "text-whatsapp dark:text-emerald-400" : "text-primary"
                    }`}
                  >
                    {isFree
                      ? "GRATIS"
                      : `+${formatRupiah(opt.pricePerBox)}/box`}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {opt.surface}
                  {opt.freeMinQty !== null
                    ? ` • Gratis min. ${opt.freeMinQty} box`
                    : ""}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px]">
                  <span className="rounded-full bg-secondary px-2 py-0.5 font-medium text-secondary-foreground">
                    MOQ {opt.moq} box
                  </span>
                  <span className="rounded-full bg-secondary px-2 py-0.5 font-medium text-secondary-foreground">
                    +{opt.leadTimeExtraDays} hari kerja
                  </span>
                  {isSelected && !meetsMoq ? (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 font-semibold text-amber-900 dark:bg-amber-950/80 dark:text-amber-200">
                      Jumlah saat ini di bawah MOQ ({opt.moq} box)
                    </span>
                  ) : null}
                </div>
              </div>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
