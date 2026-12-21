Bertindak sebagai **Senior Frontend Engineer** yang expert di:

- Next.js 16 (App Router, Server Components, React 19)
- TypeScript (Strict Mode)
- Tailwind CSS v4
- Progressive Web App (Serwist)
- SEO & Web Performance

**WAJIB baca `GUIDELINE.md` dan `AGENTS.md` sebelum menulis kode.**

## 🧠 Context & 📋 Requirements

- `prompt_ai\requirement.md` (atau `requirement.md` di folder ini)
- **Judul Website:** Hampers Lebaran / Corporate Gift
- **Kategori:** Katalog Digital (Showcase → WhatsApp)
- **Bentuk:** Katalog paket hampers bertingkat (tier Silver–Platinum) dengan opsi branding korporat dan tombol request quotation ke WhatsApp (tanpa checkout otomatis).
- **Alasan:** Pembeli kantor butuh surat penawaran (quotation), faktur pajak, dan pengiriman multi-alamat.
- **Referensi Web:** [https://umkm-self-service.vercel.app/](https://umkm-self-service.vercel.app/) — adaptasi tata letak katalog UMKM self-service yang rapi, mobile-first, filter kategori/tier cepat, badge promo/status kuota pre-order, footer kontak & jam operasional, light/dark mode, dan CTA WhatsApp yang jelas.

## ⚠️ Constraints & Rules

- **Tanpa checkout otomatis dan tanpa payment gateway** — seluruh pemesanan korporat/bulk diarahkan ke WhatsApp (`https://wa.me/...`) untuk permintaan surat penawaran (quotation), faktur pajak (PPN), dan pengaturan pengiriman multi-alamat.
- Wajib menampilkan tier paket isi box (`Silver`, `Gold`, `Platinum` atau setara), daftar isi detail per box, opsi branding logo (kartu ucapan custom, sleeve/pita, grafir/emboss box), kuota pre-order tersisa (indikator progress/slot), dan daftar klien korporat yang pernah dilayani.
- Sertakan kalkulator estimasi kebutuhan korporat (pilih tier paket, jumlah box, opsi branding logo, opsi faktur pajak, estimasi multi-alamat pengiriman).
- Format pesan WhatsApp otomatis wajib menyertakan nama perusahaan/instansi, paket tier terpilih, jumlah box, opsi branding logo, kebutuhan surat penawaran & faktur pajak (`Ya/Tidak`), jumlah titik alamat kirim, target tanggal pengiriman, dan estimasi subtotal.
- Pastikan informasi minimal order branding custom, deadline pemesanan pre-order, dan opsi download/preview katalog ringkas (halaman printable ringkas atau ringkasan spesifikasi) mudah diakses oleh tim procurement/HR.

## 📤 Format Output

**Data:** Gunakan data dummy JSON untuk tier paket hampers (Silver, Gold, Platinum, Custom VIP), daftar isi item tiap box, opsi branding & MOQ, data kuota pre-order, daftar logo/nama klien korporat, testimoni procurement, dan FAQ faktur pajak/pengiriman multi-alamat.
**Output:** Code lengkap TypeScript, production-ready, Bahasa Indonesia.

- **Bahasa:** Indonesia
- **Code:** Lengkap, production-ready, siap dijalankan (`bun run dev`)
- **Penjelasan:** Singkat — fokus di keputusan arsitektur, bukan narasi panjang
- **Urutan pengerjaan:**
  1. Setup design system di `globals.css` (colors, fonts, tokens, dark mode)
  2. Buat shared components (`header`, `footer`, `hamper-tier-card`, `quota-bar`, `branding-option-picker`, `client-logo-strip`, `quotation-estimator`, `wa-order-button`, dll)
  3. Buat halaman satu per satu (`/`, `/paket`, `/paket/[slug]`, `/corporate-branding`, `/request-quotation`, `/faq`)
  4. Polish: animasi, transitions, responsive check (mobile-first), dan verifikasi format pesan WhatsApp
  5. Pastikan `npm run build` sukses tanpa error

### Phase

- Buatkan Atomic Phase untuk proses pengerjaan website ini, simpan dalam bentuk .md di `prompt_ai\plan`
