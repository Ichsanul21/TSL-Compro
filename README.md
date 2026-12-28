# Compro TSL

Landing page dan company profile PT Teratai Sejahtera Line (TSL), perusahaan pelayaran tugboat dan ponton di Samarinda. Berdiri 2023, berafiliasi dengan PT Bunga Teratai, PT Syukur Bersaudara, dan PT Tata Armada.

Stack: Vite + React + TypeScript + Tailwind CSS v4 untuk halaman publik dan admin. Backend Node + Express + TypeScript. Database production/VPS memakai MySQL (`mysql2`, murni JavaScript). SQLite (`node:sqlite` bawaan Node) hanya untuk development lokal. Halaman publik tetap tanpa form lamaran. Lamaran lowongan dikirim lewat tautan WhatsApp atau email dengan pesan terisi, tanpa upload CV dan tanpa penyimpanan data pelamar.

Arah visual: Arus. Palet mengikuti logo resmi PT TSL: Ghost white `#f8f8ff`, biru `#1f4e9c`, cyan `#00a3e0`, deep blue `#1c4f93` sampai `#0a2145` untuk section Layanan, heading Plus Jakarta Sans semibold, logo resmi di navbar dan footer, navbar pill mengambang yang mengecil saat scroll, ombak SVG tiga lapis yang bergerak mengikuti scroll, garis tarik cyan di tepi kanan, hero editorial dengan tiga lingkaran foto dan ghost `117°`. Detail di `docs/DESIGN.md`.

## Menjalankan

Butuh Node.js 22.13+ (disarankan Node 22 LTS atau Node 24).

```bash
cp .env.example .env    # untuk lokal, ubah DB_CLIENT=sqlite dan hapus/isi variabel MySQL
npm install
npm run dev             # Vite di :5173 + API di :3001
```

Script lain:

| Script | Fungsi |
| --- | --- |
| `npm run dev:web` | Hanya Vite di `http://127.0.0.1:5173`. |
| `npm run dev:server` | Hanya API Express di `http://127.0.0.1:3001` dengan tsx watch. |
| `npm run build` | Type-check, build Vite ke `dist/`, build server ke `server-dist/`. |
| `npm run start` | Jalankan server production: menyajikan `dist/` dan `/api` sekaligus. |
| `npm run og` | Render ulang `public/og-image-tsl.jpg` dengan playwright-core. Butuh dev server di port 5173. |
| `npm run qa` | Cek otomatis Playwright: section, anchor, modal Karir, API lowongan, admin, overflow, target sentuh. Butuh API dan Vite berjalan. |
| `npm run seed` | Isi 5 lowongan contoh realistis ke database untuk development/testing. Idempotent berdasarkan slug. Jangan jalankan di production tanpa persetujuan. |

`npm run qa` memakai `.env` untuk kredensial admin bila tersedia. Tanpa env admin, QA tetap mengecek halaman publik dan modal Karir. Chrome lokal default `C:/Program Files/Google/Chrome/Application/chrome.exe`, ubah lewat `CHROME_PATH` atau `BASE_URL`.

## Admin dan lowongan

- Halaman admin: `http://127.0.0.1:5173/admin` saat development, atau `https://domain-anda/admin` saat production.
- Login memakai `ADMIN_EMAIL` dan `ADMIN_PASSWORD` dari environment. Sesi disimpan di cookie HttpOnly yang ditandatangani `SESSION_SECRET`.
- Admin dapat menambah, mengedit, publish/unpublish, dan menghapus lowongan. Form tambah/edit muncul sebagai popup scrollable di atas daftar lowongan.
- `npm run seed` mengisi lima lowongan contoh: Nakhoda Tugboat, Kepala Kamar Mesin, Kru Tugboat, Staf Operasional Pelayaran, dan Staf Administrasi.
- Lowongan published tampil di section `#karir`. Popup daftar lowongan bisa di-scroll, lalu tombol Detail membuka detail lowongan dan tombol lamar via WhatsApp atau email.
- Database development lokal: SQLite `data/tsl.sqlite` (`node:sqlite`). Production/VPS: MySQL. File SQLite masuk `.gitignore`.

## Deploy VPS dengan MySQL

VPS wajib memakai MySQL. Production menolak start bila `NODE_ENV=production` dan `DB_CLIENT` bukan `mysql`.

1. Buat database MySQL dengan charset `utf8mb4`:

```sql
CREATE DATABASE tsl CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'tsl'@'127.0.0.1' IDENTIFIED BY 'ganti-password';
GRANT ALL PRIVILEGES ON tsl.* TO 'tsl'@'127.0.0.1';
FLUSH PRIVILEGES;
```

2. Salin `.env.example` ke `.env` di VPS. Isi `NODE_ENV=production`, `DB_CLIENT=mysql`, `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, dan `SESSION_SECRET`.
3. Jalankan sekali dari root project: `bash scripts/deploy-vps.sh`. Script akan `npm install`, `npm run build`, menulis konfigurasi nginx di `/etc/nginx/sites-available/terataisejahteraline.com` (backup otomatis, SSL lama dipertahankan), membuat systemd service `tslcompro`, start server, dan cek `/api/health`. Tabel `jobs` dibuat otomatis dengan DDL MySQL saat server start. Untuk MySQL 8 di loopback `127.0.0.1`/`localhost`, driver otomatis memakai `allowPublicKeyRetrieval` agar autentikasi `caching_sha2_password` berjalan tanpa TLS. Untuk host remote gunakan `MYSQL_SSL=true` atau `MYSQL_ALLOW_PUBLIC_KEY_RETRIEVAL=true` hanya di jaringan tepercaya.
4. Jalankan `npm run seed` hanya bila ingin mengisi lowongan contoh. Untuk production, lowongan asli dibuat lewat `/admin`. Cek status service dengan `sudo systemctl status tslcompro` dan log dengan `sudo journalctl -u tslcompro -f`.
5. Arahkan reverse proxy Nginx/Caddy ke port aplikasi. Situs wajib HTTPS karena cookie admin akan Secure saat `NODE_ENV=production`.
6. SQLite tidak dipakai di VPS. File `node_modules` VPS tidak memerlukan `make`, `g++`, atau node-gyp.

Script deploy membutuhkan akses `sudo` dari user pemilik project. Script tidak mengubah isi database atau `.env`.

Kalau ingin pindah dari SQLite lokal ke MySQL di komputer yang sama, cukup ubah `.env` ke `DB_CLIENT=mysql` beserta variabel `MYSQL_*`, lalu jalankan ulang server. Struktur query dan API tidak berubah.

## Struktur

```text
index.html, .env.example
package.json, vite.config.ts, tsconfig.json, tsconfig.server.json
public/
  logo-tsl.png, logo-tsl-mark.png
  images/                 hero-syukur-72.webp (Company Profile TSL), closing-1.webp, closing-3.webp, overview.webp, service-repair.webp, service-docking.webp (dari syukurbersaudara.id, lihat CREDITS.md)
  favicon.png, apple-touch-icon.png, icon-512.png, og-image-tsl.jpg
scripts/
  build-og.mjs            generator OG image 1200x630
  dev.mjs                 menjalankan Vite dan API bersamaan
  qa.mjs                  pemeriksaan kualitas berbasis Playwright + API
server/
  index.ts                Express API, static dist, error handling
  db.ts                   adapter SQLite/MySQL dan pembuatan tabel jobs
  auth.ts                 login admin, cookie sesi, rate limit
  jobs.ts                 validasi dan CRUD lowongan
  seed.ts                 seeder lowongan contoh untuk development
src/
  main.tsx, App.tsx, index.css
  data/content.ts         teks situs, kontak, lowongan UI, template WhatsApp
  lib/whatsapp.ts         perakit tautan wa.me
  lib/jobs.ts             tipe Job, fetch lowongan, tautan lamar
  admin/AdminApp.tsx      halaman admin /admin, lazy-loaded
  components/             Navbar, Footer, WaButton, Wave, TowlineOverlay
  sections/               Hero, About, Kapabilitas, Layanan, SegeraHadir, Grup, Karir, Kontak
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
| `#karir` | Karir: popup lowongan dan detail lowongan, lamaran via WhatsApp/email |
| `#kontak` | Kontak: pemilih kebutuhan dan WhatsApp |

## Mengubah konten

- Konten halaman publik ada di `src/data/content.ts`: identitas, kontak, template WhatsApp, ringkasan armada, layanan, grup, dan teks section Karir.
- Lowongan berasal dari database dan dikelola lewat `/admin`, bukan dari file statis.
- Situs publik tidak menampilkan nama kapal atau spesifikasi per kapal. Data per kapal resmi tetap di `docs/FLEET.md` untuk internal.

## Yang masih kosong sebelum live

- Email perusahaan dan jam kerja
- Foto asli TB Syukur 72 resolusi lebih tinggi dan BG Syukur 79
- Konfirmasi layanan Time Charter dan Freight Charter, rute, sertifikasi
- Bollard pull dan DWT resmi, kelas, draft

Sudah terisi: WhatsApp `6281258070694`, alamat lengkap, data resmi Kemenhub, estimasi bertanda `±`, profil 2023 dan afiliasi dari Company Profile TSL, dokumen kapal BKI, logo resmi PT TSL, backend lowongan, dan admin.

## Dokumen

| File | Isi |
| --- | --- |
| `AGENTS.md` | Aturan kerja agent |
| `docs/PRD.md` | Tujuan, audiens, section, konten, admin |
| `docs/DESIGN.md` | Arah visual Arus, token, tipografi, gerak, performa |
| `docs/FLEET.md` | Data armada resmi dan estimasi (internal) |
| `docs/PLAN.md` | Fase build dan catatan QA |
| `CREDITS.md` | Kredit foto, logo, font, ikon, sumber data |
