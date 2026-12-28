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

1. Charterer dan tim procurement (utama): perusahaan batu bara, nikel, komoditas industri, trader, pemilik kargo.
2. Mitra logistik dan agen (sekunder).
3. Kandidat kru (sekunder).

## 4. Positioning

> Tugboat dan ponton untuk angkutan batu bara dari Samarinda. Berdiri 2023, berafiliasi dengan PT Bunga Teratai, PT Syukur Bersaudara, dan PT Tata Armada.

Boleh diklaim: nama, alamat lengkap, bidang usaha, berdiri pada 2023, pemilik berpengalaman di bidang pelayaran, afiliasi PT Bunga Teratai, PT Syukur Bersaudara, PT Tata Armada, jenis armada tugboat dan ponton, ringkasan tenaga 2 x 829 HP, panjang ponton 300 ft, kapasitas estimasi `±7.500 MT*`, dokumen kapal diterbitkan BKI, Sertifikat Standar OSS, K3L, SPPL, serta rencana pengembangan usaha dari company profile.

Belum boleh diklaim: kelas BKI atau ISM, jumlah trip, daftar klien, rute tetap, zero accident, pengalaman puluhan tahun TSL, status ketersediaan tertentu, dan layanan penumpang sebagai layanan aktif. Data privat tidak ditampilkan: NPWP, nomor akta, NIB, SIUPAL, scan sertifikat, nama kontak person.

## 5. Tujuan dan metrik

- Pengunjung memahami TSL dan kapasitasnya dalam satu layar.
- Cerita mengalir dari siapa TSL sampai ajakan menghubungi.
- WhatsApp terbuka dengan pesan sesuai kebutuhan.

Metrik internal setelah live: klik WhatsApp, klik tautan grup, Core Web Vitals p75, query bermerek. Tidak ditampilkan di situs.

## 6. Non-goals

- Booking, pembayaran, tracking AIS, dashboard klien, blog, karier, versi bahasa Inggris.
- Form kontak publik, form lamaran, upload CV, data pelamar, login publik, multi-user admin, CMS.
- Multi-halaman, 3D, WebGL.

## 7. Halaman dan section

Satu halaman di `/`. Navigasi anchor.

| Anchor | Section | Peran dalam cerita |
| --- | --- | --- |
| `#top` | Hero | Posisi dan ajakan utama |
| `#tentang` | Tentang | Siapa TSL dan cara TSL memandang pekerjaannya |
| `#kapabilitas` | Kapabilitas | Apa yang dioperasikan, tanpa daftar per kapal |
| `#layanan` | Layanan | Skema charter yang berjalan |
| `#segera-hadir` | Segera Hadir | Rencana pengembangan usaha, di luar layanan aktif |
| `#grup` | Grup | Afiliasi PT Bunga Teratai, PT Syukur Bersaudara, dan PT Tata Armada |
| `#karir` | Karir | Lowongan kerja dan lamaran lewat WhatsApp atau email |
| `#kontak` | Kontak | Ajakan membahas muatan lewat WhatsApp |

### 7.1 Navbar

- Fixed di atas halaman, berupa pill mengambang `rounded-full bg-paper` dengan lebar maksimal 1280px, tinggi 72px, margin atas 16px, dan shadow lembut. Hover link memakai pill cyan muda `brand-soft-2`.
- Setelah scroll 32px, pill mengecil ke lebar maksimal 1180px dan tinggi 64px, shadow menguat. Transisi 300ms ease-out. Perilaku sama dengan navbar situs PT Bunga Teratai.
- Kiri: emblem resmi `logo-tsl-mark.png` dan nama PT Teratai Sejahtera Line. Tengah: Tentang, Kapabilitas, Layanan, Grup, Kontak dengan hover pill blush. Kanan: pill CTA "Minta penawaran".
- Mobile: tombol menu bulat. Panel menu berupa kartu `rounded-[1.75rem]` di bawah pill, link bulat, CTA penuh. Escape menutup dan fokus kembali ke pemicu.

### 7.2 Hero

- Latar Ghost white `#f8f8ff`. Gaya poster editorial dengan kolase tiga lingkaran foto.
- Kiri: headline "Tugboat dan Tongkang" ink + "Samarinda." biru `brand-strong`, subcopy formal yang menyebut perusahaan pelayaran, charter tugboat dan tongkang, tugboat dan ponton untuk angkutan batu bara, Samarinda, Kalimantan Timur, pill CTA "Ceritakan muatan Anda" dan "Tentang perusahaan".
- Kanan: lingkaran besar foto Tugboat Syukur 72 menarik ponton dari Company Profile TSL, lingkaran sedang duotone cyan, lingkaran kecil duotone biru tua, badge bundar "Tugboat + ponton" bergaris putus, ghost `117°`, garis vertikal tipis, caption data (koordinat, 2 × 829 HP, 300 ft, ±7.500 MT*), kredit foto. Tanpa huruf pojok.
- Mobile: teks, tiga fakta kapasitas, kolase, kredit.
- Ombak tiga lapis di bawah. Gerak scroll: lingkaran drift beda kecepatan, ghost geser, badge berputar, foto zoom.

### 7.3 Tentang

- Judul: "Pelayaran Tugboat dan Tongkang di Tepi Mahakam." dengan aksen biru.
- Lead besar dan paragraf pendukung tentang PT Teratai Sejahtera Line sebagai perusahaan pelayaran di Samarinda, berdiri pada 2023, pemilik berpengalaman di bidang pelayaran, serta operasional tugboat dan ponton yang didukung galangan kapal afiliasi PT Syukur Bersaudara sejak 2002.
- Kanan: foto arch natural, lingkaran duotone cyan menumpuk, caption koordinat, kredit.
- Tiga fakta perusahaan dalam grid 3 kolom: Bidang, Berdiri 2023, Basis. Tautan "Lihat kapabilitas kami". Ombak ke mist.

### 7.4 Kapabilitas

- Latar mist `#eaf1f8`. Judul "Tugboat dan Tongkang untuk Angkutan Batu Bara." dengan aksen biru.
- Dua paragraf formal: operasional tugboat dan ponton untuk pengangkutan batu bara, pengelolaan armada langsung, dokumen kapal sesuai regulasi dan diterbitkan Biro Klasifikasi Indonesia, serta Sertifikat Standar OSS, K3L, dan SPPL.
- Foto arch natural di kanan. Diagram TUGBOAT dan TONGKANG dihubungkan kurva cyan dengan pil "Tugboat + ponton", nilai tenaga, panjang, kapasitas sebagai anotasi. Tanpa angka jumlah armada. CTA "Tanya ketersediaan tugboat dan tongkang".
- Tidak ada nama atau spesifikasi per kapal di UI. Data per kapal di `docs/FLEET.md`.

### 7.5 Layanan

- Latar gradient biru `#1c4f93` ke `#0a2145`, ghost huruf `charter`, ombak ke Ghost white.
- Judul "Skema Charter Tugboat dan Tongkang." dengan aksen blush cyan.
- Dua bab bergantian kiri-kanan: Time Charter dan Freight Charter. Deskripsi storytelling, poin praktis, pill CTA putih dan outline.
- Hanya memuat skema charter yang berjalan: Time Charter dan Freight Charter. Rencana pengembangan usaha dipisahkan ke segmen Segera Hadir.

### 7.6 Segera Hadir

- Segmen terpisah `#segera-hadir` setelah Layanan, di luar navbar, dengan latar blush cyan `#e8f5fc` dan judul "Segera Hadir."
- Isi dari company profile: angkutan laut barang umum (pengoperasian kapal sewa secara Freight Charter, penambahan armada kapal) dan angkutan laut penumpang (operator kapal sewa dan operator kapal milik untuk penumpang).
- Ditampilkan sebagai rencana pengembangan, bukan layanan aktif. Ombak dari Layanan ke blush cyan, lalu ke Ghost white menuju Grup.

### 7.7 Grup

- Latar Ghost white. Judul "Didukung Galangan Kapal di Samarinda." dengan aksen biru.
- Paragraf afiliasi PT Bunga Teratai, PT Syukur Bersaudara (galangan kapal), dan PT Tata Armada. Tautan pill "Lihat PT Syukur Bersaudara".
- Orbit elips cyan dengan lingkaran tengah foto duotone cyan, pil "TSL · Samarinda", tiga label afiliasi: galangan kapal PT Syukur Bersaudara sejak 2002, afiliasi pelayaran PT Bunga Teratai, komisaris PT Tata Armada Bersama. Ombak ke blush.

### 7.8 Karir

- Section `#karir` setelah Grup, bg mist `#eaf1f8`, masuk navbar antara Grup dan Kontak.
- Tombol "Lihat lowongan" membuka popup daftar lowongan published dari `GET /api/jobs`.
- Daftar lowongan dapat di-scroll di dalam modal. Setiap item menampilkan metadata, judul, ringkasan, dan tombol Detail.
- Detail menampilkan deskripsi, tanggung jawab, kualifikasi, batas lamaran, dan tombol lamar via WhatsApp atau email dengan pesan terisi. Tidak ada form atau upload CV.
- Status kosong: "Belum ada lowongan tersedia." Status gagal memuat menampilkan tombol coba lagi.
- Modal memakai role dialog, aria-modal, focus trap, Escape untuk menutup, klik backdrop, dan scroll body terkunci.

### 7.9 Kontak

- Latar blush cyan `#e8f5fc`. Judul "Konsultasi Charter Tugboat dan Tongkang." dengan aksen biru. Busur biru dan badge samar di latar. Field `<select id="kebutuhan">` memakai label formal, termasuk "Cek ketersediaan armada" dan "Konsultasi kebutuhan lain".
- Field `<select id="kebutuhan">` bergaris bawah, label terlihat. Lima opsi. Deskripsi dan pill CTA WhatsApp dinamis.
- Kanan: alamat lengkap Jl. Mulawarman No. 23 RT 04, Kelurahan Pelabuhan, Kecamatan Samarinda Kota, Samarinda, Kalimantan Timur, link Google Maps, nomor `+62 812-5807-0694`. Email belum ada, tidak ditampilkan. Ombak ke biru footer.

### 7.10 Halaman Admin

- `/admin` terpisah dari halaman publik dan lazy-loaded.
- Login satu akun dari env `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SESSION_SECRET`.
- Daftar lowongan di halaman admin; tombol Tambah lowongan dan Edit membuka form sebagai popup scrollable di atas daftar, dengan focus trap, Escape, dan klik backdrop.
- CRUD lowongan: judul, slug, departemen, lokasi, tipe kerja, deskripsi, tanggung jawab per baris, kualifikasi per baris, batas lamaran, kanal lamaran WhatsApp/email, email lamaran, status draft/published.
- API publik hanya mengembalikan lowongan published. Draft hanya terlihat di admin.
- Tidak ada data pelamar yang disimpan. NPWP, akta, NIB, SIUPAL, nama kontak, dan data privat lain tidak tampil.
- `admin` memakai `noindex, nofollow`.

### 7.11 Footer

- Gradient biru `#1b4d8f` ke `#0f2e5c`, teks putih.
- Tiga kelompok: logo lockup resmi di plate paper dan alamat, navigasi, tautan afiliasi dengan catatan tiga perusahaan afiliasi.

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
| Jenis armada dan kapasitas (tugboat dan ponton, tenaga, panjang, kapasitas) | Ada, resmi Kemenhub dan estimasi bertanda | `docs/FLEET.md` |
| Data per kapal | Ada untuk internal, tidak tampil di UI | `docs/FLEET.md` |
| Foto | Ada: foto Tugboat Syukur 72 dari Company Profile TSL, lima foto ilustrasi PT Syukur Bersaudara | `CREDITS.md` |
| Profil, tahun berdiri, afiliasi, rencana bisnis | Ada dari Company Profile TSL | Klien |
| Dokumen privat (NPWP, akta, NIB, SIUPAL, nama kontak) | Ada di PDF, tidak ditampilkan | Internal |
| Logo resmi | Ada dari klien: `logo-tsl.png`, `logo-tsl-mark.png`, favicon turunan | `CREDITS.md` |
| WhatsApp | Ada: 6281258070694 | Klien |
| Domain, email, jam kerja | Belum ada | Klien |
| Konfirmasi layanan, rute, sertifikasi | Belum ada | Klien |
| Kapasitas dan bollard pull resmi | Estimasi `±` | Klien |

## 10. SEO dan teknis

- Title: `PT Teratai Sejahtera Line | Charter Tugboat dan Tongkang Samarinda`.
- Meta description fokus charter tugboat dan tongkang di Samarinda, Kalimantan Timur, untuk angkutan batu bara.
- JSON-LD Organization dengan foundingDate 2023, url, logo, alamat lengkap, areaServed Kalimantan Timur, dan knowsAbout charter tugboat, charter tongkang, angkutan batu bara, Time Charter, Freight Charter, pelayaran Samarinda. Tanpa parentOrganization, data privat, atau data per kapal.
- OG image 1200x630 mengikuti hero putih, headline dua warna biru, arc biru muda, foto Tugboat Syukur 72, logo resmi, dan headline "Tugboat dan Tongkang Samarinda."
- Canonical dan URL absolut ditambahkan setelah domain ada.
- Font di-host sendiri lewat `@fontsource-variable`. Build static `dist/`.

## 11. Asumsi dan keputusan terbuka

- Company Profile TSL menjadi sumber utama untuk profil, berdiri pada 2023, pengalaman pemilik di bidang pelayaran, afiliasi tiga perusahaan, rencana pengembangan usaha, dokumen kapal BKI, Sertifikat Standar OSS, K3L, SPPL, dan foto Tugboat Syukur 72.
- Foto ilustrasi lain memakai dokumentasi PT Syukur Bersaudara dari `syukurbersaudara.id`.
- Time Charter dan Freight Charter adalah layanan yang ditawarkan. Rencana kapal sewa dan penumpang masih berstatus rencana pengembangan usaha.
- Domain, email, jam kerja, rute, sertifikasi masih kosong. Logo resmi, profil, dan foto Tugboat Syukur 72 sudah tersedia dari klien.

## 12. Kriteria penerimaan v1

- Semua section di tabel 7 ada dan anchor valid.
- Tidak ada daftar per kapal di UI. Hanya ringkasan set.
- Tidak ada data atau klaim tanpa sumber.
- Tidak ada form, input, textarea, submit. Satu select di Kontak.
- Header transparan menjadi solid setelah scroll, terverifikasi QA.
- `npm run build` dan `npm run qa` lolos.
