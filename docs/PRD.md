# PRD: Company Profile PT Teratai Sejahtera Line

Versi: 4.0 (satu halaman, editorial Arus)
Status: konten inti siap, menunggu aset dan konfirmasi klien
Pemilik produk: TSL

## 1. Ringkasan

Landing page satu halaman untuk PT Teratai Sejahtera Line (TSL), perusahaan pelayaran tugboat dan tongkang di Samarinda. Situs adalah company profile yang bercerita: siapa TSL, apa yang dioperasikan, bagaimana TSL bekerja, dukungan grup, lalu ajakan menghubungi lewat WhatsApp.

Tanpa backend, tanpa form, tanpa input pengunjung. Konten dibundel saat build dari `src/data/content.ts`.

## 2. Masalah

- Nama TSL tidak muncul di hasil pencarian. Yang muncul adalah entitas lain bernama Teratai.
- Charterer perlu memahami kapasitas dan kredibilitas TSL sebelum menghubungi.
- Situs kompetitor lokal mayoritas template lama dan tidak bercerita.
- TSL belum punya halaman rujukan untuk dikirim saat tender atau permintaan vendor.

## 3. Audiens

1. Charterer dan tim procurement (utama): perusahaan batu bara, nikel, material curah, trader, pemilik kargo.
2. Mitra logistik dan agen (sekunder).
3. Kandidat kru (sekunder).

## 4. Positioning

> Tugboat dan tongkang untuk muatan curah dari Samarinda. Satu set yang dikelola sendiri, didukung galangan kapal grup.

Boleh diklaim: nama, alamat, bidang usaha, satu set armada (1 tugboat dan 1 tongkang), ringkasan tenaga 2 x 829 HP, panjang tongkang 300 ft, kapasitas estimasi `±7.500 MT*`, keanggotaan Bunga Teratai Group, hubungan dengan PT Syukur Bersaudara.

Belum boleh diklaim: sertifikasi, kelas BKI, jumlah trip, daftar klien, rute tetap, zero accident, pengalaman puluhan tahun TSL, status ketersediaan tertentu.

## 5. Tujuan dan metrik

- Pengunjung memahami TSL dan kapasitasnya dalam satu layar.
- Cerita mengalir dari siapa TSL sampai ajakan menghubungi.
- WhatsApp terbuka dengan pesan sesuai kebutuhan.

Metrik internal setelah live: klik WhatsApp, klik tautan grup, Core Web Vitals p75, query bermerek. Tidak ditampilkan di situs.

## 6. Non-goals

- Booking, pembayaran, tracking AIS, dashboard klien, blog, karier, versi bahasa Inggris.
- Form kontak, login, admin, CMS, database.
- Multi-halaman, 3D, WebGL.

## 7. Halaman dan section

Satu halaman di `/`. Navigasi anchor.

| Anchor | Section | Peran dalam cerita |
| --- | --- | --- |
| `#top` | Hero | Posisi dan ajakan utama |
| `#tentang` | Tentang | Siapa TSL dan cara TSL memandang pekerjaannya |
| `#kapabilitas` | Kapabilitas | Apa yang dioperasikan, tanpa daftar per kapal |
| `#layanan` | Layanan | Dua cara bekerja sama |
| `#grup` | Grup | Dukungan ekosistem Bunga Teratai Group |
| `#kontak` | Kontak | Ajakan membahas muatan lewat WhatsApp |

### 7.1 Navbar

- Fixed di atas halaman, berupa pill mengambang `rounded-full bg-paper` dengan lebar maksimal 1280px, tinggi 72px, margin atas 16px, dan shadow lembut. Hover link memakai pill cyan muda `brand-soft-2`.
- Setelah scroll 32px, pill mengecil ke lebar maksimal 1180px dan tinggi 64px, shadow menguat. Transisi 300ms ease-out. Perilaku sama dengan navbar situs PT Bunga Teratai.
- Kiri: emblem resmi `logo-tsl-mark.png` dan nama PT Teratai Sejahtera Line. Tengah: Tentang, Kapabilitas, Layanan, Grup, Kontak dengan hover pill blush. Kanan: pill CTA "Minta penawaran".
- Mobile: tombol menu bulat. Panel menu berupa kartu `rounded-[1.75rem]` di bawah pill, link bulat, CTA penuh. Escape menutup dan fokus kembali ke pemicu.

### 7.2 Hero

- Latar Ghost white `#f8f8ff`. Gaya poster editorial dengan kolase tiga lingkaran foto.
- Kiri: headline "Tugboat dan Tongkang" ink + "Samarinda." biru `brand-strong`, subcopy storytelling yang memuat charter tugboat dan tongkang, angkutan batu bara, muatan curah, Sungai Mahakam, Kalimantan Timur, pill CTA "Ceritakan muatan Anda" dan "Ikuti alurnya", catatan.
- Kanan: lingkaran besar foto natural, lingkaran sedang duotone cyan, lingkaran kecil duotone biru tua, badge bundar "1 set" bergaris putus, ghost `117°`, garis vertikal tipis, caption data (koordinat, armada 1 set, 2 × 829 HP, 300 ft, ±7.500 MT*), kredit foto. Tanpa huruf pojok.
- Mobile: teks, fakta 2x2, kolase, kredit.
- Ombak tiga lapis di bawah. Gerak scroll: lingkaran drift beda kecepatan, ghost geser, badge berputar, foto zoom.

### 7.3 Tentang

- Judul: "Pelayaran Tugboat dan Tongkang di Tepi Mahakam." dengan aksen biru.
- Lead besar dan paragraf pendukung tentang PT Teratai Sejahtera Line sebagai perusahaan pelayaran tugboat dan tongkang di Samarinda, Kalimantan Timur, satu set yang dikenal baik, dirawat dalam ekosistem grup.
- Kanan: foto arch natural, lingkaran duotone cyan menumpuk, caption koordinat, kredit.
- Empat fakta perusahaan bergaris atas: Bidang, Basis, Grup, Armada. Tautan "Lihat kapabilitas kami". Ombak ke mist.

### 7.4 Kapabilitas

- Latar mist `#eaf1f8`. Judul "Satu Set Tugboat dan Tongkang, Satu Tarikan." dengan aksen biru.
- Dua paragraf: tugboat memberi tenaga, tongkang memberi ruang; satu set bekerja bersama untuk pengangkutan batu bara dan muatan curah.
- Foto arch natural di kanan. Diagram TUGBOAT dan TONGKANG dihubungkan kurva cyan dengan pil "1 SET", ghost `1:1`, nilai tenaga, panjang, kapasitas sebagai anotasi. CTA "Tanya ketersediaan set".
- Tidak ada nama atau spesifikasi per kapal di UI. Data per kapal di `docs/FLEET.md`.

### 7.5 Layanan

- Latar gradient biru `#1c4f93` ke `#0a2145`, ghost huruf `charter`, ombak ke Ghost white.
- Judul "Dua Skema Charter, Tugboat dan Tongkang." dengan aksen blush cyan.
- Dua bab bergantian kiri-kanan: Time Charter dan Freight Charter. Deskripsi storytelling, poin praktis, pill CTA putih dan outline.

### 7.6 Grup

- Latar Ghost white. Judul "Didukung Galangan Kapal di Samarinda." dengan aksen biru.
- Paragraf Bunga Teratai Group dan PT Syukur Bersaudara, galangan kapal di Samarinda. Tautan pill "Lihat PT Syukur Bersaudara".
- Orbit elips cyan dengan lingkaran tengah foto duotone cyan, pil "TSL · Samarinda", label induk dan galangan. Ombak ke blush.

### 7.7 Kontak

- Latar blush cyan `#e8f5fc`. Judul "Butuh Charter Tugboat dan Tongkang?" dengan aksen biru. Busur biru dan badge samar di latar.
- Field `<select id="kebutuhan">` bergaris bawah, label terlihat. Lima opsi. Deskripsi dan pill CTA WhatsApp dinamis.
- Kanan: alamat, link Google Maps, nomor `+62 812-5807-0694`, catatan. Email belum ada, tidak ditampilkan. Ombak ke biru footer.

### 7.8 Footer

- Gradient biru `#1b4d8f` ke `#0f2e5c`, teks putih.
- Tiga kelompok: logo lockup resmi di plate paper dan alamat, navigasi, tautan grup dan catatan situs statis.

## 8. Kebutuhan fungsional

- Navbar pill shrink saat scroll.
- Navigasi aktif mengikuti section terlihat.
- Menu mobile buka-tutup, Escape, fokus kembali.
- Select kebutuhan mengubah deskripsi, label CTA, dan tautan `wa.me` tanpa request jaringan.
- `prefers-reduced-motion` mematikan transisi dan smooth scroll.

## 9. Kebutuhan konten

| Item | Status | Pemilik |
| --- | --- | --- |
| Nama, alamat, bidang usaha | Ada | Dokumen ini |
| Ringkasan armada (1 set, tenaga, panjang, kapasitas) | Ada, resmi Kemenhub dan estimasi bertanda | `docs/FLEET.md` |
| Data per kapal | Ada untuk internal, tidak tampil di UI | `docs/FLEET.md` |
| Foto suasana | Ada, dokumentasi PT Syukur Bersaudara dari `syukurbersaudara.id` | `CREDITS.md` |
| Foto asli kapal | Belum ada | Klien |
| Logo resmi | Ada dari klien: `logo-tsl.png`, `logo-tsl-mark.png`, favicon turunan | `CREDITS.md` |
| WhatsApp | Ada: 6281258070694 | Klien |
| Domain, email, jam kerja | Belum ada | Klien |
| Konfirmasi layanan, rute, sertifikasi | Belum ada | Klien |
| Kapasitas dan bollard pull resmi | Estimasi `±` | Klien |

## 10. SEO dan teknis

- Title: `PT Teratai Sejahtera Line | Charter Tugboat dan Tongkang Samarinda`.
- Meta description fokus charter tugboat dan tongkang di Samarinda, Kalimantan Timur, untuk angkutan batu bara dan muatan curah.
- JSON-LD Organization dengan parentOrganization Bunga Teratai Group, url, logo, areaServed Kalimantan Timur, dan knowsAbout charter tugboat, charter tongkang, angkutan batu bara, muatan curah, Time Charter, Freight Charter. Tanpa data per kapal.
- OG image 1200x630 mengikuti hero putih, headline dua warna biru, arc biru muda, foto, logo resmi, dan headline "Tugboat dan Tongkang Samarinda."
- Canonical dan URL absolut ditambahkan setelah domain ada.
- Font di-host sendiri lewat `@fontsource-variable`. Build static `dist/`.

## 11. Asumsi dan keputusan terbuka

- Time Charter dan Freight Charter adalah layanan yang ditawarkan. Perlu konfirmasi.
- Foto suasana memakai dokumentasi PT Syukur Bersaudara dari `syukurbersaudara.id` sampai foto asli TSL tersedia.
- Domain, email, jam kerja, rute, sertifikasi masih kosong. Logo resmi sudah tersedia dari klien.

## 12. Kriteria penerimaan v1

- Semua section di tabel 7 ada dan anchor valid.
- Tidak ada daftar per kapal di UI. Hanya ringkasan set.
- Tidak ada data atau klaim tanpa sumber.
- Tidak ada form, input, textarea, submit. Satu select di Kontak.
- Header transparan menjadi solid setelah scroll, terverifikasi QA.
- `npm run build` dan `npm run qa` lolos.
