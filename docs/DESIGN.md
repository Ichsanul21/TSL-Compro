# DESIGN.md: Arus

Versi: 8.0
Berlaku untuk: situs TSL (satu halaman, satu-satunya desain)
Prinsip: impeccable craft floor

## Design Read

Reading this as: company profile pelayaran untuk charterer dan tim procurement, dengan bahasa editorial-poster biru di atas ghost white, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Arah

Referensi visual: poster editorial dengan foto lingkaran bertumpuk, huruf raksasa samar di belakangnya, garis vertikal tipis, caption kecil, latar terang. Warna diambil dari logo resmi PT Teratai Sejahtera Line: ghost white, biru `#1f4e9c`, cyan `#00a3e0`, abu `#4c6179`.

Ide pengikat: **satu aliran biru dari atas ke bawah.** Halaman mengikuti arus sungai ke laut, bukan tumpukan kartu.

- Hero editorial: kolase tiga lingkaran foto (satu foto asli Tugboat Syukur 72, dua duotone biru dan cyan), ghost `117°`, garis vertikal tipis, caption data di sekitar lingkaran, badge bundar "Tugboat + ponton". Tanpa huruf pojok.
- Foto duotone: container berlatar cyan atau biru, gambar grayscale dengan `mix-blend-mode: multiply`.
- Transisi antar-section: ombak SVG tiga lapis dengan enam bentuk berbeda (rolling, sweep, lensa, crest, ripples) yang bergeser mengikuti scroll.
- Garis tarik cyan di tepi kanan seluruh halaman menggambar mengikuti scroll.
- Tidak ada kartu kotak. Tombol, chip, dan link memakai pill atau garis bawah. Foto memakai bidang lengkung: lingkaran, arch `rounded-t-full`.
- Latar terang memakai Ghost white, mist, dan blush cyan. Dua bidang biru gelap dipakai di Layanan dan Footer sebagai penyeimbang.

## Logo

- `public/logo-tsl.png`: lockup lengkap TSL dengan teks TERATAI SEJAHTERA LINE, latar transparan. Dipakai di Footer dan OG image.
- `public/logo-tsl-mark.png`: emblem TSL tanpa teks, latar transparan. Dipakai di Navbar dan OG image.
- `public/favicon.png` (64x64), `public/apple-touch-icon.png` (180x180), `public/icon-512.png` (512x512): emblem TSL di atas kanvas Ghost white.
- Logo berasal dari klien. Jangan mengarang logo lain, jangan mengubah proporsi, dan jangan memberi warna ulang di luar file resmi.

## Palet

```css
@theme {
  --font-sans: "Plus Jakarta Sans Variable", sans-serif;
  --font-mono: "JetBrains Mono Variable", monospace;

  --color-paper: #f8f8ff;       /* Ghost white */
  --color-mist: #eaf1f8;        /* biru abu terang */
  --color-blush: #e8f5fc;       /* cyan sangat terang */
  --color-blush-deep: #d2eaf7;
  --color-ink: #122033;
  --color-ink-soft: #2f3f54;
  --color-brand: #00a3e0;       /* cyan dari gelombang logo */
  --color-brand-strong: #1f4e9c; /* biru logo untuk teks dan tombol */
  --color-brand-dark: #163a78;
  --color-brand-soft: #5cc4ec;
  --color-brand-soft-2: #aadcf4;
  --color-brand-tint: #e8f5fc;
  --color-deep: #1c4f93;        /* awal gradient Layanan */
  --color-deep-2: #0a2145;
  --color-steel: #4c6179;
  --color-steel-light: #6d8299;
  --color-line: #dbe6f1;
}
```

Kontras: ink di paper sangat tinggi; steel di paper lolos; `brand-strong` `#1f4e9c` di paper lolos untuk teks normal; `brand` cyan `#00a3e0` di atas paper hanya untuk aksen, garis, dan display besar; putih di `brand-strong` lolos untuk teks dan tombol. Di latar biru gelap, hindari teks putih di bawah 85%. Section Layanan memakai gradient `#1c4f93` ke `#0a2145`; Footer memakai `#1b4d8f` ke `#0f2e5c`.

## Tipografi

- Plus Jakarta Sans semibold untuk heading, sentence case, tracking -0.045em, line-height 0.98. Tidak ada font display terpisah, tidak ada heading blocky.
- Plus Jakarta Sans regular/medium untuk body dan tombol.
- JetBrains Mono untuk data, koordinat, caption kecil, label.

| Peran | Ukuran | Weight | Tracking |
| --- | --- | --- | --- |
| Hero | clamp 2.9rem sampai 4.5rem | 600 | -0.045em |
| Judul section | clamp 2.4rem sampai 4.25rem | 600 | -0.045em |
| Nama layanan | clamp 2.2rem sampai 3.75rem | 600 | -0.045em |
| Body | 1rem sampai 1.125rem | 400-500 | 0 |
| Data dan caption | 0.56rem sampai 0.75rem | 500-600, mono | 0.08em sampai 0.18em |

## Section

1. Header: floating pill `rounded-full bg-paper` selebar maks 1280px, tinggi 72px, shadow lembut. Setelah scroll 32px pill mengecil ke maks 1180px dan tinggi 64px, shadow menguat, transisi 300ms ease-out. Kiri: emblem `logo-tsl-mark.png` dan nama PT Teratai Sejahtera Line. Link nav hover pill `brand-soft-2`. Mobile menu adalah panel bulat di bawah pill, bukan overlay penuh, tutup lewat Escape atau pilih link. `data-navbar` menandai pill.
2. Hero: grid 12. Kiri: headline "Tugboat dan Tongkang / Samarinda." ink + biru, subcopy, dua pill CTA. Kanan: kolase lingkaran dengan foto Tugboat Syukur 72 menarik ponton, ghost 117°, garis vertikal, badge, caption data. Tanpa huruf pojok. Mobile: teks, tiga fakta kapasitas, lalu kolase, lalu kredit.
3. Tentang: Ghost white. Lead besar, paragraf pendukung tentang perusahaan pelayaran, pemilik berpengalaman di bidang pelayaran, dan galangan kapal afiliasi, foto arch natural + lingkaran duotone cyan, caption koordinat, tiga fakta perusahaan dalam grid 3 kolom: Bidang, Berdiri 2023, Basis. Ombak ke mist.
4. Kapabilitas: mist. Judul, foto arch, diagram TUGBOAT dan TONGKANG dengan kurva cyan dan pil "Tugboat + ponton", caption, catatan dokumen kapal BKI. Tanpa angka jumlah armada. Tanpa nama atau rincian per kapal. Ombak ke biru gelap.
5. Layanan: gradient biru `#1c4f93` ke `#0a2145`, ghost `charter`, dua bab Time Charter dan Freight Charter bergantian kiri-kanan, pill CTA putih/outline. Ombak ke blush cyan.
6. Segera Hadir: segmen terpisah `#segera-hadir` dengan latar blush cyan `#e8f5fc`, judul "Segera Hadir.", dua kolom rencana pengembangan usaha dari company profile: angkutan laut barang umum dan angkutan laut penumpang. Di luar urutan layanan aktif. Ombak ke Ghost white.
7. Grup: Ghost white. Orbit elips cyan, lingkaran tengah foto duotone cyan, pil "TSL · Samarinda", tiga label afiliasi: PT Syukur Bersaudara (galangan kapal), PT Bunga Teratai (afiliasi pelayaran), PT Tata Armada Bersama (komisaris, pelayaran). Ombak ke blush.
8. Karir: mist `#eaf1f8` setelah Grup di dalam alur halaman, dengan tombol pembuka popup. Popup memakai portal ke body, daftar lowongan dapat di-scroll, klik Detail mengganti isi ke detail lowongan dengan tombol lamar WhatsApp atau email. Fokus terkunci di dalam dialog, Escape menutup, scroll halaman terkunci. Ombak ke blush cyan.
9. Kontak: blush cyan. Select garis bawah, pill CTA, info samping dengan alamat lengkap RT, kelurahan, kecamatan. Ombak dari Karir ke blush cyan. Busur biru dan badge samar di latar. Ombak ke biru Footer.
10. Footer: gradient `#1b4d8f` ke `#0f2e5c`, teks putih. Logo lockup lengkap di plate `bg-paper` kiri atas, kolom tautan, kolom afiliasi dengan catatan tiga perusahaan afiliasi.

## Gerak

Semua gerak memakai scroll timeline di dalam `@supports (animation-timeline: view())` atau `scroll()`:

- Ombak tiga lapis bergeser horizontal dengan arah dan jarak beda.
- Tiga lingkaran hero bergeser vertikal dengan kecepatan beda (drift-a, drift-b, drift-c).
- Ghost 117° bergeser horizontal.
- Badge berputar.
- Foto natural di lingkaran hero zoom halus.
- Orbit grup berputar dan membesar sedikit.
- Garis tarik menggambar mengikuti scroll.

Tanpa dukungan timeline, semua kembali ke posisi diam. `prefers-reduced-motion: reduce` mematikan semuanya.

## Foto

- `public/images/hero-syukur-72.webp` (1280x960, 90 KB): foto Tugboat Syukur 72 menarik ponton dari Company Profile PT Teratai Sejahtera Line, dipakai di lingkaran natural hero dan OG image.
- `public/images/closing-1.webp` (1200x675, 75 KB): dipakai di lingkaran duotone cyan hero dan OG image.
- `public/images/closing-3.webp` (1200x900, 101 KB): dipakai di lingkaran duotone hero, arch Kapabilitas, dan OG image.
- `public/images/overview.webp` (1600x900, 166 KB): dipakai di arch About.
- `public/images/service-repair.webp` (1280x720, 90 KB): dipakai di lingkaran duotone About.
- `public/images/service-docking.webp` (1400x788, 193 KB): dipakai di lingkaran duotone orbit Grup.
- Foto hero dari Company Profile PT Teratai Sejahtera Line memakai caption "Tugboat Syukur 72 menarik ponton di Sungai Mahakam." dan kredit "Foto: Company Profile PT Teratai Sejahtera Line". Foto lain diambil dari `syukurbersaudara.id`, dokumentasi PT Syukur Bersaudara, sebagai ilustrasi suasana dengan caption "Ilustrasi suasana" dan kredit "Foto: PT Syukur Bersaudara" di About, Kapabilitas, dan OG. Lihat `CREDITS.md`.

## Interaksi utama

- Select `#kebutuhan` di Kontak mengubah deskripsi, label CTA, dan tautan WhatsApp tanpa request jaringan.
- Section Karir mengambil lowongan published dari `GET /api/jobs`. Popup daftar dan detail tidak menyimpan data pelamar. Tombol lamar membuka WhatsApp resmi atau email lowongan dengan pesan terisi.
- Halaman admin `/admin` terpisah dari halaman publik, lazy-loaded, dan memakai gaya minimal yang mengikuti token warna situs. Halaman ini memuat form login dan daftar lowongan. Form tambah/edit lowongan muncul sebagai popup scrollable dengan focus trap, Escape, dan klik backdrop.
- Backend Express menyajikan API dan `dist/` di production. Database default SQLite; adapter MySQL tersedia lewat env.

## Performa

| Item | Anggaran | Status |
| --- | --- | --- |
| JS publik | <= 100 KB gzip | 83,5 KB |
| CSS | <= 30 KB gzip | 14,0 KB |
| Chunk admin | lazy-loaded | 5,1 KB gzip |
| Font | 2 keluarga | Plus Jakarta Sans, JetBrains Mono |
| Third-party | 0 | 0 |

## Dilarang

- Kartu kotak, grid kartu seragam, gradient biru-ungu generik.
- Form lamaran atau upload CV di halaman publik. Lamaran hanya lewat tautan WhatsApp atau email.
- Font display blocky terpisah. Cukup Plus Jakarta Sans dan JetBrains Mono.
- Eyebrow, angka section, gradient text, teks outline, watermark huruf penuh, huruf pojok di hero.
- Menampilkan nama atau spesifikasi per kapal di UI.
- Foto suasana diklaim sebagai unit TSL.
- Gerak berbasis waktu tanpa henti. Semua gerak dekoratif harus mengikuti scroll atau mati di reduced motion.
