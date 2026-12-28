# AGENTS.md

Panduan kerja untuk agent di repositori ini. Baca file ini dulu sebelum menyentuh kode atau konten.

## Proyek

Company profile PT Teratai Sejahtera Line (TSL), Samarinda. Berdiri pada 2023. Bidang usaha: pelayaran tugboat dan ponton. TSL berafiliasi dengan PT Bunga Teratai, PT Syukur Bersaudara, dan PT Tata Armada. PT Syukur Bersaudara adalah galangan kapal afiliasi.

Armada TSL: tugboat dan ponton. Data per kapal ada di `docs/FLEET.md` untuk internal.

Situs ini alat kualifikasi vendor dan sumber lead WhatsApp untuk charterer. Company profile bercerita, bukan katalog armada.

## Urutan baca

1. `docs/PRD.md` - tujuan, audiens, section, konten.
2. `docs/DESIGN.md` - arah visual, token, tipografi, gerak, performa.
3. `docs/FLEET.md` - data armada resmi, estimasi, aturan publikasi.
4. `docs/PLAN.md` - fase build dan kriteria selesai.

## Stack

- Vite + `@vitejs/plugin-react`
- React 19 + TypeScript strict (`tsc --noEmit && vite build`)
- Tailwind CSS v4 lewat `@tailwindcss/vite`, token di `@theme` dalam `src/index.css`
- `lucide-react`, dipakai hemat
- `@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/jetbrains-mono`
- `sharp` dan `playwright-core` hanya untuk script build/QA
- Backend: Node + Express + TypeScript, `node:sqlite` bawaan Node untuk SQLite, `mysql2` untuk MySQL, `tsx` untuk dev server
- Node >= 22.13, disarankan 22 LTS atau 24

Perintah: `npm run dev`, `npm run dev:web`, `npm run dev:server`, `npm run build`, `npm run start`, `npm run og`, `npm run qa`.

## Aturan backend, data, dan form

- Backend berjalan di Express (`server/`) dan menyajikan API `/api` serta `dist/` di production.
- Database development lokal memakai SQLite `data/tsl.sqlite` lewat `node:sqlite` bawaan Node. Production/VPS wajib MySQL dengan `NODE_ENV=production`, `DB_CLIENT=mysql`, dan env `MYSQL_*`; server menolak SQLite di production. Driver MySQL memakai `allowPublicKeyRetrieval` untuk host loopback; host remote wajib TLS atau opsi eksplisit. Jangan hardcode query khusus satu dialek di komponen frontend.
- Halaman publik tetap tanpa form lamaran. Pengunjung hanya membaca lowongan, lalu melamar lewat tautan WhatsApp atau email berisi pesan terisi. Tidak ada upload CV dan tidak ada data pelamar yang disimpan.
- Satu-satunya kontrol pilihan di halaman publik tetap `<select id="kebutuhan">` di Kontak. Lowongan diambil dari `GET /api/jobs`.
- Form, input, dan textarea hanya boleh ada di halaman admin `/admin` untuk mengelola lowongan. Halaman admin wajib dilindungi login env `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SESSION_SECRET`.
- Jangan menampilkan data privat atau kredensial di kode. `.env` dan file SQLite tidak boleh di-commit.
- Seeder `npm run seed` (`server/seed.ts`) boleh dipakai untuk development/testing dan mengisi lima lowongan contoh realistis. Jangan jalankan seeder di database production tanpa persetujuan. Lowongan production hanya diisi admin melalui `/admin`.
- API admin wajib memakai cookie HttpOnly, validasi input, query parameterized, dan rate limit login.
- State React UI: menu mobile, pilihan kebutuhan di Kontak, modal Karir (daftar/detail), dan form admin.
- Satu-satunya aksi keluar publik adalah tautan WhatsApp, tautan email lamaran, tautan grup, atau Google Maps.
- Nomor WhatsApp resmi di `company.whatsapp` (`6281258070694`). Jika nomor dikosongkan, tombol wajib tampil sebagai placeholder berlabel, bukan link mati.
- Jangan menambah dependency tanpa alasan tertulis.

## Struktur

```text
index.html, .env.example
package.json, vite.config.ts, tsconfig.json, tsconfig.server.json
public/
  logo-tsl.png, logo-tsl-mark.png, favicon.png, apple-touch-icon.png, icon-512.png, og-image-tsl.jpg, images/
scripts/
  build-og.mjs, deploy-vps.sh, dev.mjs, qa.mjs
server/
  index.ts, db.ts, auth.ts, jobs.ts
src/
  main.tsx, App.tsx, index.css
  data/content.ts
  lib/whatsapp.ts, lib/jobs.ts
  admin/AdminApp.tsx
  components/{Navbar,Footer,WaButton,Wave,TowlineOverlay}.tsx
  sections/{Hero,About,Kapabilitas,Layanan,SegeraHadir,Grup,Karir,Kontak}.tsx
docs/{DESIGN.md,PRD.md,FLEET.md,PLAN.md}
```

Satu halaman, navigasi anchor: `#top`, `#tentang`, `#kapabilitas`, `#layanan`, `#grup`, `#karir`, `#kontak`. Ada segmen tambahan `#segera-hadir` di antara Layanan dan Grup, di luar navbar. Halaman admin di `/admin`.

## Aturan konten (wajib)

- Tampilkan hanya kapal yang dimiliki atau dioperasikan TSL. Jangan tampilkan kapal Syukur Bersaudara, kapal Bunga Teratai, atau KMP Prince Soya.
- Jangan pakai data MagicPort/AIS untuk kapal TSL.
- Sumber data armada: `docs/FLEET.md`, disalin dari Ditkapel Kemenhub.
- Situs publik TIDAK menampilkan nama kapal, daftar spesifikasi per kapal, atau tabel armada per unit. Hanya jenis armada dan kapasitas: tugboat dan ponton, tenaga 2 x 829 HP, panjang ponton 300 ft, kapasitas `±7.500 MT*`. Jangan menyebut jumlah armada atau frasa "1 set". Istilah publik boleh memakai tongkang untuk SEO, sementara data resmi perusahaan memakai ponton.
- Nilai estimasi wajib ditandai `±` dan `*`, plus catatan kaki: "Estimasi, menunggu ship particular resmi."
- Jangan tampilkan `harga_kapal`, field registry internal, atau data privat lain.
- Jangan klaim kelas BKI, ISM, sertifikasi, jumlah trip, daftar klien, atau pengalaman operasional tanpa bukti tertulis. Company profile TSL tertulis mendukung klaim "Dokumen kapal diterbitkan oleh Biro Klasifikasi Indonesia (BKI)", "berdiri pada 2023", "pemilik berpengalaman di bidang pelayaran", serta dokumen Sertifikat Standar OSS, K3L, dan SPPL. Jangan memperluasnya menjadi kelas BKI atau ISM.
- Status ketersediaan default `ask` ("Tanya ketersediaan"). Jangan mengklaim tersedia atau dalam kontrak tanpa konfirmasi.
- Domain, email, dan jam kerja masih kosong. Jangan mengarang email. Logo resmi PT TSL sudah tersedia dari klien: `public/logo-tsl.png`, `public/logo-tsl-mark.png`, dan favicon turunannya. Jangan mengarang logo lain atau mengubah proporsinya.
- Data privat tidak ditampilkan: NPWP, nomor akta, NIB, SIUPAL, scan sertifikat, nomor dokumen internal, nama kontak person, dan data pribadi lain.
- Foto yang dipakai:
  - `public/images/hero-syukur-72.webp` dari Company Profile PT Teratai Sejahtera Line, dipakai di lingkaran natural hero dan OG image. Caption "Tugboat Syukur 72 menarik ponton di Sungai Mahakam." dan kredit "Foto: Company Profile PT Teratai Sejahtera Line".
  - `closing-1.webp`, `closing-3.webp`, `overview.webp`, `service-repair.webp`, `service-docking.webp` dari `syukurbersaudara.id`. Wajib memakai caption "Ilustrasi suasana" dan kredit "Foto: PT Syukur Bersaudara" di About, Kapabilitas, dan OG image untuk foto terkait. Lihat `CREDITS.md`.
  - Jangan mengklaim foto Syukur Bersaudara sebagai unit TSL, TB Syukur 72, atau BG Syukur 79.
- Copy storytelling tinggal di `src/data/content.ts`. Jaga alur: Tentang (siapa TSL), Kapabilitas (apa yang dioperasikan), Layanan (cara bekerja), Grup (dukungan), Kontak (ajakan).
- Fokus copywriting ke SEO natural: pakai istilah charter tugboat dan tongkang, pelayaran Samarinda, Kalimantan Timur, Sungai Mahakam, angkutan batu bara, Time Charter, dan Freight Charter di heading, paragraf, meta, dan JSON-LD. Hindari keyword stuffing dan pola "dengan A, maka B".
- Tidak ada eyebrow, label section kecil di atas judul, atau angka section.
- Bahasa Indonesia. Versi Inggris belum masuk lingkup.
- Jangan pakai em dash di teks yang ditulis. Pakai koma, titik, titik dua, atau tanda kurung.

## Aturan desain

Token di `src/index.css`:

```css
@theme {
  --font-sans: "Plus Jakarta Sans Variable", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono Variable", ui-monospace, monospace;

  --color-paper: #f8f8ff;
  --color-mist: #eaf1f8;
  --color-blush: #e8f5fc;
  --color-blush-deep: #d2eaf7;
  --color-ink: #122033;
  --color-ink-soft: #2f3f54;
  --color-brand: #00a3e0;
  --color-brand-strong: #1f4e9c;
  --color-brand-dark: #163a78;
  --color-brand-soft: #5cc4ec;
  --color-brand-soft-2: #aadcf4;
  --color-brand-tint: #e8f5fc;
  --color-deep: #1c4f93;
  --color-deep-2: #0a2145;
  --color-steel: #4c6179;
  --color-steel-light: #6d8299;
  --color-line: #dbe6f1;
}
```

- Palet: Ghost white `#f8f8ff`, mist `#eaf1f8`, blush cyan `#e8f5fc`, biru logo `#1f4e9c`, cyan logo `#00a3e0`, deep blue `#1c4f93` sampai `#0a2145` untuk Layanan, dan teks navy `#122033`. Footer memakai gradient `#1b4d8f` ke `#0f2e5c`. Jangan kembalikan merah/wine lama.
- Logo resmi klien: emblem `logo-tsl-mark.png` di Navbar dan OG, lockup `logo-tsl.png` di plate paper Footer, favicon/apple-touch/icon-512 dari emblem di kanvas Ghost white.
- Tipografi: Plus Jakarta Sans semibold untuk heading (tracking -0.045em, sentence case), regular untuk body, JetBrains Mono untuk data. Jangan tambah font display terpisah.
- Hero editorial: kolase tiga lingkaran foto (satu warna asli, dua duotone cyan dan biru lewat `.duo`), ghost `117°`, garis vertikal tipis, caption data, badge bundar. Tanpa huruf pojok.
- Transisi section memakai `<Wave tone="..." />`: ombak SVG tiga lapis, bentuk beda tiap transisi. Jangan kembali ke garis lurus atau kartu.
- Jangan memakai kartu kotak. Tombol, chip, link memakai pill atau garis bawah. Foto memakai lingkaran atau arch.
- Gerak hanya scroll-linked di dalam `@supports (animation-timeline: view())` atau `scroll()`. Wajib diam tanpa dukungan dan mati di `prefers-reduced-motion`. Jangan animasi loop berbasis waktu.
- Semua section bergambar wajib punya `overflow-hidden` agar gerak tidak menimbulkan scroll horizontal.
- Di latar terang, teks normal memakai `brand-strong` atau ink, bukan `brand`. Di latar biru gelap, teks putih penuh atau minimal 85%.
- Hormati `prefers-reduced-motion: reduce`.

## Anggaran performa

- LCP <= 2,5 detik pada 4G.
- INP < 200 ms.
- CLS < 0,1.
- JS <= 100 KB gzip, CSS <= 30 KB gzip.
- Foto hero <= 200 KB WebP, `fetchpriority="high"`, `width` dan `height` tercantum.
- Tanpa script pihak ketiga.

## Aksesibilitas

- Target WCAG 2.2 AA.
- Tap target minimal 44px. Tidak ada overflow horizontal di 320px.
- Semua kontrol bisa diakses keyboard, focus state terlihat.
- Satu `h1` per halaman, heading tidak melompat, `lang="id"` di `<html>`.
- Setiap gambar punya `alt`; gambar dekoratif `alt=""` dan `aria-hidden="true"` pada pembungkusnya.
- Semua tombol dan link punya tujuan nyata. Anchor harus menunjuk section yang ada.

## QA sebelum selesai

- `npm run build` lolos tanpa error dan menghasilkan `dist/index.html` serta `server-dist/index.js`.
- `npm run qa` lolos; cek 360, 390, 768, 1024, 1440. Jalankan API server (`npm run dev:server` atau `npm run dev`) sebelum QA.
- QA mengecek 8 section publik (`top`, `tentang`, `kapabilitas`, `layanan`, `segera-hadir`, `grup`, `karir`, `kontak`), 0 form/input di halaman publik, 1 select, 7 tautan WA, gambar dengan alt, tanpa overflow, target sentuh minimal 44px, pill navbar mengecil setelah scroll, modal Karir dapat dibuka dan di-scroll, form admin muncul sebagai popup, serta API lowongan dan alur admin bila env admin tersedia.
- Jalankan Lighthouse mobile bila tersedia dan laporkan angka apa adanya. Jangan klaim skor tanpa mengukur.
- Jalankan Delivery Gate antislop dan laporkan PASS/FAIL per item.
- Perbarui checklist di `docs/PLAN.md`.

## File terjaga

- Jangan ubah angka di `docs/FLEET.md` tanpa sumber baru yang dicatat.
- Jangan commit `.env`, kredensial, atau data internal.
- Dokumen di `docs/` harus ikut diperbarui bila keputusan produk atau desain berubah.
