# DESIGN.md: Arus

Versi: 7.0
Berlaku untuk: situs TSL (satu halaman, satu-satunya desain)
Prinsip: impeccable craft floor

## Design Read

Reading this as: company profile pelayaran untuk charterer dan tim procurement, dengan bahasa editorial-poster merah di atas ghost white, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Arah

Referensi visual: poster editorial dengan foto lingkaran bertumpuk, huruf raksasa samar di belakangnya, garis vertikal tipis, caption kecil, latar terang. Warna diambil dari `syukurbersaudara.id`: Ghost white, merah sinyal, slate untuk teks.

Ide pengikat: **satu aliran merah dari atas ke bawah.** Halaman mengikuti arus sungai ke laut, bukan tumpukan kartu.

- Hero editorial: kolase tiga lingkaran foto (satu warna asli, dua duotone merah), ghost `117°`, garis vertikal tipis, caption data di sekitar lingkaran, badge bundar "1 set". Tanpa huruf pojok.
- Foto duotone merah: container berlatar merah, gambar grayscale dengan `mix-blend-mode: multiply`.
- Transisi antar-section: ombak SVG tiga lapis dengan enam bentuk berbeda (rolling, sweep, lensa, crest, ripples) yang bergeser mengikuti scroll.
- Garis tarik merah muda di tepi kanan seluruh halaman menggambar mengikuti scroll.
- Tidak ada kartu kotak. Tombol, chip, dan link memakai pill atau garis bawah. Foto memakai bidang lengkung: lingkaran, arch `rounded-t-full`.
- Tidak ada section gelap. Latar hanya Ghost white, mist, blush, merah, dan wine.

## Palet

```css
@theme {
  --font-sans: "Plus Jakarta Sans Variable", sans-serif;
  --font-mono: "JetBrains Mono Variable", monospace;

  --color-paper: #f8f8ff;       /* Ghost white */
  --color-mist: #eeeef8;        /* tulang lebih tua */
  --color-blush: #fff1f1;       /* merah muda syukurbersaudara */
  --color-blush-deep: #ffe4e2;
  --color-ink: #0f172a;
  --color-ink-soft: #334155;
  --color-brand: #f40001;
  --color-brand-strong: #c50000;
  --color-brand-dark: #9c0000;
  --color-brand-soft: #ff8a80;
  --color-brand-soft-2: #ffc9c4;
  --color-brand-tint: #fff1f1;
  --color-wine: #5d0d14;        /* shade merah khusus section Layanan */
  --color-wine-deep: #38070c;
  --color-steel: #475569;
  --color-steel-light: #64748b;
  --color-line: #e3e3f0;
}
```

Kontras: ink di paper sangat tinggi; steel di paper lolos; `brand-strong` di paper lolos untuk teks normal; `brand` di atas paper hanya untuk display besar; putih di `brand-strong` 6,22:1; putih 85% di `brand-strong` masih lolos untuk teks kecil. Di latar merah dan wine, hindari teks putih di bawah 85%. Section Layanan memakai wine `#5d0d14` ke `#38070c`, bukan merah sinyal, agar beda shade dari footer dan aksen merah.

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

1. Header: floating pill `rounded-full bg-paper` selebar maks 1280px, tinggi 72px, shadow lembut. Setelah scroll 32px pill mengecil ke maks 1180px dan tinggi 64px, shadow menguat, transisi 300ms ease-out. Link nav hover pill `brand-soft-2`. Mobile menu adalah panel bulat di bawah pill, bukan overlay penuh, tutup lewat Escape atau pilih link. `data-navbar` menandai pill.
2. Hero: grid 12. Kiri: headline "Menuntun dari / Mahakam." ink + merah, subcopy, dua pill CTA, catatan. Kanan: kolase lingkaran, ghost 117°, garis vertikal, badge, caption data. Tanpa huruf pojok. Mobile: teks, fakta 2x2, lalu kolase, lalu kredit.
3. Tentang: Ghost white. Lead besar, paragraf pendukung, foto arch natural + lingkaran duotone merah, caption koordinat, empat fakta perusahaan bergaris atas. Ombak ke mist.
4. Kapabilitas: mist. Judul, foto arch, diagram TUGBOAT dan TONGKANG dengan kurva merah dan pil "1 SET", ghost `1:1`, caption. Tanpa nama atau rincian per kapal. Ombak ke merah.
5. Layanan: gradient wine `#5d0d14` ke `#38070c`, ghost `charter`, dua bab bergantian kiri-kanan, pill CTA putih/outline. Ombak ke Ghost white.
6. Grup: Ghost white. Orbit elips merah, lingkaran tengah foto duotone merah, pil "TSL · Samarinda", label grup dan galangan. Ombak ke blush.
7. Kontak: blush. Select garis bawah, pill CTA, info samping. Busur merah dan badge samar di latar. Ombak ke merah.
8. Footer: gradient `#c50000` ke `#a30000`, teks putih.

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

- `public/images/hero.webp` (1152x864, 179 KB): dipakai di lingkaran natural hero dan OG image.
- `public/images/closing-1.webp` (1200x675, 75 KB): dipakai di lingkaran duotone merah hero dan OG image.
- `public/images/closing-3.webp` (1200x900, 101 KB): dipakai di lingkaran duotone hero, arch Kapabilitas, dan OG image.
- `public/images/overview.webp` (1600x900, 166 KB): dipakai di arch About.
- `public/images/service-repair.webp` (1280x720, 90 KB): dipakai di lingkaran duotone About.
- `public/images/service-docking.webp` (1400x788, 193 KB): dipakai di lingkaran duotone orbit Grup.
- Semua foto diambil dari `syukurbersaudara.id`, dokumentasi PT Syukur Bersaudara, bukan unit TSL. Caption "Ilustrasi suasana" dan kredit "Foto: PT Syukur Bersaudara" tampil di hero, About, Kapabilitas, dan OG. Lihat `CREDITS.md`.

## Interaksi utama

Select `#kebutuhan` di Kontak mengubah deskripsi, label CTA, dan tautan WhatsApp tanpa request jaringan. Tidak ada form, tidak ada backend.

## Performa

| Item | Anggaran | Status |
| --- | --- | --- |
| JS | <= 100 KB gzip | 80,7 KB |
| CSS | <= 30 KB gzip | 13,5 KB |
| Font | 2 keluarga | Plus Jakarta Sans, JetBrains Mono |
| Third-party | 0 | 0 |

## Dilarang

- Kartu kotak, grid kartu seragam, section gelap, gradient biru-ungu.
- Font display blocky terpisah. Cukup Plus Jakarta Sans dan JetBrains Mono.
- Eyebrow, angka section, gradient text, teks outline, watermark huruf penuh, huruf pojok di hero.
- Menampilkan nama atau spesifikasi per kapal di UI.
- Foto suasana diklaim sebagai unit TSL.
- Gerak berbasis waktu tanpa henti. Semua gerak dekoratif harus mengikuti scroll atau mati di reduced motion.
