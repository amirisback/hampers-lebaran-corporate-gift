import { getGlobalQuotaStats, getStudioProfile } from "@/lib/hampers-data";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

interface SiteShellProps {
  children: React.ReactNode;
}

export function SiteShell({ children }: SiteShellProps): React.JSX.Element {
  const studio = getStudioProfile();
  const globalQuota = getGlobalQuotaStats();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        seasonLabel={studio.activeSeasonLabel}
        remainingSlots={globalQuota.remaining}
        poDeadline={studio.poDeadlineGlobal}
        whatsappNumber={studio.whatsappNumber}
      />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
