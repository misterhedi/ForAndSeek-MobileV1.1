/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RESTEndpoint, VillageNews, VillageSurat, VillageAduan, APBDesBudget } from '../types';

export const restEndpoints: RESTEndpoint[] = [
  {
    method: 'GET',
    path: '/api/berita',
    description: 'Mengambil daftar berita, pengumuman, dan agenda kegiatan desa teraktual.',
    complianceRule: 'UU Desa No. 6/2014 Pasal 86 (Akses Publik Informasi Desa)',
    responseBody: `[
  {
    "id": "brt-001",
    "judul": "Penyaluran BLT Dana Desa Tahap II Tahun Anggaran 2026",
    "kategori": "Pengumuman",
    "konten": "Dimohon kehadiran seluruh KPM untuk berkumpul di Aula Balai Desa pada pukul 08:30 WIB...",
    "gambar_headline": "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format",
    "author_name": "Siti Aminah (Sekretaris Desa)",
    "views_count": 142,
    "created_at": "2026-06-15 08:00:00"
  }
]`
  },
  {
    method: 'POST',
    path: '/api/surat',
    description: 'Mengajukan dokumen surat keterangan kependudukan (SKD, SKU, SKTM, dll) digital.',
    complianceRule: 'Permendagri No. 2/2017 tentang Administrasi Desa secara Elektronik',
    requestHeader: 'Content-Type: application/json\nAuthorization: Bearer <token_warga>',
    requestBody: `{
  "nik_pemohon": "3201041508930002",
  "jenis_surat": "Surat Keterangan Usaha (SKU)",
  "keperluan": "Mengajukan Kredit Usaha Rakyat (KUR) Bank BRI",
  "data_tambahan": {
    "nama_usaha": "Toko Kelontong Berkah",
    "alamat_usaha": "RT 02 / RW 04 Ds. Sukamaju"
  }
}`,
    responseBody: `{
  "success": true,
  "message": "Permohonan surat berhasil dibuat dan masuk antrean verifikasi.",
  "data": {
    "id": "srt-9923a-fba3",
    "nik_pemohon": "3201041508930002",
    "jenis_surat": "Surat Keterangan Usaha (SKU)",
    "keperluan": "Mengajukan Kredit Usaha Rakyat (KUR) Bank BRI",
    "status": "Diajukan",
    "nomor_surat": null,
    "catatan_petugas": null,
    "tanggal_pengajuan": "2026-06-17 12:00:00"
  }
}`
  },
  {
    method: 'GET',
    path: '/api/surat/riwayat/{nik}',
    description: 'Mengambil daftar riwayat permohonan surat warga tertentu berdasarkan NIK.',
    complianceRule: 'UU Desa No. 6/2014 & UU Keterbukaan Informasi Publik (KIP)',
    responseBody: `[
  {
    "id": "srt-cb23912",
    "nik_pemohon": "3201041508930002",
    "jenis_surat": "Surat Keterangan Domisili (SKD)",
    "keperluan": "Melamar pekerjaan baru",
    "status": "Siap Diambil",
    "nomor_surat": "474.1/204/DS.2026",
    "catatan_petugas": "Silahkan bawa KTP asli saat pengambilan fisik di Loket Balai Desa.",
    "tanggal_pengajuan": "2026-06-10 09:12:01"
  }
]`
  },
  {
    method: 'POST',
    path: '/api/aduan',
    description: 'Mengirimkan laporan aduan warga atau usulan pembangunan yang butuh tindak lanjut.',
    complianceRule: 'UUD 1945 Pasal 28 & UU Desa (Saluran Aspirasi & Pengaduan Warga)',
    requestHeader: 'Content-Type: application/json',
    requestBody: `{
  "judul": "Jalan Berlubang di Dekat Jembatan RT 03",
  "kategori": "Infrastruktur",
  "deskripsi": "Lubang sedalam 15cm membahayakan pengendara motor di malam hari.",
  "is_anonymous": false
}`,
    responseBody: `{
  "success": true,
  "message": "Aduan berhasil tercatat di sistem informasi desa.",
  "data": {
    "id": "adn-771d9-cb81",
    "nik_pelapor": "3201041508930002",
    "judul": "Jalan Berlubang di Dekat Jembatan RT 03",
    "kategori": "Infrastruktur",
    "deskripsi": "Lubang sedalam 15cm membahayakan pengendara motor di malam hari.",
    "status": "Diajukan",
    "tanggapan_desa": null,
    "upvotes": 0,
    "created_at": "2026-06-17 12:05:00"
  }
}`
  },
  {
    method: 'GET',
    path: '/api/aduan',
    description: 'Mendapatkan seluruh daftar aduan publik warga untuk transparansi desa.',
    complianceRule: 'Asas Transparansi & Akuntabilitas Dana Desa',
    responseBody: `[
  {
    "id": "adn-001",
    "nik_pelapor": "3201******0012",
    "judul": "Lampu Jalan RT 01 Padam Seminggu",
    "kategori": "Infrastruktur",
    "deskripsi": "Daerah pertigaan RT 01 sangat gelap dan rawan kriminalitas.",
    "status": "Selesai",
    "tanggapan_desa": "Tim teknis desa sudah mengganti bohlam merk Philips 40W di lokasi pada Rabu Sore.",
    "is_anonymous": true,
    "upvotes": 12,
    "created_at": "2026-06-12 19:30:00"
  }
]`
  }
];

export const initialNews: VillageNews[] = [
  {
    id: 'brt-1',
    title: 'Penyaluran Bantuan Langsung Tunai (BLT) Periode Juni 2026',
    category: 'Pengumuman',
    summary: 'Pemerintah Desa menyalurkan dana bantuan langsung tunai kepada 45 KPM terverifikasi.',
    content: 'Pemerintah Desa Sukasari menyalurkan dana Bantuan Langsung Tunai (BLT) sebesar Rp 300.000,- bagi Keluarga Penerima Manfaat (KPM) bulan Juni 2026. Penyaluran diselenggarakan di Aula Desa dengan protokol tertib. Warga wajib membawa KTP asli dan KK.',
    date: '15 June 2026',
    author: 'Siti Aminah (SekDes)',
    views: 184
  },
  {
    id: 'brt-2',
    title: 'Pembangunan Jembatan Gantung Dusun Mekar Selesai 100%',
    category: 'Kegiatan',
    summary: 'Akses transportasi warga Dusun Mekar kini kembali pulih dan aman dilalui kendaraan roda dua.',
    content: 'Hasil pembangunan jembatan gantung penghubung Dusun Mekar - Dusun Sari yang didanai Dana Desa Tahap I tahun 2026 akhirnya selesai dikerjakan secara swadaya. Kepala Desa meresmikan pemotongan pita didampingi Babinsa.',
    date: '12 June 2026',
    author: 'Ir. Ahmad Fauzi (Kades)',
    views: 312
  },
  {
    id: 'brt-3',
    title: 'Jadwal Posyandu Balita & Lansia Dusun Mawar Terintegrasi',
    category: 'Kesehatan',
    summary: 'Kegiatan penimbangan, imunisasi BCG/DPT, serta cek tensi lansia gratis diselenggarakan lusa.',
    content: 'Diberitahukan kepada seluruh ibu menyusui dan lansia di Dusun Mawar, kegiatan rutin bulanan Posyandu Terintegrasi akan dilaksanakan pada hari Rabu, 19 Juni 2026 di Balai Pertemuan RW 02. Tersedia PMT gizi sehat gratis.',
    date: '10 June 2026',
    author: 'Bidan Nengsih (Puskesmas)',
    views: 95
  },
  {
    id: 'brt-4',
    title: 'Pelatihan Budidaya Ikan Nila Kolam Terpal untuk Pemuda Karang Taruna',
    category: 'Ekonomi',
    summary: 'Meningkatkan ketahanan pangan dan ekonomi mandiri pemuda melalui peternakan mikro.',
    content: 'Dinas Perikanan bermitra dengan BUMDes Sukasari menggelar pelatihan intensif 3 hari mengenai sistem bioflok kolam terpal. Sebanyak 25 pemuda dibekali benih unggul gratis demi menekan angka pengangguran wilayah.',
    date: '05 June 2026',
    author: 'Budi Santoso (Ketua BUMDes)',
    views: 147
  }
];

export const initialSurat: VillageSurat[] = [
  {
    id: 'srt-1',
    nik: '3201041508930002',
    name: 'Yanto Subagio',
    type: 'Surat Keterangan Domisili (SKD)',
    purpose: 'Melamar pekerjaan di Pabrik Kimia Farma',
    submittedAt: '2026-06-12 09:15',
    status: 'Siap Diambil',
    noSurat: '474.1/204/DS.2026'
  },
  {
    id: 'srt-2',
    nik: '3201041508930002',
    name: 'Yanto Subagio',
    type: 'Surat Keterangan Usaha (SKU)',
    purpose: 'Mengajukan KUR Mikro Bank Mandiri',
    submittedAt: '2026-06-16 14:02',
    status: 'Diproses'
  }
];

export const initialAduan: VillageAduan[] = [
  {
    id: 'adn-1',
    title: 'Jalan Penghubung RT 04 Hancur Kena Longsor Kecil',
    category: 'Infrastruktur',
    description: 'Sisa longsoran tanah menutupi sebagian aspal jalan raya deket perbatasan. Tolong dibersihkan karena licin kalau hujan deras.',
    reporter: 'Suryatna RT 04',
    date: '2026-06-13',
    status: 'Selesai',
    authorNIK: '3201041508930002',
    upvotes: 24,
    officialResponse: 'Perangkat desa dibantu tim aparat gabungan TNI/Polri dan warga setempat telah bergotong royong mengevakuasi lumpur pada Minggu Pagi. Jalanan sudah bersih dan bisa dilalui normal.'
  },
  {
    id: 'adn-2',
    title: 'Tumpukan Sampah Liar di Pinggiran Sungai RW 03',
    category: 'Sosial',
    description: 'Banyak warga luar desa melempar kantong plastik sampah saat dini hari dari jembatan RW 03. Bau menyengat mengganggu ibadah masjid terdekat.',
    reporter: 'Fahrur Razi',
    date: '2026-06-15',
    status: 'Diproses',
    authorNIK: '3201111604920005',
    upvotes: 15,
    officialResponse: 'Desa sedang memasang plang peringatan di jembatan dan berkoordinasi dengan Linmas untuk melakukan ronda berkala di area tersebut.'
  },
  {
    id: 'adn-3',
    title: 'Suara Musik Bising Larut Malam dari Kosan Belakang Balai',
    category: 'Keamanan',
    description: 'Anak-anak penghuni kosan sering tertawa bising dan menyalakan speaker hingga jam 2 malam di hari kerja, warga terganggu istirahat.',
    reporter: 'Ibu Ratna',
    date: '2026-06-16',
    status: 'Diajukan',
    authorNIK: '3201041508930010',
    upvotes: 8
  }
];

export const apbdesBudgets: APBDesBudget[] = [
  { category: 'Pembangunan Jembatan & Jalan Desa', allocated: 450000000, realized: 450000000, percentage: 100, type: 'Infrastruktur' },
  { category: 'Insentif Guru PAUD, Kader Posyandu & PMT Gizi', allocated: 120000000, realized: 84000000, percentage: 70, type: 'Kesehatan' },
  { category: 'Pengadaan Motor Angkut Sampah BUMDes', allocated: 35000000, realized: 35000000, percentage: 100, type: 'Infrastruktur' },
  { category: 'Penyelenggaraan Ketahanan Pangan (Bioflok)', allocated: 75000000, realized: 52500000, percentage: 70, type: 'Pemberdayaan' },
  { category: 'Renovasi Kantor Balai Desa & Sistem Telekomunikasi', allocated: 80000000, realized: 80000000, percentage: 100, type: 'Pemerintahan' },
  { category: 'Pelatihan Keahlian Pemuda dan Digitalisasi SID', allocated: 45000000, realized: 15000000, percentage: 33.3, type: 'Pemberdayaan' }
];

export const residentStatistics = {
  total: 4852,
  male: 2480,
  female: 2372,
  ageGroups: [
    { range: '0 - 14 tahun (Anak)', count: 912 },
    { range: '15 - 64 tahun (Produktif)', count: 3240 },
    { range: '65+ tahun (Lansia)', count: 700 }
  ],
  occupations: [
    { field: 'Petani / Pekebun', count: 1823 },
    { field: 'Buruh Harian Lepas', count: 954 },
    { field: 'Wiraswasta / Dagang', count: 742 },
    { field: 'Karyawan Swasta', count: 680 },
    { field: 'PNS / TNI / Polri', count: 152 },
    { field: 'Belum/Tidak Bekerja', count: 501 }
  ]
};
