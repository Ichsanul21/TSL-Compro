import { openDatabase } from './db.js'
import { createJob, listAllJobs, updateJob, type JobInput } from './jobs.js'

try {
  process.loadEnvFile('.env')
} catch {
  // .env optional
}

const seedJobs: JobInput[] = [
  {
    slug: 'nakhoda-tugboat',
    title: 'Nakhoda Tugboat',
    department: 'Operasional',
    location: 'Samarinda, Kalimantan Timur',
    employmentType: 'Penuh waktu',
    description:
      'Bertanggung jawab atas pengoperasian tugboat selama kegiatan pengangkutan, termasuk keselamatan kru, muatan, dan kapal sesuai prosedur perusahaan.',
    responsibilities: [
      'Mengemudikan dan mengendalikan tugboat selama operasi pengangkutan.',
      'Menyusun rencana perjalanan dan memastikan kesiapan kapal sebelum berangkat.',
      'Memastikan keselamatan kru, kapal, dan muatan selama perjalanan.',
      'Berkoordinasi dengan tim operasional mengenai jadwal, rute, dan kebutuhan perjalanan.',
      'Melaporkan kondisi kapal dan kejadian selama perjalanan kepada perusahaan.',
    ],
    requirements: [
      'Memiliki pengalaman sebagai nakhoda tugboat minimal 3 tahun.',
      'Memahami navigasi Sungai Mahakam dan perairan di sekitarnya.',
      'Memiliki sertifikat kompetensi pelayaran yang masih berlaku.',
      'Bersedia ditempatkan di Samarinda dan mengikuti jadwal operasi kapal.',
      'Mampu bekerja sama dan berkomunikasi dengan baik.',
    ],
    closingDate: '2027-02-28',
    applyChannel: 'whatsapp',
    applyEmail: '',
    status: 'published',
  },
  {
    slug: 'kepala-kamar-mesin',
    title: 'Kepala Kamar Mesin',
    department: 'Operasional',
    location: 'Samarinda, Kalimantan Timur',
    employmentType: 'Penuh waktu',
    description:
      'Bertanggung jawab atas kelayakan dan perawatan mesin induk serta mesin bantu tugboat agar operasional berjalan aman dan lancar.',
    responsibilities: [
      'Memeriksa kondisi mesin sebelum dan sesudah operasi.',
      'Mengatur perawatan berkala mesin dan peralatan kapal.',
      'Menangani gangguan mesin selama kapal beroperasi.',
      'Mencatat pemakaian bahan bakar, pelumas, dan suku cadang.',
      'Melaporkan kebutuhan perbaikan kepada perusahaan.',
    ],
    requirements: [
      'Pendidikan minimal SMK atau D3 Teknik Mesin atau bidang terkait.',
      'Memiliki pengalaman menangani mesin tugboat minimal 3 tahun.',
      'Memahami sistem mesin induk dan mesin bantu kapal.',
      'Bersedia mengikuti jadwal operasi dan standby di kapal.',
      'Disiplin serta memperhatikan prosedur keselamatan kerja.',
    ],
    closingDate: '2027-02-28',
    applyChannel: 'whatsapp',
    applyEmail: '',
    status: 'published',
  },
  {
    slug: 'kru-tugboat',
    title: 'Kru Tugboat',
    department: 'Operasional',
    location: 'Samarinda, Kalimantan Timur',
    employmentType: 'Penuh waktu',
    description:
      'Membantu operasional harian tugboat di lapangan, termasuk penanganan tali, kebersihan dek, dan kebutuhan kerja sama kru selama perjalanan.',
    responsibilities: [
      'Membantu nakhoda dan kepala kamar mesin selama operasi kapal.',
      'Menangani tali tambat dan proses sandar kapal.',
      'Menjaga kebersihan dek dan area kerja kapal.',
      'Membantu memeriksa perlengkapan keselamatan kapal.',
      'Mengikuti arahan nakhoda selama perjalanan.',
    ],
    requirements: [
      'Pendidikan minimal SMA atau SMK.',
      'Memiliki pengalaman sebagai kru tugboat minimal 1 tahun.',
      'Memahami dasar keselamatan kerja di kapal.',
      'Sehat jasmani dan rohani.',
      'Bersedia ditempatkan di Samarinda.',
    ],
    closingDate: '2027-01-31',
    applyChannel: 'whatsapp',
    applyEmail: '',
    status: 'published',
  },
  {
    slug: 'staf-operasional-pelayaran',
    title: 'Staf Operasional Pelayaran',
    department: 'Operasional',
    location: 'Samarinda, Kalimantan Timur',
    employmentType: 'Penuh waktu',
    description:
      'Mengelola administrasi dan koordinasi operasional tugboat dan ponton, mulai dari jadwal perjalanan hingga kelengkapan dokumen kapal.',
    responsibilities: [
      'Mengatur jadwal operasional harian tugboat dan ponton.',
      'Menyiapkan dokumen perjalanan kapal.',
      'Berkoordinasi dengan nakhoda, kru, dan pelanggan selama proses pengangkutan.',
      'Memantau administrasi operasional dan membuat laporan berkala.',
      'Melaporkan kendala operasional kepada atasan.',
    ],
    requirements: [
      'Pendidikan minimal D3 atau S1 Administrasi, Manajemen, atau bidang terkait.',
      'Memiliki pengalaman minimal 2 tahun di administrasi operasional atau pelayaran.',
      'Teliti, komunikatif, dan mampu mengelola data operasional.',
      'Menguasai Microsoft Office.',
      'Bersedia ditempatkan di Samarinda.',
    ],
    closingDate: '2027-02-15',
    applyChannel: 'whatsapp',
    applyEmail: '',
    status: 'published',
  },
  {
    slug: 'staf-administrasi',
    title: 'Staf Administrasi',
    department: 'Administrasi',
    location: 'Samarinda, Kalimantan Timur',
    employmentType: 'Penuh waktu',
    description:
      'Mendukung pengelolaan dokumen perusahaan, administrasi keuangan operasional, dan korespondensi dengan unit internal maupun afiliasi.',
    responsibilities: [
      'Mengelola arsip dokumen perusahaan dan dokumen operasional.',
      'Membantu administrasi keuangan operasional.',
      'Menyiapkan korespondensi dan laporan administrasi.',
      'Berkoordinasi dengan unit internal dan perusahaan afiliasi.',
      'Menjaga kerahasiaan dokumen dan data perusahaan.',
    ],
    requirements: [
      'Pendidikan minimal D3 atau S1 Administrasi, Manajemen, atau bidang terkait.',
      'Memiliki pengalaman minimal 1 tahun di posisi administrasi.',
      'Teliti, rapi, dan mampu menjaga kerahasiaan data.',
      'Menguasai Microsoft Office dan pengelolaan arsip.',
      'Bersedia ditempatkan di Samarinda.',
    ],
    closingDate: '2027-02-15',
    applyChannel: 'whatsapp',
    applyEmail: '',
    status: 'published',
  },
]

const db = await openDatabase()
try {
  const existing = await listAllJobs(db)
  const bySlug = new Map(existing.map((job) => [job.slug, job]))
  let created = 0
  let updated = 0
  for (const job of seedJobs) {
    const current = bySlug.get(job.slug)
    if (current) {
      await updateJob(db, current.id, job)
      updated += 1
    } else {
      await createJob(db, job)
      created += 1
    }
  }
  console.log(`Seeder selesai: ${created} lowongan ditambahkan, ${updated} diperbarui.`)
} finally {
  await db.close()
}
