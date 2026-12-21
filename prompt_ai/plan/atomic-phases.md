# Atomic Phases — RayaGift Studio (Hampers Lebaran & Corporate Gift)

Rencana eksekusi bertahap berbasis Next.js 16 (App Router, React 19, TypeScript Strict, Tailwind CSS v4, Serwist PWA) untuk katalog digital corporate gift **RayaGift Studio** dengan alur showcase → request quotation via WhatsApp (tanpa checkout otomatis & tanpa payment gateway).

## Phase 1 — Discovery & Design System Foundation
- **Goal:** Menyiapkan token warna festive-premium corporate refined (emerald-800 `#065f46`, warm gold/amber `#b45309`, ivory `#faf8f3`, deep emerald-charcoal dark mode, WhatsApp `#15803d`), tipografi editorial (`Playfair Display` + `Geist` + `Geist Mono`), SEO, PWA manifest, dan kamus i18n (`id.json` & `en.json`).
- **Deliverables:**
  - `src/app/globals.css` (CSS variables light/dark, `@theme inline`, utility accordion progressive enhancement)
  - `src/app/layout.tsx` (font pairing, metadata, Organization JSON-LD, viewport themeColor)
  - `src/app/manifest.ts` & `src/app/sitemap.ts`
  - `src/lib/seo.ts` (default site name RayaGift Studio)
  - `src/dictionaries/id.json` & `src/dictionaries/en.json` (key identik lintas bahasa)

## Phase 2 — Data Architecture, Business Logic & Visual Assets
- **Goal:** Membangun sumber data dummy JSON terstruktur, kalkulator estimasi quotation korporat, generator URL WhatsApp terstruktur, serta aset visual SVG elegan di `public/images/`.
- **Deliverables:**
  - `src/data/hampers.json` (8 paket di 4 tier & 3 kategori momen, kuota pre-order, diskon volume, 5 opsi branding + MOQ, 10 klien korporat, 3 studi kasus pengiriman, 4 testimoni procurement, FAQ lengkap)
  - `src/lib/hampers-types.ts` (interface & type strict tanpa `any`)
  - `src/lib/hampers-data.ts` (loader & helper filter data)
  - `src/lib/hampers-utils.ts` (format rupiah, diskon volume, kalkulator quotation + PPN 11% + multi-alamat, validator MOQ, generator pesan & URL WhatsApp)
  - `public/images/*.svg` (ilustrasi kemasan box, pita, kartu ucapan, cookies, tumbler, dan mockup branding)

## Phase 3 — Shared Reusable Components
- **Goal:** Membangun komponen modular mobile-first, mendukung light/dark mode, aksesibilitas keyboard/ARIA, dan microinteraction halus.
- **Deliverables:**
  - `src/app/_components/site-header.tsx` (navigasi ringkas + active `aria-current="page"` + popover/drawer mobile + `ThemeToggle`)
  - `src/app/_components/site-footer.tsx` (alamat studio, jam operasional, SLA quotation, navigasi cepat, tombol WhatsApp)
  - `src/app/_components/theme-toggle.tsx` (light/dark toggle ringkas tanpa hydration mismatch)
  - `src/app/_components/wa-order-button.tsx` (CTA WhatsApp `#15803d` konsisten)
  - `src/app/_components/quota-bar.tsx` (indikator kuota pre-order real-time dengan progress bar & tanggal tutup PO)
  - `src/app/_components/hamper-tier-card.tsx` (kartu paket dengan visual box, tier badge, rincian ringkas isi, diskon volume, kuota, CTA)
  - `src/app/_components/branding-option-picker.tsx` (pemilih interaktif opsi branding logo + status MOQ)
  - `src/app/_components/client-logo-strip.tsx` (strip kredibilitas klien korporat & statistik pengiriman)
  - `src/app/_components/quotation-estimator.tsx` (kalkulator estimasi korporat lengkap + live preview pesan WhatsApp + salin teks)

## Phase 4 — Pages & Interactive Flows
- **Goal:** Mengimplementasikan 6 halaman utama sesuai kebutuhan tim HR, GA, dan procurement perusahaan.
- **Deliverables:**
  - `/` (`src/app/page.tsx`): Hero kuota pre-order aktif, filter tier cepat, katalog unggulan, keunggulan B2B (Quotation, Faktur Pajak, Multi-Alamat, Custom Logo), klien korporat, testimoni, CTA WhatsApp
  - `/paket` (`src/app/paket/page.tsx` + `catalog-client.tsx`): Filter tier, momen, rentang harga, pencarian cepat, dan ringkasan cetak/preview katalog
  - `/paket/[slug]` (`src/app/paket/[slug]/page.tsx` + `package-detail-client.tsx`): Galeri box, daftar isi lengkap, kuota pre-order, tabel diskon volume, pemilih opsi branding, tombol "Minta Quotation via WhatsApp"
  - `/corporate-branding` (`src/app/corporate-branding/page.tsx`): Showcase penerapan logo (kartu ucapan, sleeve/pita, emboss box, grafir tumbler/mug, hardbox custom), tabel MOQ, panduan file logo
  - `/request-quotation` (`src/app/request-quotation/page.tsx`): Kalkulator kebutuhan korporat, checkbox surat penawaran & faktur pajak, jumlah titik alamat, target tanggal kirim, generator WhatsApp terstruktur
  - `/faq` (`src/app/faq/page.tsx`): Klien korporat & studi kasus pengiriman skala besar, ketentuan PO/termin, mekanisme multi-alamat Excel/template, jadwal produksi, FAQ `<details>` aksesibel

## Phase 5 — Unit Tests & Quality Verification
- **Goal:** Memastikan logika kalkulasi quotation, diskon volume, MOQ, dan generator URL WhatsApp teruji dengan baik serta seluruh pipeline build bersih.
- **Deliverables:**
  - `src/lib/__tests__/hampers.test.ts` (unit test menyeluruh)
  - Sinkronisasi `e2e/app.test.ts` untuk nama brand manifest terbaru
  - Verifikasi penuh: `bun run typecheck`, `bun run lint`, `bun test`, dan `bun run build`

## Phase 6 — Release & Repository Hygiene
- **Goal:** Memastikan tidak ada file `.env*` tambahan, tidak ada suppression comment (`@ts-ignore` / `eslint-disable` / `any`), commit bersih, dan push ke `origin master`.
- **Deliverables:**
  - Atomic commit: `feat: build RayaGift Studio corporate hampers catalog`
  - `git push origin master`
