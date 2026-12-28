// Semua teks situs ada di file ini.
// Fakta armada resmi ada di docs/FLEET.md (Ditkapel Kemenhub). Situs hanya menampilkan ringkasan set.

export const company = {
  name: 'PT Teratai Sejahtera Line',
  shortName: 'TSL',
  group: 'Bunga Teratai Group',
  address: 'Jl. Mulawarman No. 23, Samarinda, Kalimantan Timur',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jl.+Mulawarman+No.+23+Samarinda',
  whatsapp: '6281258070694',
  email: '',
} as const

export const navigation = [
  { label: 'Tentang', href: '#tentang', id: 'tentang' },
  { label: 'Kapabilitas', href: '#kapabilitas', id: 'kapabilitas' },
  { label: 'Layanan', href: '#layanan', id: 'layanan' },
  { label: 'Grup', href: '#grup', id: 'grup' },
  { label: 'Kontak', href: '#kontak', id: 'kontak' },
] as const

export const hero = {
  titleLead: 'Tugboat dan Tongkang',
  titleAccent: 'Samarinda.',
  subtitle:
    'PT Teratai Sejahtera Line melayani charter tugboat dan tongkang untuk angkutan batu bara dan muatan curah dari Sungai Mahakam, Samarinda, Kalimantan Timur.',
  ctaPrimary: 'Ceritakan muatan Anda',
  ctaSecondary: 'Ikuti alurnya',
  ctaSecondaryHref: '#tentang',
  note: 'Tidak ada form di sini. Pilih kebutuhan charter di bagian kontak. Pesan WhatsApp disiapkan untuk Anda.',
  photoAlt: 'Tugboat dan tongkang untuk angkutan muatan curah di perairan Indonesia',
  photoCaption: 'Ilustrasi suasana: tugboat dan tongkang untuk angkutan batu bara dan muatan curah.',
  photoCredit: 'Foto: PT Syukur Bersaudara',
  stats: [
    { value: '1 set', label: 'Tugboat + tongkang' },
    { value: '2 x 829 HP', label: 'Tenaga tugboat' },
    { value: '300 ft', label: 'Panjang tongkang' },
    { value: '±7.500 MT*', label: 'Kapasitas angkut' },
  ],
  estimateNote: '* Estimasi, menunggu ship particular resmi.',
} as const

export const about = {
  titleLead: 'Pelayaran Tugboat dan Tongkang',
  titleAccent: 'di Tepi Mahakam.',
  paragraphs: [
    'PT Teratai Sejahtera Line adalah perusahaan pelayaran tugboat dan tongkang di Samarinda, Kalimantan Timur. Kami bekerja dari tepi Sungai Mahakam dan mengoperasikan kapal untuk memindahkan muatan dari sungai ke laut.',
    'Kami tidak mengelola armada yang panjang. Kami memilih satu set tugboat dan tongkang yang kami kenal baik. Set ini dirawat dalam ekosistem grup dan dipakai untuk kebutuhan pengangkutan yang jelas.',
  ],
  facts: [
    { label: 'Bidang', value: 'Pelayaran tugboat dan tongkang' },
    { label: 'Basis', value: 'Samarinda, Kalimantan Timur' },
    { label: 'Grup', value: 'Bunga Teratai Group' },
    { label: 'Armada', value: '1 set, 1 tugboat dan 1 tongkang' },
  ],
  ctaLabel: 'Lihat kapabilitas kami',
  ctaHref: '#kapabilitas',
} as const

export const capability = {
  titleLead: 'Satu Set Tugboat dan Tongkang,',
  titleAccent: 'Satu Tarikan.',
  paragraphs: [
    'Tugboat memberi tenaga. Tongkang memberi ruang. Kami tidak menyajikan daftar panjang kapal. Kekuatan kami ada pada satu set tugboat dan tongkang yang bekerja bersama.',
    'Satu set ini melayani pengangkutan batu bara dan muatan curah dari sungai ke laut. Kapasitasnya cukup untuk kebutuhan industri, tanpa rantai koordinasi berlapis.',
  ],
  summaryLabel: 'Ringkasan armada',
  rows: [
    { label: 'Armada', value: '1 set', note: '1 tugboat dan 1 tongkang' },
    { label: 'Tenaga tarik', value: '2 x 829 HP', note: 'Mesin tugboat' },
    { label: 'Panjang tongkang', value: '300 ft', note: 'Sekitar 91,44 meter' },
    { label: 'Kapasitas angkut', value: '±7.500 MT*', note: 'Estimasi muatan tongkang' },
  ],
  note: '* Estimasi, menunggu ship particular resmi. Data teknis mengacu pada registry Ditkapel Kementerian Perhubungan.',
  ctaLabel: 'Tanya ketersediaan tugboat dan tongkang',
} as const

export const services = {
  titleLead: 'Dua Skema Charter,',
  titleAccent: 'Tugboat dan Tongkang.',
  intro:
    'Tidak semua muatan berangkat lewat cara yang sama. Ada yang datang berulang. Ada yang menunggu satu perjalanan. Kami menyediakan Time Charter dan Freight Charter untuk tugboat dan tongkang. Skema kami sesuaikan pada ritmenya.',
  note: 'Ketentuan akhir charter mengikuti kesepakatan para pihak.',
  items: [
    {
      no: '01',
      name: 'Time Charter',
      idName: 'Sewa waktu',
      description:
        'Time Charter cocok untuk pengangkutan batu bara atau muatan curah yang berulang dan butuh kepastian jangka panjang. Kapal menjadi bagian dari rencana operasi Anda selama periode yang disepakati.',
      points: [
        'Charterer menanggung bahan bakar dan biaya operasional harian.',
        'Pemilik menyediakan kapal, kru, dan perawatan.',
        'Cocok untuk sewa tugboat dan tongkang dalam jangka tertentu.',
      ],
      template: 'timeCharter',
      cta: 'Minta penawaran Time Charter',
    },
    {
      no: '02',
      name: 'Freight Charter',
      idName: 'Sewa muatan',
      description:
        'Freight Charter dipakai untuk pengiriman satu perjalanan yang rutenya sudah jelas dan waktunya tidak bisa bergeser. Kami mengoperasikan set sesuai rencana pengiriman Anda.',
      points: [
        'Biaya dihitung berdasarkan muatan atau perjalanan yang disepakati.',
        'Pemilik menjalankan operasional kapal selama perjalanan tersebut.',
        'Cocok untuk pengiriman spot batu bara dan muatan curah yang rute serta laycannya jelas.',
      ],
      template: 'freightCharter',
      cta: 'Minta penawaran Freight Charter',
    },
  ],
} as const

export const group = {
  titleLead: 'Didukung Galangan Kapal',
  titleAccent: 'di Samarinda.',
  paragraphs: [
    'PT Teratai Sejahtera Line (TSL) adalah bagian dari Bunga Teratai Group. Grup yang sama menaungi PT Syukur Bersaudara, galangan kapal di Samarinda yang membangun, memperbaiki, dan merawat kapal sejak 2002.',
    'Satu pihak menuntun ke laut. Satu pihak menjaga kapal tetap layak berlayar. Armada tugboat dan tongkang TSL tumbuh di antara keduanya.',
  ],
  profile: [
    { label: 'Induk perusahaan', value: 'Bunga Teratai Group' },
    { label: 'Galangan grup', value: 'PT Syukur Bersaudara, sejak 2002' },
    { label: 'Basis operasi', value: 'Samarinda, Kalimantan Timur' },
  ],
  linkLabel: 'Lihat PT Syukur Bersaudara',
  linkHref: 'https://syukurbersaudara.id/',
} as const

export const waTemplates = {
  general:
    'Halo TSL, saya ingin menanyakan layanan tugboat dan tongkang.\nNama:\nPerusahaan:\nKebutuhan:',
  availability:
    'Halo TSL, saya ingin menanyakan ketersediaan set tugboat dan tongkang.\nNama:\nPerusahaan:\nJenis muatan:\nTonase:\nPelabuhan muat:\nPelabuhan bongkar:\nLaycan:',
  timeCharter:
    'Halo TSL, saya ingin meminta penawaran Time Charter.\nNama:\nPerusahaan:\nRencana penggunaan:\nDurasi:\nArea operasi:\nLaycan:',
  freightCharter:
    'Halo TSL, saya ingin meminta penawaran Freight Charter.\nNama:\nPerusahaan:\nJenis muatan:\nTonase:\nPelabuhan muat:\nPelabuhan bongkar:\nLaycan:',
  cargoDetails:
    'Halo TSL, berikut detail muatan kami.\nNama:\nPerusahaan:\nJenis muatan:\nTonase:\nPelabuhan muat:\nPelabuhan bongkar:\nLaycan:',
} as const

export type WaTemplateKey = keyof typeof waTemplates

export const contact = {
  titleLead: 'Butuh Charter Tugboat',
  titleAccent: 'dan Tongkang?',
  intro:
    'Ceritakan rencana pengiriman atau kebutuhan charter tugboat dan tongkang Anda. Pilih kebutuhan yang paling dekat. Kami siapkan pesan WhatsApp berisi poin yang perlu dilengkapi. Anda tetap mengirimnya manual dari aplikasi WhatsApp.',
  selectLabel: 'Kebutuhan Anda',
  options: [
    {
      value: 'availability',
      label: 'Cek ketersediaan set',
      description:
        'Satu set tugboat dan tongkang. Cek posisi dan jadwal untuk rencana pengangkutan batu bara atau muatan curah Anda.',
      cta: 'Tanya ketersediaan via WhatsApp',
    },
    {
      value: 'timeCharter',
      label: 'Penawaran Time Charter',
      description:
        'Sewa tugboat dan tongkang untuk periode tertentu. Cocok untuk pengangkutan batu bara dan muatan curah berulang.',
      cta: 'Minta penawaran Time Charter',
    },
    {
      value: 'freightCharter',
      label: 'Penawaran Freight Charter',
      description: 'Charter tongkang untuk rute dan laycan tertentu. Cocok untuk pengiriman spot batu bara atau muatan curah.',
      cta: 'Minta penawaran Freight Charter',
    },
    {
      value: 'cargoDetails',
      label: 'Kirim detail muatan',
      description:
        'Sudah punya detail muatan? Kirim jenis muatan, tonase, dan pelabuhan. Tim kami siapkan penawaran pengangkutan.',
      cta: 'Kirim detail muatan via WhatsApp',
    },
    {
      value: 'general',
      label: 'Belum yakin, tanya dulu',
      description:
        'Belum yakin pilih skema charter? Ceritakan kebutuhan Anda. Kami bantu memilih skema tugboat dan tongkang yang sesuai.',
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
  note: 'Pelayaran tugboat dan tongkang di Samarinda, Kalimantan Timur. Situs statis tanpa form dan tanpa penyimpanan data pengunjung.',
  groupLinkLabel: 'Syukur Bersaudara',
} as const
