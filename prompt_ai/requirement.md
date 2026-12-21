## 🧠 Context

- **Nama Website:** Diserahkan ke AI (contoh: *RayaGift Studio*, *BingkaiRaya Hampers*, *Svarna Corporate Gift*)
- **Judul / Topik:** Hampers Lebaran / Corporate Gift
- **Jenis Website:** Katalog Digital (Showcase → WhatsApp)
- **Objective:** Membangun website katalog digital untuk **Hampers Lebaran / Corporate Gift** yang menyajikan paket isi box bertingkat (`Silver–Platinum`), opsi branding logo kartu/box, indikator kuota pre-order, daftar klien korporat, dan alur permintaan surat penawaran (quotation) melalui WhatsApp.
- **Alasan Bisnis:** Pembeli kantor/korporat membutuhkan surat penawaran resmi (quotation), faktur pajak, dan koordinasi pengiriman ke banyak alamat sekaligus (multi-alamat).
- **Project Base:** Repository ini (`Init-nextjs-app`) — sudah ter-setup dengan Next.js 16, Tailwind CSS v4, TypeScript strict, Serwist PWA
- **Target Audience:** Tim HR, General Affair (GA), procurement perusahaan, bank/startup, agensi, dan pembeli personal premium.
- **Tujuan Bisnis:** Mempermudah tim procurement memilih tier paket, mengecek sisa kuota pre-order, dan langsung mengajukan request quotation beserta info faktur pajak & multi-alamat lewat WhatsApp.

## 📋 Requirements

### Halaman yang dibutuhkan

1. **Homepage** (`/`) — Hero edisi musiman/corporate gift dengan badge sisa kuota pre-order, ringkasan tier paket (`Silver`, `Gold`, `Platinum`), keunggulan layanan B2B (Quotation Resmi, Faktur Pajak, Pengiriman Multi-Alamat, Custom Logo), daftar klien korporat, testimoni, dan CTA request quotation via WhatsApp.
2. **Katalog Paket Hampers** (`/paket`) — Grid paket berdasarkan tier (`Silver`, `Gold`, `Platinum`, `VIP Custom`), kategori momen (Lebaran, Natal/Tahun Baru, Onboarding/Event Kantor), rentang harga, dan pencarian cepat.
3. **Detail Paket** (`/paket/[slug]`) — Galeri foto isi box & kemasan, rincian item lengkap, status kuota pre-order tersisa, opsi branding logo (kartu ucapan, sleeve box, pita, emboss), estimasi diskon volume, dan tombol "Minta Quotation via WhatsApp".
4. **Opsi Branding Korporat** (`/corporate-branding`) — Showcase contoh penerapan logo perusahaan di box/kartu/mug/tumbler, ketentuan minimal order branding, serta panduan pengiriman file logo.
5. **Form Request Quotation & Estimasi** (`/request-quotation`) — Kalkulator jumlah box & tier, pilihan branding logo, checkbox kebutuhan surat penawaran & faktur pajak, input perkiraan jumlah titik alamat kirim, target tanggal kirim, lalu generate pesan WhatsApp terstruktur.
6. **FAQ & Klien Korporat** (`/faq`) — Daftar klien korporat & rekam jejak pengiriman, ketentuan PO/termin pembayaran kantor, faktur pajak, mekanisme multi-alamat via excel/template, dan jadwal pengiriman.

### Fitur Utama

- [ ] Katalog paket isi box dengan tier harga jelas (`Silver`, `Gold`, `Platinum`)
- [ ] Pemilih opsi branding logo kartu ucapan, pita/sleeve, dan box custom beserta info MOQ
- [ ] Indikator kuota pre-order real-time (dummy JSON dengan progress bar & tanggal tutup PO)
- [ ] Seksi kredibilitas daftar klien korporat dan studi kasus pengiriman skala besar
- [ ] Kalkulator estimasi korporat (volume box, opsi branding, kebutuhan faktur pajak, estimasi multi-alamat)
- [ ] Generator pesan WhatsApp otomatis untuk pengajuan surat penawaran (quotation) resmi — tanpa checkout otomatis

### Desain & UI

- **Style:** Festive Premium & Corporate Refined — Serahkan ke AI sesuaikan dengan Thema Website
- **Color Palette:** Elegan, bersih, aksen hangat/gold lembut dengan kontras kuat & tombol WhatsApp yang jelas — Serahkan ke AI sesuaikan dengan Thema Website
- **Typography:** Gunakan Geist (sudah setup) atau font lain dari Google Fonts
- **Layout:** Mobile-first, responsive
- **Dark Mode:** Wajib support

### Referensi Web

- [https://umkm-self-service.vercel.app/](https://umkm-self-service.vercel.app/) — Referensi pola UMKM self-service berbasis Next.js PWA (Bahasa Indonesia, status operasional/kuota menonjol di hero, filter kategori cepat, kartu paket dengan info harga & CTA pesan, footer alamat & jam kerja rapi, dukungan light/dark mode, dan alur kontak langsung via WhatsApp).
