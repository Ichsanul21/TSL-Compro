# PLAN.md: Rencana Build Situs TSL

Versi: 2.1
Acuan: `docs/PRD.md`, `docs/DESIGN.md`, `docs/FLEET.md`
Stack: Vite + React + TypeScript + Tailwind CSS v4 (sama dengan `compro-sb`)

## Prinsip kerja

- Tidak ada data karangan. Placeholder harus terlihat sebagai placeholder.
- Tanpa backend, tanpa form, tanpa input pengunjung.
- Ringan sejak awal: tidak menambah dependency tanpa alasan tertulis.
- Setiap fase berakhir dengan build yang lolos dan QA.

## Fase 0: Dokumentasi (selesai)

- [x] Riset pasar dan referensi desain
- [x] Afiliasi PT Bunga Teratai, PT Syukur Bersaudara, PT Tata Armada dan aksen biru-cyan logo `#1f4e9c` / `#00a3e0`
- [x] Konfirmasi armada TSL: TB Syukur 72 + BG Syukur 79
- [x] Data resmi Ditkapel Kemenhub
- [x] Dokumen disesuaikan ke stack Vite + React + Tailwind v4

## Fase 1: Scaffold (selesai)

- [x] `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `.gitignore`
- [x] `src/index.css`: import fontsource, Tailwind v4, token `@theme`, base dan komponen
- [x] `src/data/content.ts` dengan data resmi, estimasi bertanda, template WhatsApp
- [x] `src/lib/whatsapp.ts`
- [x] `src/App.tsx`, `src/main.tsx`
- [x] Aset placeholder: favicon teks, ikon, OG image

## Fase 2: Kerangka dan navigasi (selesai)

- [x] Navbar dengan menu mobile, Escape, fokus kembali, nav aktif, CTA WhatsApp
- [x] Skip link
- [x] Komponen `Navbar`, `Footer`, `WaButton`
- [x] Structured data dan meta di `index.html`

## Fase 3: Section isi (selesai)

- [x] Hero
- [x] Tentang (cerita TSL dan kartu TSL sekilas)
- [x] Kapabilitas (ringkasan set tanpa daftar per kapal, estimasi bertanda)
- [x] Layanan (Time Charter, Freight Charter)
- [x] Grup (PT Bunga Teratai, PT Syukur Bersaudara, PT Tata Armada)
- [x] Kontak (select kebutuhan yang mengubah CTA dan pesan WhatsApp, alamat, nomor telepon)
- [x] Footer

## Fase 4: QA dan performa

- [x] `npm run build` lolos
- [x] `npm run qa` lolos di dev dan preview
- [ ] Lighthouse mobile dijalankan dan dicatat (belum diukur; Lighthouse CLI tidak terpasang)
- [x] Form/input/textarea = 0, select kebutuhan = 1, CTA dinamis terverifikasi QA
- [x] Delivery Gate antislop lolos
- [ ] Deploy static ke hosting pilihan klien

Catatan QA 27 Desember 2026:

- Satu `h1`, section `top, tentang, kapabilitas, layanan, grup, kontak` semua ada.
- Navbar pill mengecil saat scroll: 1240x68 ke 980x56 setelah scroll, `rounded-full`, transisi 300ms.
- 0 form/input/textarea. 1 select di Kontak (`#kebutuhan`, 5 opsi) dengan label terlihat. QA membuktikan pilihan mengganti label CTA dan isi tautan `wa.me`.
- 6 file foto dipakai di `public/images/`: `hero-syukur-72.webp` (1280x960, 90 KB, Company Profile TSL), `closing-1.webp` (1200x675, 75 KB), `closing-3.webp` (1200x900, 101 KB), `overview.webp` (1600x900, 166 KB), `service-repair.webp` (1280x720, 90 KB), `service-docking.webp` (1400x788, 193 KB). Lima foto ilustrasi dari `syukurbersaudara.id` dengan caption "Ilustrasi suasana" dan kredit "Foto: PT Syukur Bersaudara". Foto hero memakai caption "Tugboat Syukur 72 menarik ponton di Sungai Mahakam." dan kredit "Foto: Company Profile PT Teratai Sejahtera Line". Tidak ada eyebrow, angka section, gradient text, atau watermark.
- Hero split terang: teks dua warna di kiri, foto di kanan sampai tepi viewport dengan arc lingkaran biru muda di belakangnya, tinggi minimal 680px desktop.
- Kartu foto section Grup dengan bar caption biru `brand-strong`.
- Tidak ada daftar per kapal di UI. Section Kapabilitas hanya memuat jenis armada dan kapasitas: tugboat dan ponton, 2 x 829 HP, 300 ft, `±7.500 MT*`.
- Nomor WhatsApp terpasang: `6281258070694`. 7 tautan `wa.me` aktif dengan pesan terisi, termasuk nomor yang tampil di bagian Kontak. Placeholder WhatsApp 0.
- Email tidak ditampilkan karena belum ada. Placeholder "Email belum diisi" dihapus.
- Tidak ada overflow horizontal di 360, 390, 768, 1024, 1440.
- Build setelah storytelling dan navbar pill: JS 78,2 KB gzip, CSS 12,1 KB gzip. Font latin: Plus Jakarta Sans 27,34 KB, JetBrains Mono 40,40 KB. Foto hero WebP 1200x1600, 195 KB; foto grup 900x1599, 181 KB.
- Seluruh section diceritakan ulang: Tentang, Kapabilitas, Layanan, Grup, Kontak. Tidak ada daftar per kapal di UI. Navbar pill mengecil saat scroll. OG image baru.
- Desain final (Arus) satu halaman di `/`: Opsi 1 dihapus, Opsi 2 diangkat jadi satu-satunya desain. Palet mengikuti logo resmi PT TSL: Ghost white `#f8f8ff`, mist `#eaf1f8`, blush cyan `#e8f5fc`, biru `#1f4e9c`, cyan `#00a3e0`, deep blue `#1c4f93` sampai `#0a2145`, teks navy `#122033`.
- Hero editorial: tiga lingkaran foto bertumpuk (natural + dua duotone cyan dan biru), ghost `117°`, badge bundar, caption data. Tanpa huruf pojok. Foto arch di About dan Kapabilitas. Orbit grup dengan lingkaran foto duotone.
- Semua foto diganti ke dokumentasi PT Syukur Bersaudara dari `syukurbersaudara.id`: closing-1.webp, closing-3.webp, overview.webp, service-repair.webp, service-docking.webp. Foto Tugboat Syukur 72 dari Company Profile TSL dipakai di hero dan OG.
- Integrasi Company Profile TSL: berdiri pada 2023, pemilik berpengalaman di bidang pelayaran, afiliasi PT Bunga Teratai, PT Syukur Bersaudara, PT Tata Armada, alamat lengkap dengan RT, kelurahan, kecamatan, armada tugboat dan ponton tanpa jumlah unit, dokumen kapal BKI, Sertifikat Standar OSS, K3L, SPPL, rencana pengembangan usaha di segmen Segera Hadir terpisah, foto Tugboat Syukur 72 di hero dan OG. Data privat (NPWP, akta, NIB, SIUPAL, nama kontak) tidak ditampilkan.
- Copywriting diformalkan: frasa jumlah armada, "1 set", dan gaya bahasa metaforis dihapus. Fakta perusahaan hanya menyisakan Bidang, Berdiri, Basis; data lain ditempatkan di paragraf dan section terkait.
- Rencana pengembangan usaha dipisah dari Layanan menjadi segmen `#segera-hadir` berjudul "Segera Hadir." dengan latar blush cyan, dua kolom rencana, dan transisi ombak sendiri.
- Navbar pill mengambang `rounded-full bg-paper`: maks 1280px tinggi 72px saat di atas, mengecil ke maks 1180px tinggi 64px setelah scroll 32px dengan shadow menguat, transisi 300ms ease-out. Mobile menu panel bulat di bawah pill, sama seperti navbar PT Bunga Teratai.
- Layanan memakai gradient deep blue `#1c4f93` ke `#0a2145`; Footer memakai `#1b4d8f` ke `#0f2e5c`.
- Ombak SVG tiga lapis dengan enam bentuk berbeda, bergerak mengikuti scroll. Garis tarik cyan di tepi kanan. Semua gerak scroll-linked dan mati di reduced motion.
- Logo resmi klien dipasang: `logo-tsl-mark.png` di Navbar dan OG, `logo-tsl.png` di plate paper Footer. Favicon, apple-touch-icon, dan icon-512 dibuat dari emblem logo dengan latar Ghost white.
- Copywriting diarahkan ke SEO natural: H1 "Tugboat dan Tongkang Samarinda.", H2 tiap section memuat istilah charter tugboat dan tongkang, pelayaran Samarinda, galangan kapal, dan batu bara. Meta title, description, OG, dan JSON-LD diperbarui. Istilah teknis armada tetap ringkasan set. OG image di-render ulang.
- QA PASS: 6 section, 0 form/input, 1 select, 7 tautan WA, 7 gambar dengan alt, tanpa overflow 360 sampai 1440, target sentuh minimal 44px, pill navbar mengecil saat scroll.
- LCP, INP, CLS belum diukur.
- Tambah section Karir `#karir` di navbar antara Grup dan Kontak. Popup lowongan scrollable, detail lowongan, tombol lamar WhatsApp/email tanpa upload CV.
- Tambah backend Express + SQLite (`server/`), adapter MySQL lewat env, halaman admin `/admin` untuk CRUD lowongan dengan login env. API publik `GET /api/jobs` hanya mengembalikan lowongan published. Admin chunk lazy-loaded.
- Form tambah/edit lowongan di admin dibuat sebagai popup scrollable dengan focus trap, Escape, dan klik backdrop. Seeder `server/seed.ts` ditambahkan dengan lima lowongan contoh realistis dan script `npm run seed`.
- QA PASS setelah fitur Karir dan admin: 8 section publik, 0 form/input di halaman publik, modal Karir dan API/admin lifecycle terverifikasi. Build publik JS 83,5 KB gzip, CSS 14,0 KB gzip, chunk admin 4,3 KB gzip.

## Hal yang dibutuhkan dari klien

Prioritas tinggi:

- Email, domain, jam kerja (nomor WhatsApp dan logo sudah ada)
- Foto asli TB Syukur 72 dan BG Syukur 79 (opsional, menggantikan dokumentasi PT Syukur Bersaudara beserta caption dan kreditnya)
- Konfirmasi layanan Time Charter dan Freight Charter
- Ship particular resmi dan sertifikat bollard pull

Prioritas sedang:

- Rute dan wilayah operasi
- Sertifikasi dan kelas kapal selain dokumen BKI
- Status ketersediaan armada
- Jam kerja

## Di luar lingkup

- Backend, database, form, admin, CMS
- Booking dan pembayaran
- Tracking AIS
- Blog dan versi Inggris
- Multi-halaman
- 3D atau WebGL
