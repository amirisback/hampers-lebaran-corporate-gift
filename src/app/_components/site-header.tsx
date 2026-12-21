"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { buildWhatsAppUrl } from "@/lib/hampers-utils";

interface NavItem {
  href: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Beranda" },
  { href: "/paket", label: "Katalog Paket" },
  { href: "/corporate-branding", label: "Branding" },
  { href: "/request-quotation", label: "Quotation" },
  { href: "/faq", label: "FAQ & Klien" },
];

interface SiteHeaderProps {
  seasonLabel: string;
  remainingSlots: number;
  poDeadline: string;
  whatsappNumber: string;
}

export function SiteHeader({
  seasonLabel,
  remainingSlots,
  poDeadline,
  whatsappNumber,
}: SiteHeaderProps): React.JSX.Element {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string): boolean => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const quickWaUrl = buildWhatsAppUrl(
    "Halo Tim Corporate RayaGift Studio, saya ingin meminta katalog dan surat penawaran resmi hampers korporat.",
    whatsappNumber
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      {/* Operational Pre-Order Status Bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-medium">
            <span
              className="inline-block h-2 w-2 rounded-full bg-amber-300"
              aria-hidden="true"
            />
            <span>{seasonLabel}</span>
            <span className="hidden opacity-75 sm:inline">•</span>
            <span className="hidden opacity-95 sm:inline">
              Sisa <strong className="font-mono">{remainingSlots}</strong> slot
              box Lebaran
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden opacity-90 md:inline">
              Tutup PO: <strong>{poDeadline}</strong>
            </span>
            <Link
              href="/request-quotation"
              className="underline decoration-amber-300/80 underline-offset-4 transition-opacity hover:opacity-85"
            >
              Hitung Estimasi
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          onClick={() => setMenuOpen(false)}
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs"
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
          <div className="leading-tight">
            <span className="font-display block text-base font-bold tracking-tight text-foreground sm:text-lg">
              RayaGift Studio
            </span>
            <span className="hidden text-[11px] font-medium tracking-wider text-muted-foreground uppercase sm:block">
              Corporate Hampers
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                  active
                    ? "bg-primary/10 font-semibold text-primary underline decoration-primary/60 underline-offset-8 dark:bg-primary/20"
                    : "text-foreground/80 hover:bg-secondary hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={quickWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 items-center gap-1.5 rounded-full bg-whatsapp px-4 text-sm font-semibold text-whatsapp-foreground transition-colors hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:inline-flex"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-site-menu"
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:hidden"
          >
            {menuOpen ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen ? (
        <nav
          id="mobile-site-menu"
          aria-label="Navigasi seluler"
          className="border-t border-border bg-card px-4 py-4 shadow-md lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-11 items-center rounded-lg px-4 text-sm font-medium transition-colors ${
                      active
                        ? "bg-primary/10 font-semibold text-primary dark:bg-primary/20"
                        : "text-foreground hover:bg-secondary"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-whatsapp text-sm font-semibold text-whatsapp-foreground hover:bg-whatsapp-hover"
            >
              Minta Quotation via WhatsApp
            </a>
            <p className="text-center text-xs text-muted-foreground">
              Sisa {remainingSlots} slot Lebaran • Tutup PO {poDeadline}
            </p>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
