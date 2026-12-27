# AGENTS.md

Panduan kerja untuk agent di repositori ini. Baca file ini dulu sebelum menyentuh kode atau konten.

## Proyek

Company profile PT Teratai Sejahtera Line (TSL), Samarinda. Bidang usaha: pelayaran tugboat dan tongkang. TSL bagian dari Bunga Teratai Group dan bersaudara dengan galangan PT Syukur Bersaudara.

Armada TSL yang terverifikasi: satu set, 1 tugboat dan 1 tongkang. Data per kapal ada di `docs/FLEET.md` untuk internal.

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
- Node >= 20.19, disarankan 22 LTS

Perintah: `npm run dev`, `npm run build`, `npm run preview`, `npm run og`, `npm run qa`.

## Aturan tanpa backend dan tanpa input

- Tidak ada server, database, API, auth, admin, atau CMS.
- Tidak ada `<form>`, `<input>`, `<textarea>`, handler submit, atau pengiriman data pengunjung.
- Satu-satunya kontrol pilihan adalah `<select id="kebutuhan">` di section Kontak. Nilainya hanya mengubah teks dan tautan WhatsApp di browser. Tidak ada request jaringan, tidak ada data yang dikirim atau disimpan.
- Tidak ada `fetch` ke API saat runtime. `fetch` hanya boleh di script build.
- State React hanya untuk UI: menu mobile, nav aktif, pilihan kebutuhan di Kontak.
- Satu-satunya aksi keluar adalah tautan WhatsApp dengan pesan terisi, dirakit oleh `src/lib/whatsapp.ts` dari template di `src/data/content.ts`.
- Nomor WhatsApp resmi di `company.whatsapp` (`6281258070694`). Jika nomor dikosongkan, tombol wajib tampil sebagai placeholder berlabel, bukan link mati.
- Jangan menambah dependency tanpa alasan tertulis.

## Struktur

```text
index.html
package.json, vite.config.ts, tsconfig.json
public/
  favicon.png, apple-touch-icon.png, icon-512.png, og-image.jpg, images/
scripts/
  build-og.mjs, qa.mjs
src/
  main.tsx, App.tsx, index.css
  data/content.ts
  lib/whatsapp.ts
  components/{Navbar,Footer,WaButton,Wave,TowlineOverlay}.tsx
  sections/{Hero,About,Kapabilitas,Layanan,Grup,Kontak}.tsx
docs/{DESIGN.md,PRD.md,FLEET.md,PLAN.md}
```

Satu halaman, navigasi anchor: `#top`, `#tentang`, `#kapabilitas`, `#layanan`, `#grup`, `#kontak`.

## Aturan konten (wajib)

- Tampilkan hanya kapal yang dimiliki atau dioperasikan TSL. Jangan tampilkan kapal Syukur Bersaudara, kapal Bunga Teratai, atau KMP Prince Soya.
- Jangan pakai data MagicPort/AIS untuk kapal TSL.
- Sumber data armada: `docs/FLEET.md`, disalin dari Ditkapel Kemenhub.
- Situs publik TIDAK menampilkan nama kapal, daftar spesifikasi per kapal, atau tabel armada per unit. Hanya ringkasan set: 1 tugboat dan 1 tongkang, tenaga 2 x 829 HP, panjang tongkang 300 ft, kapasitas `±7.500 MT*`.
- Nilai estimasi wajib ditandai `±` dan `*`, plus catatan kaki: "Estimasi, menunggu ship particular resmi."
- Jangan tampilkan `harga_kapal`, NPWP, nomor akta, atau field registry internal lain.
- Jangan klaim kelas BKI, ISM, sertifikasi, jumlah trip, daftar klien, atau pengalaman operasional tanpa bukti tertulis.
- Status ketersediaan default `ask` ("Tanya ketersediaan"). Jangan mengklaim tersedia atau dalam kontrak tanpa konfirmasi.
- Domain, email, jam kerja, dan logo resmi masih kosong. Jangan mengarang email atau logo.
- Foto yang dipakai diambil dari `syukurbersaudara.id` (`public/images/hero.webp`, `closing-1.webp`, `closing-3.webp`, `overview.webp`, `service-repair.webp`, `service-docking.webp`, lihat `CREDITS.md`). Wajib memakai caption "Ilustrasi suasana" dan kredit "Foto: PT Syukur Bersaudara" di hero, About, Kapabilitas, dan OG image. Jangan mengklaim foto sebagai unit TSL, TB Syukur 72, atau BG Syukur 79. Ganti dengan foto asli dan perbarui caption serta kredit bila klien mengirim foto.
- Copy storytelling tinggal di `src/data/content.ts`. Jaga alur: Tentang (siapa TSL), Kapabilitas (apa yang dioperasikan), Layanan (cara bekerja), Grup (dukungan), Kontak (ajakan).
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
  --color-mist: #eeeef8;
  --color-blush: #fff1f1;
  --color-ink: #0f172a;
  --color-ink-soft: #334155;
  --color-brand: #f40001;
  --color-brand-strong: #c50000;
  --color-brand-dark: #9c0000;
  --color-brand-soft: #ff8a80;
  --color-brand-soft-2: #ffc9c4;
  --color-brand-tint: #fff1f1;
  --color-wine: #5d0d14;
  --color-wine-deep: #38070c;
  --color-steel: #475569;
  --color-steel-light: #64748b;
  --color-line: #e3e3f0;
}
```

- Palet: Ghost white `#f8f8ff`, mist `#eeeef8`, blush `#fff1f1`, merah `syukurbersaudara.id` `#f40001`, `#c50000`, `#9c0000`, dan wine `#5d0d14` sampai `#38070c` khusus section Layanan. Teks slate `#0f172a`. Tidak ada section navy atau hitam.
- Tipografi: Plus Jakarta Sans semibold untuk heading (tracking -0.045em, sentence case), regular untuk body, JetBrains Mono untuk data. Jangan tambah font display terpisah.
- Hero editorial: kolase tiga lingkaran foto (satu warna asli, dua duotone merah lewat `.duo`), ghost `117°`, garis vertikal tipis, caption data, badge bundar. Tanpa huruf pojok.
- Transisi section memakai `<Wave tone="..." />`: ombak SVG tiga lapis, bentuk beda tiap transisi. Jangan kembali ke garis lurus atau kartu.
- Jangan memakai kartu kotak. Tombol, chip, link memakai pill atau garis bawah. Foto memakai lingkaran atau arch.
- Gerak hanya scroll-linked di dalam `@supports (animation-timeline: view())` atau `scroll()`. Wajib diam tanpa dukungan dan mati di `prefers-reduced-motion`. Jangan animasi loop berbasis waktu.
- Semua section bergambar wajib punya `overflow-hidden` agar gerak tidak menimbulkan scroll horizontal.
- Di latar terang, teks normal memakai `brand-strong` atau ink, bukan `brand`. Di latar merah, teks putih penuh atau minimal 85%.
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

- `npm run build` lolos tanpa error dan menghasilkan `dist/index.html`.
- `npm run qa` lolos; cek 360, 390, 768, 1024, 1440.
- QA mengecek 6 section, 0 form/input, 1 select, 7 tautan WA, gambar dengan alt, tanpa overflow, target sentuh minimal 44px, pill navbar mengecil setelah scroll.
- Jalankan Lighthouse mobile bila tersedia dan laporkan angka apa adanya. Jangan klaim skor tanpa mengukur.
- Jalankan Delivery Gate antislop dan laporkan PASS/FAIL per item.
- Perbarui checklist di `docs/PLAN.md`.

## File terjaga

- Jangan ubah angka di `docs/FLEET.md` tanpa sumber baru yang dicatat.
- Jangan commit `.env`, kredensial, atau data internal.
- Dokumen di `docs/` harus ikut diperbarui bila keputusan produk atau desain berubah.
