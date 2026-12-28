# Compro TSL

Landing page satu halaman untuk company profile PT Teratai Sejahtera Line (TSL), perusahaan pelayaran tugboat dan ponton di Samarinda. Berdiri 2023, berafiliasi dengan PT Bunga Teratai, PT Syukur Bersaudara, dan PT Tata Armada.

Stack: Vite + React + TypeScript + Tailwind CSS v4. Statis, tanpa backend, tanpa form, tanpa input pengunjung. Konversi hanya lewat tautan WhatsApp dengan template terisi.

Arah visual: Arus. Palet mengikuti logo resmi PT TSL: Ghost white `#f8f8ff`, biru `#1f4e9c`, cyan `#00a3e0`, deep blue `#1c4f93` sampai `#0a2145` untuk section Layanan, heading Plus Jakarta Sans semibold, logo resmi di navbar dan footer, navbar pill mengambang yang mengecil saat scroll, ombak SVG tiga lapis yang bergerak mengikuti scroll, garis tarik cyan di tepi kanan, hero editorial dengan tiga lingkaran foto dan ghost `117°`. Detail di `docs/DESIGN.md`.

## Menjalankan

Butuh Node.js 20.19+ (disarankan Node 22 LTS).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + build produksi ke dist/
npm run preview   # cek hasil build
```

Script lain:

| Script | Fungsi |
| --- | --- |
| `npm run og` | Render ulang `public/og-image.jpg` dengan playwright-core. Butuh dev server di port 5173. |
| `npm run qa` | Cek otomatis dengan Playwright: section, anchor, gambar, header scroll, select WhatsApp, overflow, target sentuh. Butuh dev server. |

`npm run qa` memakai Google Chrome lokal di `C:/Program Files/Google/Chrome/Application/chrome.exe`. Ubah lewat `CHROME_PATH` atau `BASE_URL`.

## Struktur

```text
index.html                meta, OG, JSON-LD
public/
  logo-tsl.png, logo-tsl-mark.png
  images/                 hero-syukur-72.webp (Company Profile TSL), closing-1.webp, closing-3.webp, overview.webp, service-repair.webp, service-docking.webp (dari syukurbersaudara.id, lihat CREDITS.md)
  favicon.png, apple-touch-icon.png, icon-512.png, og-image.jpg
scripts/
  build-og.mjs            generator OG image 1200x630
  qa.mjs                  pemeriksaan kualitas berbasis Playwright
src/
  data/content.ts         semua teks storytelling, ringkasan armada, kontak, template WhatsApp
  lib/whatsapp.ts         perakit tautan wa.me
  components/             Navbar, Footer, WaButton, Wave, TowlineOverlay
  sections/               Hero, About, Kapabilitas, Layanan, Grup, Kontak
  index.css               token Tailwind v4, font, kelas display, duo, wave, gerak scroll
docs/
```

## Section dan anchor

| Anchor | Section |
| --- | --- |
| `#top` | Hero: Tugboat dan Tongkang Samarinda |
| `#tentang` | Tentang: siapa TSL dan cara TSL memandang pekerjaannya |
| `#kapabilitas` | Kapabilitas: jenis armada tugboat dan tongkang beserta kapasitas |
| `#layanan` | Layanan: Time Charter dan Freight Charter |
| `#segera-hadir` | Segera Hadir: rencana pengembangan usaha, segmen terpisah di luar navbar |
| `#grup` | Grup: afiliasi PT Bunga Teratai, PT Syukur Bersaudara, dan PT Tata Armada |
| `#kontak` | Kontak: pemilih kebutuhan dan WhatsApp |

## Mengubah konten

Semua konten ada di `src/data/content.ts`: identitas, kontak, template WhatsApp, ringkasan armada, layanan, grup. Bagian Kontak memakai satu `select` (`#kebutuhan`) berisi lima pilihan kebutuhan; pilihan itu hanya mengganti deskripsi, label CTA, dan isi pesan WhatsApp di browser. Tidak ada data yang dikirim ke server.

Situs publik tidak menampilkan nama kapal atau spesifikasi per kapal. Data per kapal resmi tetap di `docs/FLEET.md` untuk internal.

## Yang masih kosong sebelum live

- Domain, email, jam kerja
- Foto asli TB Syukur 72 dan BG Syukur 79 (sementara memakai dokumentasi PT Syukur Bersaudara dari `syukurbersaudara.id` dengan caption "Ilustrasi suasana" dan kredit di `CREDITS.md`)
- Konfirmasi layanan Time Charter dan Freight Charter, rute, sertifikasi
- Bollard pull dan DWT resmi, kelas, draft
- Perbarui bila klien mengirim foto TSL resolusi lebih tinggi

Sudah terisi: WhatsApp `6281258070694`, alamat lengkap, data resmi Kemenhub, estimasi bertanda `±`, profil 2023 dan afiliasi dari Company Profile TSL, dokumen kapal BKI, serta logo resmi PT TSL.

## Dokumen

| File | Isi |
| --- | --- |
| `AGENTS.md` | Aturan kerja agent |
| `docs/PRD.md` | Tujuan, audiens, section, konten |
| `docs/DESIGN.md` | Arah visual Arus, token, tipografi, gerak, performa |
| `docs/FLEET.md` | Data armada resmi dan estimasi (internal) |
| `docs/PLAN.md` | Fase build dan catatan QA |
| `CREDITS.md` | Kredit foto, font, ikon, sumber data |
