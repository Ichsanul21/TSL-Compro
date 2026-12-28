# FLEET.md: Data Armada TSL

Sumber utama: Direktorat Perkapalan dan Kepelautan, Kementerian Perhubungan RI.
Pencarian: https://kapal.dephub.go.id/ditkapel_service/data_kapal
Diakses: 27 Desember 2026.
Pemilik tercatat untuk kedua kapal: PT. TERATAI SEJAHTERA LINE, Jalan Mulawarman Nomor 23, Kota Samarinda.

Aturan: angka resmi boleh tampil apa adanya. Angka estimasi wajib memakai tanda `±` dan `*`. Jangan menambah angka dari sumber pihak ketiga.

Situs publik hanya menampilkan jenis armada dan kapasitas di section Kapabilitas: tugboat dan ponton, tenaga 2 x 829 HP, panjang ponton 300 ft, kapasitas `±7.500 MT*`. Nama kapal dan rincian per kapal di bawah ini untuk internal dan dokumen, tidak ditampilkan di UI.

## 1. TB Syukur 72 (resmi)

| Field | Nilai | Tampil di situs |
| --- | --- | --- |
| Nama | TB SYUKUR 72 | Ya, "TB Syukur 72" |
| Jenis | Tug Boat, baja | Ya |
| Pemilik | PT. TERATAI SEJAHTERA LINE | Ya |
| Tahun pembuatan | 2022 | Ya |
| Tempat pembuatan | Samarinda | Ya |
| Bendera | Indonesia | Ya |
| Pelabuhan pendaftaran | Samarinda | Ya |
| IMO | 1048889 | Ya, setelah dicek di sertifikat |
| Call sign | YDC6398 | Ya |
| LOA | 27,00 m | Ya |
| Panjang (L) | 25,58 m | Opsional |
| Lebar (B) | 8,10 m | Ya |
| Dalam (D) | 3,90 m | Ya, label "Depth moulded", bukan draft |
| GT | 232 | Ya |
| NT | 70 | Opsional |
| Mesin utama | 2x Yanmar 829 HP @1900 rpm, tipe 6AYM-WET x WAF374 | Ya |
| Total tenaga | 2 x 829 HP (1.658 HP) | Ya |
| Jumlah propeller | 2 | Opsional |
| Jumlah geladak | 2 | Tidak perlu |
| Tanda pendaftaran | 2023 IIk No. 381/L | Tidak perlu |
| Surat ukur | 7338/IIk, 29 Januari 2024 | Tidak perlu |
| Bahan | Baja | Ya |
| Draft | Tidak ada | Jangan tampil, estimasi bila mendesak |
| Bollard pull | Tidak ada | Estimasi, lihat bagian 3 |
| Kelas | Kosong di registry | Jangan klaim BKI |

## 2. BG Syukur 79 (resmi)

| Field | Nilai | Tampil di situs |
| --- | --- | --- |
| Nama | SYUKUR 79 | Ya, "BG Syukur 79" |
| Jenis | Deck Barge, baja | Ya |
| Pemilik | PT. TERATAI SEJAHTERA LINE | Ya |
| Tahun pembuatan | 2023 | Ya |
| Tempat pembuatan | Batam | Ya |
| Bendera | Indonesia | Ya |
| Pelabuhan pendaftaran | Batam | Opsional |
| LOA | 91,44 m (300 ft) | Ya |
| Lebar (B) | 24,38 m (80 ft) | Ya |
| Dalam (D) | 5,49 m (18 ft) | Ya, label "Depth moulded" |
| Panjang (L) | 87,78 m | Opsional |
| GT | 3.160 | Ya |
| NT | 948 | Opsional |
| Mesin | Tidak ada, bukan self-propelled | Ya |
| Jumlah geladak | 1 | Opsional |
| Tanda pendaftaran | 2024 PPm No. 7607/L | Tidak perlu |
| Surat ukur | 364/PPm, 25 Maret 2024 | Tidak perlu |
| DWT | Tidak ada di registry | Estimasi, lihat bagian 3 |
| IMO | Tidak ada | Tidak perlu |
| Kelas | Kosong di registry | Jangan klaim BKI |

## 3. Estimasi untuk prototipe

Angka ini bukan data resmi. Hanya untuk mengisi tampilan prototipe. Ganti dengan ship particular resmi sebelum live, atau hapus.

| Kapal | Field | Estimasi | Dasar |
| --- | --- | --- | --- |
| TB Syukur 72 | Bollard pull | `±20 t*`, rentang kerja 18-22 t | Total 1.658 HP. Tug konvensional 2x800-850 HP umumnya 18-24 t. TB Syukur 63 (2x1.550 HP) tercatat 31 t di ship-broker.eu, rasio sekitar 10 t per 1.000 HP. |
| BG Syukur 79 | DWT | `±7.500 MT*` | Tongkang 300 ft x 80 ft x 18 ft di pasar Indonesia umumnya 7.500 MT. Ancara Logistics mencatat 7.500-7.559 MT untuk tongkang 300 ft. Pelayaran Oni mencatat 91,50 x 24,40 x 5,50 m = 7.500 MT. |
| TB Syukur 72 | Draft | Jangan tampil | Tidak ada dasar. Depth 3,90 m bukan draft. |
| BG Syukur 79 | Draft | Jangan tampil | Tidak ada dasar. Depth 5,49 m bukan draft. |
| Keduanya | Kelas | Jangan tampil | Registry kosong. |

Catatan kaki yang wajib tampil di UI untuk setiap angka estimasi:

> * Estimasi, menunggu ship particular resmi.

## 4. Data yang tidak boleh dipublikasikan

Field berikut ada di registry atau sumber pihak ketiga dan tidak untuk situs publik:

- `harga_kapal`: Rp 30.500.000.000,00 (BG Syukur 79)
- NPWP pemilik
- Nomor akta
- Nomor sertifikat dan surat ukur internal
- Data owner dari MagicPort/AIS untuk TB Syukur 72: IMO 9009815, MMSI 524288028, tahun 1990, DWT 2.414 t, GT 1.513, lebar 12,5 m, pemilik Marindo Sukses Bersama. Itu bukan kapal ini.
- Data MMSI 525001756, 525001781, 525001765 dari situs AIS berbeda-beda. Jangan pakai.

## 5. Data yang masih kosong

Minta ke klien sebelum live:

- Ship particular resmi TB Syukur 72 dan BG Syukur 79 (PDF).
- Sertifikat bollard pull TB Syukur 72.
- Sertifikat keselamatan, kelas, dan lambung timbul.
- DWT resmi, draft kosong dan bermuatan, deck load tongkang.
- Tahun dan galangan pembuatan untuk narasi.
- Foto kapal.
- Nomor WhatsApp, email, jam kerja operasional.
- Rute dan wilayah operasi yang dilayani.
- Status ketersediaan saat ini.

## 6. Template copy Ship Particulars

Judul halaman: `TB Syukur 72, Tugboat 2 x 829 HP`
Judul halaman: `BG Syukur 79, Deck Barge 300 ft`

Label baris:

```text
Tipe            Tugboat
Pemilik         PT Teratai Sejahtera Line
Tahun           2022
Galangan        Samarinda
Bendera         Indonesia
LOA             27,00 m
Lebar           8,10 m
Depth moulded   3,90 m
GT              232
Mesin           2 x Yanmar 829 HP @1900 rpm
Bollard pull    ±20 t*
```

```text
Tipe            Deck Barge
Pemilik         PT Teratai Sejahtera Line
Tahun           2023
Galangan        Batam
Bendera         Indonesia
LOA             91,44 m (300 ft)
Lebar           24,38 m (80 ft)
Depth moulded   5,49 m (18 ft)
GT              3.160
Kapasitas       ±7.500 MT*
Propulsi        Tidak ada (ditarik)
```

## 7. Template pesan WhatsApp

Template ini disimpan di `waTemplates` dalam `src/data/content.ts` dan dirakit oleh `src/lib/whatsapp.ts`.

Untuk TB Syukur 72 dan BG Syukur 79:

```text
Halo TSL, saya ingin menanyakan ketersediaan TB Syukur 72 + BG Syukur 79.
Nama:
Perusahaan:
Jenis muatan:
Tonase:
Pelabuhan muat:
Pelabuhan bongkar:
Laycan:
```

Satu field `status` di `src/data/content.ts`: `ask`, `available`, atau `on-charter`. Teks UI:

- `ask`: "Tanya ketersediaan" (default)
- `available`: "Tersedia untuk charter"
- `on-charter`: "Dalam kontrak"

Status tidak boleh dikarang. Default `ask` sampai klien mengonfirmasi. Jangan ubah ke `available` atau `on-charter` tanpa bukti dari klien.

## 8. Sumber

- Ditkapel Kemenhub, data kapal terdaftar, akses 27 Desember 2026.
- Ancara Logistics, Tongkang Batubara: https://ancaralogistics.co.id/services/barging
- Pelayaran Oni, Tongkang: https://www.pelayaran-oni.com/tongkang
- Ship-broker.eu, Technical Specification TB Syukur 63: https://www.ship-broker.eu/wp-content/uploads/2021/08/3100HP-TUG-Vessel-Specification-NL.pdf
- Syukur Bersaudara, alamat dan data grup: https://syukurbersaudara.id/
- Companyhouse, PT. Teratai Sejahtera Line (JL. MULAWARMAN NO.23, SAMARINDA, Active): https://companyhouse.id/teratai-sejahtera-line
- Tidak ditemukan foto publik TB Syukur 72 atau BG Syukur 79. Situs memakai dokumentasi PT Syukur Bersaudara dari `syukurbersaudara.id` dengan caption "Ilustrasi suasana" dan kredit "Foto: PT Syukur Bersaudara". Lihat `CREDITS.md`.
