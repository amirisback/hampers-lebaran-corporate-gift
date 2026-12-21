import type { CorporateClient } from "@/lib/hampers-types";

interface ClientLogoStripProps {
  clients: CorporateClient[];
  compact?: boolean;
}

export function ClientLogoStrip({
  clients,
  compact = false,
}: ClientLogoStripProps): React.JSX.Element {
  const totalBoxes = clients.reduce((sum, c) => sum + c.boxesDelivered, 0);
  const totalAddresses = clients.reduce((sum, c) => sum + c.addresses, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            Dipercaya Tim HR, GA &amp; Procurement
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Klien Korporat yang Telah Dilayani
          </h2>
        </div>
        <div className="flex flex-wrap gap-3 text-xs">
          <div className="rounded-xl border border-border bg-card px-4 py-2">
            <span className="font-mono text-base font-bold text-primary">
              {totalBoxes.toLocaleString("id-ID")}+
            </span>
            <p className="text-muted-foreground">Box terkirim</p>
          </div>
          <div className="rounded-xl border border-border bg-card px-4 py-2">
            <span className="font-mono text-base font-bold text-primary">
              {totalAddresses.toLocaleString("id-ID")}+
            </span>
            <p className="text-muted-foreground">Titik alamat tujuan</p>
          </div>
        </div>
      </div>

      <ul
        className={`grid grid-cols-2 gap-3 sm:grid-cols-3 ${
          compact ? "lg:grid-cols-5" : "lg:grid-cols-5"
        }`}
      >
        {clients.map((client) => (
          <li
            key={client.id}
            className="flex flex-col justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
          >
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 font-mono text-xs font-bold text-primary dark:bg-primary/20"
                aria-hidden="true"
              >
                {client.initials}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {client.name}
                </p>
                <p className="text-xs text-muted-foreground">{client.sector}</p>
              </div>
            </div>
            {compact ? null : (
              <div className="mt-3 flex items-center justify-between border-t border-border/70 pt-2 text-[11px] text-muted-foreground">
                <span>
                  <strong className="font-mono text-foreground">
                    {client.boxesDelivered}
                  </strong>{" "}
                  box
                </span>
                <span>{client.addresses} alamat</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
