// Semua teks situs ada di file ini.
// Fakta armada resmi ada di docs/FLEET.md (Ditkapel Kemenhub). Situs hanya menampilkan ringkasan set.

export const company = {
  name: 'PT Teratai Sejahtera Line',
  shortName: 'TSL',
  group: 'PT Bunga Teratai, PT Syukur Bersaudara, PT Tata Armada',
  address: 'Jl. Mulawarman No. 23 RT 04, Kelurahan Pelabuhan, Kecamatan Samarinda Kota, Samarinda, Kalimantan Timur',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jl.+Mulawarman+No.+23+Samarinda',
  whatsapp: '6281258070694',
  email: '',
} as const

export const navigation = [
  { label: 'Tentang', href: '#tentang', id: 'tentang' },
  { label: 'Kapabilitas', href: '#kapabilitas', id: 'kapabilitas' },
  { label: 'Layanan', href: '#layanan', id: 'layanan' },
  { label: 'Grup', href: '#grup', id: 'grup' },
  { label: 'Karir', href: '#karir', id: 'karir' },
  { label: 'Kontak', href: '#kontak', id: 'kontak' },
] as const

export const hero = {
  titleLead: 'Tugboat dan Tongkang',
  titleAccent: 'Samarinda.',
  subtitle:
    'PT Teratai Sejahtera Line adalah perusahaan pelayaran di Samarinda, Kalimantan Timur. Kami melayani charter tugboat dan tongkang serta mengoperasikan tugboat dan ponton untuk angkutan batu bara dari Sungai Mahakam.',
  ctaPrimary: 'Ceritakan muatan Anda',
  ctaSecondary: 'Tentang perusahaan',
  ctaSecondaryHref: '#tentang',
  photoAlt: 'Tugboat Syukur 72 menarik ponton di Sungai Mahakam',
  photoCaption: 'Tugboat Syukur 72 menarik ponton di Sungai Mahakam.',
  photoCredit: 'Foto: Company Profile PT Teratai Sejahtera Line',
  stats: [
    { value: '2 x 829 HP', label: 'Tenaga tugboat' },
    { value: '300 ft', label: 'Panjang ponton' },
    { value: '±7.500 MT*', label: 'Kapasitas angkut' },
  ],
  estimateNote: '* Estimasi, menunggu ship particular resmi.',
} as const

export const about = {
  titleLead: 'Pelayaran Tugboat dan Tongkang',
  titleAccent: 'di Tepi Mahakam.',
  paragraphs: [
    'PT Teratai Sejahtera Line adalah perusahaan pelayaran di Samarinda, Kalimantan Timur. Didirikan pada 2023 oleh pemilik yang berpengalaman di bidang pelayaran.',
    'Kami mengoperasikan tugboat dan ponton untuk pengangkutan batu bara dari Sungai Mahakam. Armada ini didukung galangan kapal afiliasi PT Syukur Bersaudara yang telah beroperasi sejak 2002.',
  ],
  facts: [
    { label: 'Bidang', value: 'Pelayaran tugboat dan tongkang' },
    { label: 'Berdiri', value: '2023' },
    { label: 'Basis', value: 'Samarinda, Kalimantan Timur' },
  ],
  ctaLabel: 'Lihat kapabilitas kami',
  ctaHref: '#kapabilitas',
} as const

export const capability = {
  titleLead: 'Tugboat dan Tongkang',
  titleAccent: 'untuk Angkutan Batu Bara.',
  paragraphs: [
    'PT Teratai Sejahtera Line mengoperasikan tugboat dan ponton untuk pengangkutan batu bara dari Sungai Mahakam ke laut. Tugboat menarik ponton, sedangkan ponton mengangkut muatan.',
    'Kami mengelola armada ini secara langsung. Seluruh kapal dilengkapi dokumen sesuai regulasi, dan dokumen kapal diterbitkan oleh Biro Klasifikasi Indonesia. Dokumen perusahaan juga telah dilengkapi, termasuk Sertifikat Standar OSS serta pernyataan K3L dan SPPL.',
  ],
  summaryLabel: 'Ringkasan kapasitas',
  rows: [
    { label: 'Tenaga tarik', value: '2 x 829 HP', note: 'Mesin tugboat' },
    { label: 'Panjang ponton', value: '300 ft', note: 'Sekitar 91,44 meter' },
    { label: 'Kapasitas angkut', value: '±7.500 MT*', note: 'Estimasi muatan ponton' },
  ],
  note: '* Estimasi, menunggu ship particular resmi. Data teknis mengacu pada registry Ditkapel Kementerian Perhubungan.',
  ctaLabel: 'Tanya ketersediaan tugboat dan tongkang',
} as const

export const services = {
  titleLead: 'Skema Charter',
  titleAccent: 'Tugboat dan Tongkang.',
  intro:
    'Kami melayani Time Charter dan Freight Charter untuk tugboat dan tongkang. Kedua skema tersedia untuk mendukung rencana pengangkutan batu bara Anda.',
  note: 'Ketentuan akhir charter mengikuti kesepakatan para pihak.',
  items: [
    {
      no: '01',
      name: 'Time Charter',
      idName: 'Sewa waktu',
      description:
        'Time Charter ditujukan untuk pengangkutan batu bara secara berulang yang membutuhkan kepastian jangka panjang. Kapal menjadi bagian dari rencana operasi Anda selama periode yang disepakati.',
      points: [
        'Charterer menanggung bahan bakar dan biaya operasional harian.',
        'Pemilik menyediakan kapal, kru, dan perawatan.',
        'Digunakan untuk sewa tugboat dan tongkang dalam jangka waktu tertentu.',
      ],
      template: 'timeCharter',
      cta: 'Minta penawaran Time Charter',
    },
    {
      no: '02',
      name: 'Freight Charter',
      idName: 'Sewa muatan',
      description:
        'Freight Charter digunakan untuk pengiriman satu perjalanan pada rute yang jelas dan jadwal yang telah ditetapkan. Kami mengoperasikan armada sesuai rencana pengiriman Anda.',
      points: [
        'Biaya dihitung berdasarkan muatan atau perjalanan yang disepakati.',
        'Pemilik menjalankan operasional kapal selama perjalanan tersebut.',
        'Digunakan untuk pengiriman spot batu bara pada rute dan laycan yang jelas.',
      ],
      template: 'freightCharter',
      cta: 'Minta penawaran Freight Charter',
    },
  ],
} as const

export const upcoming = {
  titleLead: 'Segera',
  titleAccent: 'Hadir.',
  intro:
    'Rencana pengembangan usaha PT Teratai Sejahtera Line mencakup perluasan layanan angkutan laut untuk barang umum dan penumpang.',
  groups: [
    {
      label: 'Angkutan laut barang umum',
      points: ['Pengoperasian kapal sewa secara Freight Charter.', 'Penambahan armada kapal.'],
    },
    {
      label: 'Angkutan laut penumpang',
      points: ['Operator kapal sewa untuk penumpang.', 'Operator kapal milik untuk penumpang.'],
    },
  ],
} as const

export const group = {
  titleLead: 'Didukung Galangan Kapal',
  titleAccent: 'di Samarinda.',
  paragraphs: [
    'PT Teratai Sejahtera Line merupakan bagian dari afiliasi PT Bunga Teratai, PT Syukur Bersaudara, dan PT Tata Armada. PT Bunga Teratai dan PT Tata Armada bergerak di bidang pelayaran, sedangkan PT Syukur Bersaudara bergerak di bidang galangan kapal sejak 2002.',
    'Afiliasi ini mendukung operasional tugboat dan ponton TSL, termasuk perawatan kapal di galangan kapal afiliasi.',
  ],
  profile: [
    { label: 'Afiliasi pelayaran', value: 'PT Bunga Teratai' },
    { label: 'Galangan kapal', value: 'PT Syukur Bersaudara, sejak 2002' },
    { label: 'Afiliasi pelayaran', value: 'PT Tata Armada Bersama' },
  ],
  linkLabel: 'Lihat PT Syukur Bersaudara',
  linkHref: 'https://syukurbersaudara.id/',
} as const

export const waTemplates = {
  general:
    'Halo TSL, saya ingin menanyakan layanan tugboat dan tongkang.\nNama:\nPerusahaan:\nKebutuhan:',
  availability:
    'Halo TSL, saya ingin menanyakan ketersediaan armada tugboat dan tongkang.\nNama:\nPerusahaan:\nJenis muatan:\nTonase:\nPelabuhan muat:\nPelabuhan bongkar:\nLaycan:',
  timeCharter:
    'Halo TSL, saya ingin meminta penawaran Time Charter.\nNama:\nPerusahaan:\nRencana penggunaan:\nDurasi:\nArea operasi:\nLaycan:',
  freightCharter:
    'Halo TSL, saya ingin meminta penawaran Freight Charter.\nNama:\nPerusahaan:\nJenis muatan:\nTonase:\nPelabuhan muat:\nPelabuhan bongkar:\nLaycan:',
  cargoDetails:
    'Halo TSL, berikut detail muatan kami.\nNama:\nPerusahaan:\nJenis muatan:\nTonase:\nPelabuhan muat:\nPelabuhan bongkar:\nLaycan:',
} as const

export type WaTemplateKey = keyof typeof waTemplates

export const careers = {
  titleLead: 'Karir di',
  titleAccent: 'PT Teratai Sejahtera Line.',
  intro:
    'PT Teratai Sejahtera Line membuka kesempatan bagi kandidat yang memiliki kompetensi sesuai kebutuhan posisi. Daftar lowongan yang tersedia dapat dilihat melalui tombol di bawah.',
  ctaLabel: 'Lihat lowongan',
  modalTitle: 'Daftar lowongan',
  modalEyebrow: 'Lowongan tersedia',
  detailEyebrow: 'Detail lowongan',
  empty: 'Belum ada lowongan tersedia.',
  loading: 'Memuat daftar lowongan...',
  loadError: 'Daftar lowongan belum dapat dimuat.',
  retryLabel: 'Coba lagi',
  backLabel: 'Kembali ke daftar',
  detailLabel: 'Detail',
  closeLabel: 'Tutup daftar lowongan',
  closingPrefix: 'Batas lamaran',
  applyLabel: 'Lamar sekarang',
  note: 'Lowongan diperbarui secara berkala. Lamaran dikirim melalui WhatsApp atau email yang tercantum pada detail lowongan.',
} as const

export const contact = {
  titleLead: 'Konsultasi Charter',
  titleAccent: 'Tugboat dan Tongkang.',
  intro:
    'Sampaikan rencana pengiriman atau kebutuhan charter tugboat dan tongkang Anda. Pilih jenis kebutuhan pada bagian ini, lalu WhatsApp akan menyiapkan pesan yang perlu dilengkapi. Anda tetap mengirim pesan secara manual melalui aplikasi WhatsApp.',
  selectLabel: 'Kebutuhan Anda',
  options: [
    {
      value: 'availability',
      label: 'Cek ketersediaan armada',
      description:
        'Tugboat dan ponton untuk pengangkutan batu bara. Cek posisi dan jadwal sesuai rencana pengangkutan Anda.',
      cta: 'Tanya ketersediaan via WhatsApp',
    },
    {
      value: 'timeCharter',
      label: 'Penawaran Time Charter',
      description:
        'Sewa tugboat dan tongkang untuk periode tertentu. Sesuai untuk pengangkutan batu bara secara berulang.',
      cta: 'Minta penawaran Time Charter',
    },
    {
      value: 'freightCharter',
      label: 'Penawaran Freight Charter',
      description: 'Charter tongkang untuk rute dan laycan tertentu. Sesuai untuk pengiriman spot batu bara.',
      cta: 'Minta penawaran Freight Charter',
    },
    {
      value: 'cargoDetails',
      label: 'Kirim detail muatan',
      description:
        'Kirim detail muatan, meliputi jenis muatan, tonase, dan pelabuhan. Tim kami akan menyiapkan penawaran pengangkutan.',
      cta: 'Kirim detail muatan via WhatsApp',
    },
    {
      value: 'general',
      label: 'Konsultasi kebutuhan lain',
      description:
        'Belum yakin memilih skema charter? Sampaikan kebutuhan Anda. Kami membantu memilih skema tugboat dan tongkang yang sesuai.',
      cta: 'Tanya via WhatsApp',
    },
  ],
  channels: {
    officeLabel: 'Kantor',
    mapsLabel: 'Buka di Google Maps',
    whatsappLabel: 'WhatsApp',
    emailLabel: 'Email',
  },
} as const

export const footer = {
  groupLinkLabel: 'Syukur Bersaudara',
  affiliationNote: 'Afiliasi: PT Bunga Teratai, PT Syukur Bersaudara, PT Tata Armada.',
} as const
