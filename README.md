# Compro TSL

Landing page dan company profile PT Teratai Sejahtera Line (TSL), perusahaan pelayaran tugboat dan ponton di Samarinda. Berdiri 2023, berafiliasi dengan PT Bunga Teratai, PT Syukur Bersaudara, dan PT Tata Armada.

Stack: Vite + React + TypeScript + Tailwind CSS v4 untuk halaman publik dan admin. Backend Node + Express + TypeScript, database SQLite memakai `node:sqlite` bawaan Node (tanpa kompilasi native) dengan adapter MySQL (`mysql2`). Halaman publik tetap tanpa form lamaran. Lamaran lowongan dikirim lewat tautan WhatsApp atau email dengan pesan terisi, tanpa upload CV dan tanpa penyimpanan data pelamar.

Arah visual: Arus. Palet mengikuti logo resmi PT TSL: Ghost white `#f8f8ff`, biru `#1f4e9c`, cyan `#00a3e0`, deep blue `#1c4f93` sampai `#0a2145` untuk section Layanan, heading Plus Jakarta Sans semibold, logo resmi di navbar dan footer, navbar pill mengambang yang mengecil saat scroll, ombak SVG tiga lapis yang bergerak mengikuti scroll, garis tarik cyan di tepi kanan, hero editorial dengan tiga lingkaran foto dan ghost `117°`. Detail di `docs/DESIGN.md`.

## Menjalankan

Butuh Node.js 22.13+ (disarankan Node 22 LTS atau Node 24).

```bash
cp .env.example .env    # isi ADMIN_EMAIL, ADMIN_PASSWORD, SESSION_SECRET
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
| `npm run og` | Render ulang `public/og-image.jpg` dengan playwright-core. Butuh dev server di port 5173. |
| `npm run qa` | Cek otomatis Playwright: section, anchor, modal Karir, API lowongan, admin, overflow, target sentuh. Butuh API dan Vite berjalan. |
| `npm run seed` | Isi 5 lowongan contoh realistis ke database untuk development/testing. Idempotent berdasarkan slug. Jangan jalankan di production tanpa persetujuan. |

`npm run qa` memakai `.env` untuk kredensial admin bila tersedia. Tanpa env admin, QA tetap mengecek halaman publik dan modal Karir. Chrome lokal default `C:/Program Files/Google/Chrome/Application/chrome.exe`, ubah lewat `CHROME_PATH` atau `BASE_URL`.

## Admin dan lowongan

- Halaman admin: `http://127.0.0.1:5173/admin` saat development, atau `https://domain-anda/admin` saat production.
- Login memakai `ADMIN_EMAIL` dan `ADMIN_PASSWORD` dari environment. Sesi disimpan di cookie HttpOnly yang ditandatangani `SESSION_SECRET`.
- Admin dapat menambah, mengedit, publish/unpublish, dan menghapus lowongan. Form tambah/edit muncul sebagai popup scrollable di atas daftar lowongan.
- `npm run seed` mengisi lima lowongan contoh: Nakhoda Tugboat, Kepala Kamar Mesin, Kru Tugboat, Staf Operasional Pelayaran, dan Staf Administrasi.
- Lowongan published tampil di section `#karir`. Popup daftar lowongan bisa di-scroll, lalu tombol Detail membuka detail lowongan dan tombol lamar via WhatsApp atau email.
- Database default: `data/tsl.sqlite`. File ini masuk `.gitignore`.

## Pindah ke MySQL di VPS

1. Buat database MySQL `tsl` dengan charset `utf8mb4`.
2. Ubah `.env`:

```env
DB_CLIENT=mysql
MYSQL_HOST=127.0.0.1
MYSQL_PORT=3306
MYSQL_USER=tsl
MYSQL_PASSWORD=ganti-password
MYSQL_DATABASE=tsl
```

3. Jalankan server. Tabel `jobs` dibuat otomatis dengan DDL MySQL yang sesuai. Driver dan query memakai antarmuka yang sama, jadi tidak perlu mengubah kode frontend atau API.
4. Saat production, set `NODE_ENV=production`, `PORT`, dan arahkan reverse proxy Nginx/Caddy ke port aplikasi. Cookie admin menjadi Secure sehingga situs wajib diakses lewat HTTPS.

## Struktur

```text
index.html, .env.example
package.json, vite.config.ts, tsconfig.json, tsconfig.server.json
public/
  logo-tsl.png, logo-tsl-mark.png
  images/                 hero-syukur-72.webp (Company Profile TSL), closing-1.webp, closing-3.webp, overview.webp, service-repair.webp, service-docking.webp (dari syukurbersaudara.id, lihat CREDITS.md)
  favicon.png, apple-touch-icon.png, icon-512.png, og-image.jpg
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
