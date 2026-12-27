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
  titleLead: 'Menuntun dari',
  titleAccent: 'Mahakam.',
  subtitle: 'Satu tugboat menuntun. Satu tongkang membawa. Ada muatan yang harus tiba di antara keduanya.',
  ctaPrimary: 'Ceritakan muatan Anda',
  ctaSecondary: 'Ikuti alurnya',
  ctaSecondaryHref: '#tentang',
  note: 'Tidak ada form di sini. Pilih kebutuhan di bagian kontak. Pesan WhatsApp langsung disiapkan untuk Anda.',
  photoAlt: 'Tugboat berlayar di perairan Indonesia',
  photoCaption: 'Ilustrasi suasana: tugboat dan tongkang, dokumentasi PT Syukur Bersaudara.',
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
  titleLead: 'Air tidak bisa diburu-buru.',
  titleAccent: 'Tapi bisa dibaca.',
  paragraphs: [
    'Kami bekerja dari Samarinda, di tepi Sungai Mahakam. PT Teratai Sejahtera Line mengoperasikan tugboat dan tongkang. Muatan berpindah dari sungai ke laut.',
    'Kami tidak mengelola armada yang panjang. Kami memilih satu set yang kami kenal baik. Set ini dirawat dalam ekosistem grup dan dipakai untuk kebutuhan yang jelas.',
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
  titleLead: 'Satu tugboat. Satu tongkang.',
  titleAccent: 'Satu tarikan.',
  paragraphs: [
    'Tugboat memberi tenaga. Tongkang memberi ruang. Kami tidak menyajikan daftar panjang kapal. Kekuatan kami ada pada satu set yang bekerja bersama.',
    'Satu set ini melayani pengangkutan dari sungai ke laut. Kapasitasnya cukup untuk kebutuhan industri, tanpa rantai koordinasi berlapis.',
  ],
  summaryLabel: 'Ringkasan armada',
  rows: [
    { label: 'Armada', value: '1 set', note: '1 tugboat dan 1 tongkang' },
    { label: 'Tenaga tarik', value: '2 x 829 HP', note: 'Mesin tugboat' },
    { label: 'Panjang tongkang', value: '300 ft', note: 'Sekitar 91,44 meter' },
    { label: 'Kapasitas angkut', value: '±7.500 MT*', note: 'Estimasi muatan tongkang' },
  ],
  note: '* Estimasi, menunggu ship particular resmi. Data teknis mengacu pada registry Ditkapel Kementerian Perhubungan.',
  ctaLabel: 'Tanya ketersediaan set',
} as const

export const services = {
  titleLead: 'Dua ritme,',
  titleAccent: 'satu tujuan.',
  intro:
    'Tidak semua muatan berangkat lewat cara yang sama. Ada yang datang berulang. Ada yang menunggu satu perjalanan. Kami menyesuaikan skema pada ritmenya.',
  note: 'Ketentuan akhir mengikuti kesepakatan charter.',
  items: [
    {
      no: '01',
      name: 'Time Charter',
      idName: 'Sewa waktu',
      description:
        'Muatan yang datang berulang butuh kepastian jangka panjang. Kapal menjadi bagian dari rencana operasi Anda selama periode yang disepakati.',
      points: [
        'Charterer menanggung bahan bakar dan biaya operasional harian.',
        'Pemilik menyediakan kapal, kru, dan perawatan.',
        'Cocok untuk pengangkutan berulang dalam jangka tertentu.',
      ],
      template: 'timeCharter',
      cta: 'Minta penawaran Time Charter',
    },
    {
      no: '02',
      name: 'Freight Charter',
      idName: 'Sewa muatan',
      description:
        'Rute perjalanan sudah jelas dan waktunya tidak bisa bergeser. Kami mengoperasikan set sesuai rencana pengiriman Anda.',
      points: [
        'Biaya dihitung berdasarkan muatan atau perjalanan yang disepakati.',
        'Pemilik menjalankan operasional kapal selama perjalanan tersebut.',
        'Cocok untuk pengiriman spot yang rute dan laycannya jelas.',
      ],
      template: 'freightCharter',
      cta: 'Minta penawaran Freight Charter',
    },
  ],
} as const

export const group = {
  titleLead: 'Yang menuntun.',
  titleAccent: 'Yang menjaga.',
  paragraphs: [
    'TSL adalah bagian dari Bunga Teratai Group. Grup yang sama menaungi PT Syukur Bersaudara. Galangan ini membangun, memperbaiki, dan merawat kapal di Samarinda sejak 2002.',
    'Satu pihak menuntun ke laut. Satu pihak menjaga kapal tetap layak berlayar. Armada TSL tumbuh di antara keduanya.',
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
  titleLead: 'Ada muatan yang menunggu',
  titleAccent: 'berangkat?',
  intro:
    'Ceritakan rencananya. Pilih kebutuhan yang paling dekat. Kami siapkan pesan WhatsApp berisi poin yang perlu dilengkapi. Anda tetap mengirimnya manual dari aplikasi WhatsApp.',
  selectLabel: 'Kebutuhan Anda',
  options: [
    {
      value: 'availability',
      label: 'Cek ketersediaan set',
      description:
        'Satu set tugboat dan tongkang. Cek posisi dan jadwal rencana pengangkutan Anda.',
      cta: 'Tanya ketersediaan via WhatsApp',
    },
    {
      value: 'timeCharter',
      label: 'Penawaran Time Charter',
      description: 'Sewa kapal untuk periode tertentu. Cocok untuk pengangkutan berulang.',
      cta: 'Minta penawaran Time Charter',
    },
    {
      value: 'freightCharter',
      label: 'Penawaran Freight Charter',
      description: 'Pengiriman pada rute dan laycan tertentu. Cocok untuk pengiriman spot.',
      cta: 'Minta penawaran Freight Charter',
    },
    {
      value: 'cargoDetails',
      label: 'Kirim detail muatan',
      description: 'Sudah punya detail muatan? Kirim langsung. Tim kami siapkan penawaran.',
      cta: 'Kirim detail muatan via WhatsApp',
    },
    {
      value: 'general',
      label: 'Belum yakin, tanya dulu',
      description: 'Ceritakan kebutuhan Anda. Kami bantu memilih skema yang paling sesuai.',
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
  note: 'Situs statis. Tanpa form, tanpa penyimpanan data pengunjung.',
  groupLinkLabel: 'Syukur Bersaudara',
} as const
