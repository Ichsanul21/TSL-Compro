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
  { label: 'Kontak', href: '#kontak', id: 'kontak' },
] as const

export const hero = {
  titleLead: 'Tugboat dan Tongkang',
  titleAccent: 'Samarinda.',
  subtitle:
    'PT Teratai Sejahtera Line memiliki dan mengoperasikan satu set tugboat dan ponton untuk angkutan batu bara. Kami melayani charter tugboat dan tongkang dari Samarinda, Kalimantan Timur.',
  ctaPrimary: 'Ceritakan muatan Anda',
  ctaSecondary: 'Ikuti alurnya',
  ctaSecondaryHref: '#tentang',
  photoAlt: 'Tugboat Syukur 72 menarik ponton di Sungai Mahakam',
  photoCaption: 'Tugboat Syukur 72 menarik ponton di Sungai Mahakam.',
  photoCredit: 'Foto: Company Profile PT Teratai Sejahtera Line',
  stats: [
    { value: '1 set', label: 'Tugboat + ponton' },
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
    'PT Teratai Sejahtera Line adalah perusahaan pelayaran di Samarinda, Kalimantan Timur. Didirikan pada 2023, kami berafiliasi dengan PT Bunga Teratai, PT Syukur Bersaudara, dan PT Tata Armada.',
    'Kami memiliki dan mengoperasikan satu set tugboat dan ponton untuk pengangkutan batu bara dari Sungai Mahakam. Armada ini didukung galangan kapal afiliasi PT Syukur Bersaudara.',
  ],
  facts: [
    { label: 'Bidang', value: 'Pelayaran tugboat dan tongkang' },
    { label: 'Berdiri', value: '2023' },
    { label: 'Basis', value: 'Samarinda, Kalimantan Timur' },
    { label: 'Afiliasi', value: 'PT Bunga Teratai, PT Syukur Bersaudara, PT Tata Armada' },
    { label: 'Armada', value: '1 set, 1 tugboat dan 1 ponton' },
    { label: 'Dokumen kapal', value: 'Diterbitkan Biro Klasifikasi Indonesia' },
  ],
  ctaLabel: 'Lihat kapabilitas kami',
  ctaHref: '#kapabilitas',
} as const

export const capability = {
  titleLead: 'Satu Set Tugboat dan Tongkang,',
  titleAccent: 'Satu Tarikan.',
  paragraphs: [
    'Tugboat memberi tenaga. Tongkang memberi ruang. Kami tidak menyajikan daftar panjang kapal. Kekuatan kami ada pada satu set tugboat dan ponton yang bekerja bersama.',
    'Satu set ini melayani pengangkutan batu bara dari sungai ke laut. Kapasitasnya cukup untuk kebutuhan industri, tanpa rantai koordinasi berlapis. Dokumen kapal diterbitkan oleh Biro Klasifikasi Indonesia.',
  ],
  summaryLabel: 'Ringkasan armada',
  rows: [
    { label: 'Armada', value: '1 set', note: '1 tugboat dan 1 ponton' },
    { label: 'Tenaga tarik', value: '2 x 829 HP', note: 'Mesin tugboat' },
    { label: 'Panjang ponton', value: '300 ft', note: 'Sekitar 91,44 meter' },
    { label: 'Kapasitas angkut', value: '±7.500 MT*', note: 'Estimasi muatan ponton' },
  ],
  note: '* Estimasi, menunggu ship particular resmi. Data teknis mengacu pada registry Ditkapel Kementerian Perhubungan.',
  ctaLabel: 'Tanya ketersediaan tugboat dan tongkang',
} as const

export const services = {
  titleLead: 'Dua Skema Charter,',
  titleAccent: 'Tugboat dan Tongkang.',
  intro:
    'Tidak semua muatan berangkat lewat cara yang sama. Ada yang datang berulang. Ada yang menunggu satu perjalanan. Kami menyediakan Time Charter dan Freight Charter untuk tugboat dan tongkang. Skema kami sesuaikan pada ritmenya.',
  planLabel: 'Rencana pengembangan usaha',
  planItems: [
    {
      label: 'Angkutan laut barang umum',
      points: ['Pengoperasian kapal sewa secara Freight Charter.', 'Penambahan armada kapal.'],
    },
    {
      label: 'Angkutan laut penumpang',
      points: ['Operator kapal sewa untuk penumpang.', 'Operator kapal milik untuk penumpang.'],
    },
  ],
  note: 'Ketentuan akhir charter mengikuti kesepakatan para pihak.',
  items: [
    {
      no: '01',
      name: 'Time Charter',
      idName: 'Sewa waktu',
      description:
        'Time Charter cocok untuk pengangkutan batu bara yang berulang dan butuh kepastian jangka panjang. Kapal menjadi bagian dari rencana operasi Anda selama periode yang disepakati.',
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
        'Cocok untuk pengiriman spot batu bara yang rute serta laycannya jelas.',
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
    'PT Teratai Sejahtera Line berafiliasi dengan PT Bunga Teratai, PT Syukur Bersaudara, dan PT Tata Armada. PT Bunga Teratai dan PT Tata Armada bergerak di bidang pelayaran. PT Syukur Bersaudara bergerak di bidang galangan kapal dan mendukung perawatan armada.',
    'Satu pihak menuntun ke laut. Satu pihak menjaga kapal tetap layak berlayar. Armada tugboat dan ponton TSL tumbuh di antara ketiganya.',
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
        'Satu set tugboat dan ponton. Cek posisi dan jadwal untuk rencana pengangkutan batu bara Anda.',
      cta: 'Tanya ketersediaan via WhatsApp',
    },
    {
      value: 'timeCharter',
      label: 'Penawaran Time Charter',
      description:
        'Sewa tugboat dan tongkang untuk periode tertentu. Cocok untuk pengangkutan batu bara berulang.',
      cta: 'Minta penawaran Time Charter',
    },
    {
      value: 'freightCharter',
      label: 'Penawaran Freight Charter',
      description: 'Charter tongkang untuk rute dan laycan tertentu. Cocok untuk pengiriman spot batu bara.',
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
  groupLinkLabel: 'Syukur Bersaudara',
  affiliationNote: 'Afiliasi: PT Bunga Teratai, PT Syukur Bersaudara, PT Tata Armada.',
} as const
