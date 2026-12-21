import type { PreOrderQuota } from "@/lib/hampers-types";
import { formatIndonesianDate, getQuotaSummary } from "@/lib/hampers-utils";

interface QuotaBarProps {
  quota: PreOrderQuota;
  compact?: boolean;
}

export function QuotaBar({
  quota,
  compact = false,
}: QuotaBarProps): React.JSX.Element {
  const summary = getQuotaSummary(quota);

  const badgeTone =
    summary.status === "almost-full"
      ? "bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-200"
      : summary.status === "limited"
        ? "bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
        : "bg-emerald-100 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-200";

  const barTone =
    summary.status === "almost-full"
      ? "bg-accent"
      : summary.status === "limited"
        ? "bg-amber-600"
        : "bg-primary";

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-medium text-muted-foreground">
          {compact ? quota.batchLabel : `${quota.batchLabel} • Terisi `}
          {compact ? null : (
            <strong className="font-mono text-foreground">
              {quota.booked}/{quota.total}
            </strong>
          )}
        </span>
        <span
          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${badgeTone}`}
        >
          Sisa {summary.remaining} slot
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={summary.percentFilled}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Kuota pre-order ${quota.batchLabel} terisi ${summary.percentFilled}%`}
        className="h-2 w-full overflow-hidden rounded-full bg-muted"
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ${barTone}`}
          style={{ width: `${summary.percentFilled}%` }}
        />
      </div>

      {compact ? (
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span>
            <strong className="font-mono text-foreground">
              {quota.booked}/{quota.total}
            </strong>{" "}
            box dipesan
          </span>
          <span>Tutup PO {formatIndonesianDate(quota.closingDate)}</span>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>
            Tutup PO:{" "}
            <strong className="text-foreground">
              {formatIndonesianDate(quota.closingDate)}
            </strong>
          </span>
          <span>Kirim: {quota.estimatedDispatchWindow}</span>
        </div>
      )}
    </div>
  );
}
