/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DBTable } from '../types';

export const dbTables: DBTable[] = [
  {
    name: 'users',
    description: 'Menyimpan autentikasi akun warga untuk akses aplikasi mobile ForAndSeek.',
    columns: [
      { name: 'id', type: 'VARCHAR(36)', constraints: 'PRIMARY KEY', description: 'UUID unik untuk user' },
      { name: 'nik', type: 'VARCHAR(16)', constraints: 'UNIQUE REFERENCES penduduk(nik)', description: 'Nomor Induk Kependudukan warga' },
      { name: 'email', type: 'VARCHAR(100)', constraints: 'UNIQUE', description: 'Alamat email aktif warga' },
      { name: 'password_hash', type: 'VARCHAR(255)', constraints: 'NOT NULL', description: 'Password terenkripsi (BCrypt/SCrypt)' },
      { name: 'fcm_token', type: 'VARCHAR(255)', constraints: 'NULL', description: 'Token Firebase Cloud Messaging untuk push notification' },
      { name: 'status_verifikasi', type: 'BOOLEAN', constraints: 'DEFAULT FALSE', description: 'Menandakan warga sudah diverifikasi oleh operator desa' },
      { name: 'created_at', type: 'TIMESTAMP', constraints: 'DEFAULT CURRENT_TIMESTAMP', description: 'Waktu registrasi akun' }
    ]
  },
  {
    name: 'penduduk',
    description: 'Master data kependudukan desa sesuai Permendagri No. 2/2017. Menjadi acuan validasi NIK.',
    columns: [
      { name: 'nik', type: 'VARCHAR(16)', constraints: 'PRIMARY KEY', description: 'Nomor Induk Kependudukan (16 digit)' },
      { name: 'no_kk', type: 'VARCHAR(16)', constraints: 'NOT NULL', description: 'Nomor Kartu Keluarga' },
      { name: 'nama_lengkap', type: 'VARCHAR(150)', constraints: 'NOT NULL', description: 'Nama lengkap warga berdasarkan KTP' },
      { name: 'tempat_lahir', type: 'VARCHAR(50)', constraints: 'NOT NULL', description: 'Tempat lahir' },
      { name: 'tanggal_lahir', type: 'DATE', constraints: 'NOT NULL', description: 'Tanggal lahir' },
      { name: 'jenis_kelamin', type: 'ENUM(\'L\', \'P\')', constraints: 'NOT NULL', description: 'Laki-laki atau Perempuan' },
      { name: 'alamat', type: 'TEXT', constraints: 'NOT NULL', description: 'Alamat domisili detail' },
      { name: 'rt', type: 'VARCHAR(3)', constraints: 'NOT NULL', description: 'Rukun Tetangga' },
      { name: 'rw', type: 'VARCHAR(3)', constraints: 'NOT NULL', description: 'Rukun Warga' },
      { name: 'dusun', type: 'VARCHAR(50)', constraints: 'NOT NULL', description: 'Nama Dusun/Lingkungan' },
      { name: 'agama', type: 'VARCHAR(20)', constraints: 'NOT NULL', description: 'Agama' },
      { name: 'status_kawin', type: 'VARCHAR(20)', constraints: 'NOT NULL', description: 'Status Pernikahan' },
      { name: 'pekerjaan', type: 'VARCHAR(100)', constraints: 'NOT NULL', description: 'Jenis Pekerjaan warga' },
      { name: 'pendidikan', type: 'VARCHAR(50)', constraints: 'NOT NULL', description: 'Pendidikan terakhir' }
    ]
  },
  {
    name: 'surat_layanan',
    description: 'Data permohonan surat administrasi online warga guna memangkas durasi pelayanan.',
    columns: [
      { name: 'id', type: 'VARCHAR(36)', constraints: 'PRIMARY KEY', description: 'UUID unik permohonan' },
      { name: 'nik_pemohon', type: 'VARCHAR(16)', constraints: 'REFERENCES penduduk(nik)', description: 'NIK warga yang memohon KTP/Surat' },
      { name: 'jenis_surat', type: 'VARCHAR(50)', constraints: 'NOT NULL', description: 'Contoh: SKU, SKD, SKTM, Surat Kematian' },
      { name: 'keperluan', type: 'TEXT', constraints: 'NOT NULL', description: 'Alasan mengajukan surat' },
      { name: 'data_tambahan', type: 'JSONB', constraints: 'NULL', description: 'Informasi tambahan dinamis sesuai jenis surat (dalam format key-value JSON)' },
      { name: 'dokumen_lampiran', type: 'JSONB', constraints: 'NULL', description: 'Daftar URL file lampiran (KTP, KK pendukung) di Object Storage' },
      { name: 'status', type: 'ENUM(\'Diajukan\', \'Verifikasi\', \'Diproses\', \'Selesai\')', constraints: 'DEFAULT \'Diajukan\'', description: 'Status alur penyelesaian surat' },
      { name: 'catatan_petugash', type: 'TEXT', constraints: 'NULL', description: 'Pesan penolakan atau catatan dari operator desa jika tidak valid' },
      { name: 'nomor_surat', type: 'VARCHAR(100)', constraints: 'NULL', description: 'Nomor surat resmi yang sudah ditandatangani basah/TTE' },
      { name: 'tanggal_pengajuan', type: 'TIMESTAMP', constraints: 'DEFAULT CURRENT_TIMESTAMP', description: 'Waktu pengajuan surat' },
      { name: 'tanggal_proses', type: 'TIMESTAMP', constraints: 'NULL', description: 'Waktu permohonan mulai diproses' }
    ]
  },
  {
    name: 'e_aduan',
    description: 'Laporan aduan, masukan, dan aspirasi kependudukan sesuai UU Desa Pasal 86.',
    columns: [
      { name: 'id', type: 'VARCHAR(36)', constraints: 'PRIMARY KEY', description: 'UUID unik aduan' },
      { name: 'nik_pelapor', type: 'VARCHAR(16)', constraints: 'REFERENCES penduduk(nik)', description: 'NIK warga pelapor' },
      { name: 'judul', type: 'VARCHAR(150)', constraints: 'NOT NULL', description: 'Judul aduan ringkas' },
      { name: 'kategori', type: 'VARCHAR(50)', constraints: 'NOT NULL', description: 'Kategori aduan (Infrastruktur, Sosial, Keamanan, dll)' },
      { name: 'deskripsi', type: 'TEXT', constraints: 'NOT NULL', description: 'Uraian detail masalah kronologis' },
      { name: 'foto_bukti', type: 'VARCHAR(255)', constraints: 'NULL', description: 'URL foto bukti kejadian di lapangan' },
      { name: 'status', type: 'ENUM(\'Diajukan\', \'Diproses\', \'Selesai\')', constraints: 'DEFAULT \'Diajukan\'', description: 'Status tindak lanjut aduan' },
      { name: 'tanggapan_desa', type: 'TEXT', constraints: 'NULL', description: 'Tanggapan resmi atau solusi dari Kepala Desa/Perangkat Desa' },
      { name: 'is_anonymous', type: 'BOOLEAN', constraints: 'DEFAULT FALSE', description: 'Menembunyikan nama asli warga dari halaman publik' },
      { name: 'upvotes', type: 'INT', constraints: 'DEFAULT 0', description: 'Jumlah dukungan/suka dari warga lain' },
      { name: 'created_at', type: 'TIMESTAMP', constraints: 'DEFAULT CURRENT_TIMESTAMP', description: 'Waktu pelaporan' }
    ]
  },
  {
    name: 'berita_pengumuman',
    description: 'Informasi pengumuman pembangunan, kegiatan posyandu, dan info pembangunan desa.',
    columns: [
      { name: 'id', type: 'VARCHAR(36)', constraints: 'PRIMARY KEY', description: 'UUID unik artikel' },
      { name: 'judul', type: 'VARCHAR(200)', constraints: 'NOT NULL', description: 'Judul berita atau pengumuman' },
      { name: 'kategori', type: 'VARCHAR(30)', constraints: 'NOT NULL', description: 'Pengumuman / Berita Pembangunan / Kegiatan' },
      { name: 'konten', type: 'TEXT', constraints: 'NOT NULL', description: 'Isi lengkap berita' },
      { name: 'gambar_headline', type: 'VARCHAR(255)', constraints: 'NULL', description: 'URL gambar utama berita' },
      { name: 'author_name', type: 'VARCHAR(100)', constraints: 'NOT NULL', description: 'Pembuat berita (Sekretaris/Operator Desa)' },
      { name: 'views_count', type: 'INT', constraints: 'DEFAULT 0', description: 'Jumlah pembaca' },
      { name: 'is_pinned', type: 'BOOLEAN', constraints: 'DEFAULT FALSE', description: 'Berita disematkan di paling atas' },
      { name: 'created_at', type: 'TIMESTAMP', constraints: 'DEFAULT CURRENT_TIMESTAMP', description: 'Waktu publikasi' }
    ]
  },
  {
    name: 'apbdes_transparansi',
    description: 'Data realisasi anggaran pendapatan dan belanja desa (APBDes) untuk keterbukaan informasi publik UU Pemda.',
    columns: [
      { name: 'id', type: 'VARCHAR(36)', constraints: 'PRIMARY KEY', description: 'UUID unik program' },
      { name: 'tahun_anggaran', type: 'INT', constraints: 'NOT NULL', description: 'Tahun anggaran, misal: 2026' },
      { name: 'kategori_program', type: 'VARCHAR(100)', constraints: 'NOT NULL', description: 'Pemerintahan / Pembangunan / Pembinaan / Pemberdayaan' },
      { name: 'nama_program', type: 'VARCHAR(200)', constraints: 'NOT NULL', description: 'Nama detail pekerjaan/program keuangan' },
      { name: 'anggaran_dialokasikan', type: 'DECIMAL(15,2)', constraints: 'NOT NULL', description: 'Jumlah anggaran rencana (Rp)' },
      { name: 'anggaran_terealisasi', type: 'DECIMAL(15,2)', constraints: 'NOT NULL', description: 'Jumlah realisasi serapan (Rp)' },
      { name: 'keterangan_status', type: 'VARCHAR(100)', constraints: 'DEFAULT \'Sedang Berjalan\'', description: 'Status pelaksanaan proyek' }
    ]
  },
  {
    name: 'umkm_katalog',
    description: 'Pusat promosi produk unggulan UMKM, kerajinan desa, dan pendongkrak ekonomi warga.',
    columns: [
      { name: 'id', type: 'VARCHAR(36)', constraints: 'PRIMARY KEY', description: 'UUID unik produk UMKM' },
      { name: 'nik_penjual', type: 'VARCHAR(16)', constraints: 'REFERENCES penduduk(nik)', description: 'NIK warga terdaftar pemilik UMKM' },
      { name: 'nama_usaha', type: 'VARCHAR(150)', constraints: 'NOT NULL', description: 'Nama unit usaha UMKM' },
      { name: 'nama_produk', type: 'VARCHAR(150)', constraints: 'NOT NULL', description: 'Nama produk barang/jasa' },
      { name: 'deskripsi', type: 'TEXT', constraints: 'NOT NULL', description: 'Deskripsi detail produk dan varian' },
      { name: 'harga', type: 'DECIMAL(12,2)', constraints: 'NOT NULL', description: 'Harga satuan produk (Rp)' },
      { name: 'kategori', type: 'VARCHAR(30)', constraints: 'NOT NULL', description: 'Makanan / Kerajinan / Pertanian / Jasa / Lainnya' },
      { name: 'url_foto', type: 'VARCHAR(255)', constraints: 'NULL', description: 'Link foto produk di storage' },
      { name: 'whatsapp_kontak', type: 'VARCHAR(20)', constraints: 'NOT NULL', description: 'Nomor kontak WA langsung penjual' },
      { name: 'is_unggulan', type: 'BOOLEAN', constraints: 'DEFAULT FALSE', description: 'Masuk jajaran produk unggulan desa' },
      { name: 'created_at', type: 'TIMESTAMP', constraints: 'DEFAULT CURRENT_TIMESTAMP-T', description: 'Tanggal rilis katalog' }
    ]
  },
  {
    name: 'bansos_info',
    description: 'Tipe bansos resmi (PKH, BPNT, BLT dll) dari pemerintah pusat untuk transparansi administrasi bansos.',
    columns: [
      { name: 'id', type: 'VARCHAR(36)', constraints: 'PRIMARY KEY', description: 'UUID unik bansos' },
      { name: 'nama_bansos', type: 'VARCHAR(100)', constraints: 'NOT NULL', description: 'Nama bansos (misal: BLT Dana Desa, PKH, BPNT)' },
      { name: 'sumber_dana', type: 'VARCHAR(100)', constraints: 'NOT NULL', description: 'Asal dana (APBN, APBD Provinsi, APBDes)' },
      { name: 'syarat_kriteria', type: 'TEXT', constraints: 'NOT NULL', description: 'Kriteria desimal/kualitatif kelayakan penerima' },
      { name: 'cara_pendaftaran', type: 'TEXT', constraints: 'NOT NULL', description: 'Petunjuk/proses pendaftaran bansos' },
      { name: 'status_aktif', type: 'BOOLEAN', constraints: 'DEFAULT TRUE', description: 'Menandakan bansos periode ini dibuka' }
    ]
  },
  {
    name: 'bansos_penerima',
    description: 'Transaksi data penduduk penerima Bansos guna meminimalisir penyelewengan di lapangan.',
    columns: [
      { name: 'id', type: 'VARCHAR(36)', constraints: 'PRIMARY KEY', description: 'UUID penerima bansos' },
      { name: 'nik_penerima', type: 'VARCHAR(16)', constraints: 'REFERENCES penduduk(nik)', description: 'NIK warga penerima' },
      { name: 'id_bansos', type: 'VARCHAR(36)', constraints: 'REFERENCES bansos_info(id)', description: 'ID Program Bansos referensi' },
      { name: 'status_verifikasi', type: 'ENUM(\'Diajukan\', \'Terverifikasi\', \'Ditolak\')', constraints: 'DEFAULT \'Diajukan\'', description: 'Status kualifikasi dari kantor desa' },
      { name: 'catatan_petugas', type: 'TEXT', constraints: 'NULL', description: 'Keterangan lolos/gagal validasi lapangan' },
      { name: 'tanggal_penerimaan', type: 'DATE', constraints: 'NULL', description: 'Waktu pencairan bantuan sosial' }
    ]
  },
  {
    name: 'donasi_program',
    description: 'Daftar penggalangan dana gotong royong warga desa untuk solidaritas sosial (pembangunan, musibah).',
    columns: [
      { name: 'id', type: 'VARCHAR(36)', constraints: 'PRIMARY KEY', description: 'UUID program donasi' },
      { name: 'judul_program', type: 'VARCHAR(150)', constraints: 'NOT NULL', description: 'Judul penggalangan donasi' },
      { name: 'deskripsi', type: 'TEXT', constraints: 'NOT NULL', description: 'Tujuan donasi dan rincian alokasi' },
      { name: 'target_dana', type: 'DECIMAL(15,2)', constraints: 'NOT NULL', description: 'Target dana yang ingin dihimpun (Rp)' },
      { name: 'dana_terkumpul', type: 'DECIMAL(15,2)', constraints: 'DEFAULT 0', description: 'Total dana berhasil dikumpulkan' },
      { name: 'kontak_koordinator', type: 'VARCHAR(50)', constraints: 'NOT NULL', description: 'Nama & No HP perwakilan panitia desa' },
      { name: 'status_aktif', type: 'BOOLEAN', constraints: 'DEFAULT TRUE', description: 'Apakah donasi masih menerima transaksi' },
      { name: 'created_at', type: 'TIMESTAMP', constraints: 'DEFAULT CURRENT_TIMESTAMP', description: 'Waktu program dibuka' }
    ]
  },
  {
    name: 'donasi_transaksi',
    description: 'Rekapitulasi riwayat kas masuk maupun realisasi kas keluar donasi secara terbuka & transparan.',
    columns: [
      { name: 'id', type: 'VARCHAR(36)', constraints: 'PRIMARY KEY', description: 'UUID pencatatan kas' },
      { name: 'program_id', type: 'VARCHAR(36)', constraints: 'REFERENCES donasi_program(id)', description: 'ID Program penggalangan' },
      { name: 'nik_donatur', type: 'VARCHAR(16)', constraints: 'NULL REFERENCES penduduk(nik)', description: 'NIK warga pemberi (NULL if hamba Allah)' },
      { name: 'nama_donatur', type: 'VARCHAR(100)', constraints: 'DEFAULT \'Hamba Allah\'', description: 'Nama donatur yang ditampilkan publik' },
      { name: 'tipe_transaksi', type: 'ENUM(\'Masuk\', \'Keluar\')', constraints: 'NOT NULL', description: 'Aliran kas: Masuk dari donatur atau Keluar untuk penyaluran' },
      { name: 'jumlah_dana', type: 'DECIMAL(15,2)', constraints: 'NOT NULL', description: 'Nominal dana transaksi (Rp)' },
      { name: 'keterangan', type: 'TEXT', constraints: 'NOT NULL', description: 'Keterangan donatur atau keperluan belanja realisasi' },
      { name: 'created_at', type: 'TIMESTAMP', constraints: 'DEFAULT CURRENT_TIMESTAMP', description: 'Waktu transaksi dilakukan' }
    ]
  },
  {
    name: 'bencana_alert',
    description: 'Early Warning System (EWS) desa untuk menyiarkan info darurat & bencana alam demi keselamatan warga.',
    columns: [
      { name: 'id', type: 'VARCHAR(36)', constraints: 'PRIMARY KEY', description: 'UUID notifikasi bencana' },
      { name: 'tipe_bencana', type: 'VARCHAR(50)', constraints: 'NOT NULL', description: 'Banjir / Longsor / Gempa / Kebakaran / Puting Beliung' },
      { name: 'status_siaga', type: 'ENUM(\'Aman\', \'Siaga\', \'Tanggap Darurat\')', constraints: 'NOT NULL', description: 'Level bahaya siaga' },
      { name: 'deskripsi_instruksi', type: 'TEXT', constraints: 'NOT NULL', description: 'Kronologis dan instruksi evakuasi aman' },
      { name: 'titik_evakuasi_peta', type: 'VARCHAR(255)', constraints: 'NOT NULL', description: 'Keterangan titik evakuasi terdekat' },
      { name: 'kontak_darurat_json', type: 'JSONB', constraints: 'NOT NULL', description: 'Nomor tim rescue instansi desa & BPBD' },
      { name: 'created_at', type: 'TIMESTAMP', constraints: 'DEFAULT CURRENT_TIMESTAMP', description: 'Waktu rilis peringatan' }
    ]
  },
  {
    name: 'voting_musyawarah',
    description: 'Modul digital jajak pendapat e-voting musyawarah mufakat program desa perwakilan kepala RT.',
    columns: [
      { name: 'id', type: 'VARCHAR(36)', constraints: 'PRIMARY KEY', description: 'UUID polling' },
      { name: 'topik_musyawarah', type: 'VARCHAR(200)', constraints: 'NOT NULL', description: 'Subjek pengambilan suara' },
      { name: 'deskripsi', type: 'TEXT', constraints: 'NOT NULL', description: 'Latar belakang musyawarah desa dilakukan' },
      { name: 'pilihan_opsi_json', type: 'JSONB', constraints: 'NOT NULL', description: 'Array pilihan jawaban, misal: ["Aset Tambah", "Batal"]' },
      { name: 'tanggal_mulai', type: 'TIMESTAMP', constraints: 'NOT NULL', description: 'Mulai sirkulasi voting' },
      { name: 'tanggal_selesai', type: 'TIMESTAMP', constraints: 'NOT NULL', description: 'Batas akhir pengumpulan suara' },
      { name: 'status_aktif', type: 'BOOLEAN', constraints: 'DEFAULT TRUE', description: 'Status sirkulasi' }
    ]
  },
  {
    name: 'voting_partisipasi',
    description: 'Catatan hak pilih warga. Menjaga integritas asas "One Citizen One Vote" berbasis NIK.',
    columns: [
      { name: 'id', type: 'VARCHAR(36)', constraints: 'PRIMARY KEY', description: 'UUID hak pilih masuk' },
      { name: 'voting_id', type: 'VARCHAR(36)', constraints: 'REFERENCES voting_musyawarah(id)', description: 'ID Referensi Musyawarah' },
      { name: 'nik_pemilih', type: 'VARCHAR(16)', constraints: 'REFERENCES penduduk(nik)', description: 'NIK warga pemilih sah' },
      { name: 'pilihan_opsi_terpilih', type: 'VARCHAR(100)', constraints: 'NOT NULL', description: 'Opsi yang dipilih oleh warga' },
      { name: 'created_at', type: 'TIMESTAMP', constraints: 'DEFAULT CURRENT_TIMESTAMP', description: 'Waktu submit suara' }
    ]
  },
  {
    name: 'elearning_modul',
    description: 'Kelas belajar mandiri pertanian, kesehatan balita stunting, dan pelatihan kerajinan bansos.',
    columns: [
      { name: 'id', type: 'VARCHAR(36)', constraints: 'PRIMARY KEY', description: 'UUID materi e-learning' },
      { name: 'judul_materi', type: 'VARCHAR(200)', constraints: 'NOT NULL', description: 'Nama program kursus / materi' },
      { name: 'kategori', type: 'VARCHAR(50)', constraints: 'NOT NULL', description: 'Kategori, misal: Pertanian Terpadu, Ibu Sehat, Kerajinan' },
      { name: 'deskripsi', type: 'TEXT', constraints: 'NOT NULL', description: 'Ringkasan kompetensi materi' },
      { name: 'video_url', type: 'VARCHAR(255)', constraints: 'NULL', description: 'Tautan panduan video tutorial' },
      { name: 'materi_teks', type: 'TEXT', constraints: 'NOT NULL', description: 'Rangkuman artikel pembelajaran' },
      { name: 'quiz_questions_json', type: 'JSONB', constraints: 'NULL', description: 'Kumpulan pertanyaan kuis interaktif' },
      { name: 'reward_points', type: 'INT', constraints: 'DEFAULT 10', description: 'Poin didapatkan jika lulus kuis' }
    ]
  },
  {
    name: 'arsip_perdes',
    description: 'Dokumen digital hukum desa (Perdes & Keputusan Kades) berdasarkan asas keterbukaan hukum.',
    columns: [
      { name: 'id', type: 'VARCHAR(36)', constraints: 'PRIMARY KEY', description: 'UUID arsip' },
      { name: 'nomor_dokumen', type: 'VARCHAR(100)', constraints: 'NOT NULL', description: 'No Perdes atau No SK' },
      { name: 'tahun_terbit', type: 'INT', constraints: 'NOT NULL', description: 'Tahun terbit berkas publik' },
      { name: 'judul', type: 'VARCHAR(255)', constraints: 'NOT NULL', description: 'Nama regulasi / arsip resmi' },
      { name: 'kategori_arsip', type: 'ENUM(\'Perdes\', \'SK Kades\', \'Laporan Pertanggungjawaban\', \'Lainnya\')', constraints: 'NOT NULL', description: 'Format kategori arsip' },
      { name: 'file_url', type: 'VARCHAR(255)', constraints: 'NOT NULL', description: 'Tautan unduhan PDF dokumen legal' },
      { name: 'created_at', type: 'TIMESTAMP', constraints: 'DEFAULT CURRENT_TIMESTAMP', description: 'Waktu penginputan arsip' }
    ]
  }
];

export const dbRelations = `
-- HUBUNGAN ANTAR TABEL (ENTITY-RELATIONSHIP)
-- -------------------------------------------------------------
-- 1. penduduk (nik)  --->  1:N  --->  users (nik)
--    Menghubungkan akun aplikasi mobile dengan data KTP Kependudukan resmi desa.
-- 
-- 2. penduduk (nik)  --->  1:N  --->  surat_layanan (nik_pemohon)
--    Setiap pengajuan surat elektronik harus berasal dari NIK penduduk yang terdaftar.
--
-- 3. penduduk (nik)  --->  1:N  --->  e_aduan (nik_pelapor)
--    Setiap aduan/aspirasi divalidasi ke NIK pelapor asli demi kredibilitas data aduan.
--
-- 4. penduduk (nik)  --->  1:N  --->  umkm_katalog (nik_penjual)
--    Katalog UMKM divalidasi sah merupakan kepemilikan warga legal daerah terkait.
--
-- 5. penduduk (nik)  --->  1:N  --->  bansos_penerima (nik_penerima)
--    Verifikasi bansos nasional (PKH, BLT) berbasis identitas tunggal NIK kependudukan.
--
-- 6. bansos_info (id) ---> 1:N ---> bansos_penerima (id_bansos)
--    Penerima dikaitkan program bantuan spesifik untuk audit penyaluran.
--
-- 7. donasi_program (id) ---> 1:N ---> donasi_transaksi (program_id)
--    Mencatat sirkulasi uang donasi masuk/keluar pada program gotong-royong desa.
--
-- 8. voting_musyawarah (id) ---> 1:N ---> voting_partisipasi (voting_id)
--    Rekapitulasi perwakilan hak jajak pendapat e-voting musyawarah mufakat.
--
-- 9. voting_partisipasi (voting_id, nik_pemilih) ---> UNIQUE INDEX
--    Mencegah pemilih melakukan pencoblosan atau submit suara lebih dari 1 kali.
`;

export const mermaidErd = `erDiagram
    penduduk {
        VARCHAR_16 nik PK
        VARCHAR_16 no_kk
        VARCHAR_150 nama_lengkap
        VARCHAR_50 tempat_lahir
        DATE tanggal_lahir
        ENUM_L_P jenis_kelamin
        TEXT alamat
        VARCHAR_3 rt
        VARCHAR_3 rw
        VARCHAR_50 dusun
        VARCHAR_20 agama
        VARCHAR_20 status_kawin
        VARCHAR_100 pekerjaan
        VARCHAR_50 pendidikan
    }

    users {
        VARCHAR_36 id PK
        VARCHAR_16 nik FK
        VARCHAR_100 email
        VARCHAR_255 password_hash
        VARCHAR_255 fcm_token
        BOOLEAN status_verifikasi
        TIMESTAMP created_at
    }

    surat_layanan {
        VARCHAR_36 id PK
        VARCHAR_16 nik_pemohon FK
        VARCHAR_50 jenis_surat
        TEXT keperluan
        JSONB data_tambahan
        JSONB dokumen_lampiran
        ENUM_status status
        TEXT catatan_petugas
        VARCHAR_100 nomor_surat
        TIMESTAMP tanggal_pengajuan
        TIMESTAMP tanggal_proses
    }

    e_aduan {
        VARCHAR_36 id PK
        VARCHAR_16 nik_pelapor FK
        VARCHAR_150 judul
        VARCHAR_50 kategori
        TEXT deskripsi
        VARCHAR_255 foto_bukti
        ENUM_status status
        TEXT tanggapan_desa
        BOOLEAN is_anonymous
        INT upvotes
        TIMESTAMP created_at
    }

    berita_pengumuman {
        VARCHAR_36 id PK
        VARCHAR_200 judul
        VARCHAR_30 kategori
        TEXT konten
        VARCHAR_255 gambar_headline
        VARCHAR_100 author_name
        INT views_count
        BOOLEAN is_pinned
        TIMESTAMP created_at
    }

    apbdes_transparansi {
        VARCHAR_36 id PK
        INT tahun_anggaran
        VARCHAR_100 kategori_program
        VARCHAR_200 nama_program
        DECIMAL anggaran_dialokasikan
        DECIMAL anggaran_terealisasi
        VARCHAR_100 keterangan_status
    }

    umkm_katalog {
        VARCHAR_36 id PK
        VARCHAR_16 nik_penjual FK
        VARCHAR_150 nama_usaha
        VARCHAR_150 nama_produk
        TEXT deskripsi
        DECIMAL harga
        VARCHAR_30 kategori
        VARCHAR_255 url_foto
        VARCHAR_20 whatsapp_kontak
        BOOLEAN is_unggulan
        TIMESTAMP created_at
    }

    bansos_info {
        VARCHAR_36 id PK
        VARCHAR_100 nama_bansos
        VARCHAR_100 sumber_dana
        TEXT syarat_kriteria
        TEXT cara_pendaftaran
        BOOLEAN status_aktif
    }

    bansos_penerima {
        VARCHAR_36 id PK
        VARCHAR_16 nik_penerima FK
        VARCHAR_36 id_bansos FK
        ENUM_status status_verifikasi
        TEXT catatan_petugas
        DATE tanggal_penerimaan
    }

    donasi_program {
        VARCHAR_36 id PK
        VARCHAR_150 judul_program
        TEXT deskripsi
        DECIMAL target_dana
        DECIMAL dana_terkumpul
        VARCHAR_50 kontak_koordinator
        BOOLEAN status_aktif
        TIMESTAMP created_at
    }

    donasi_transaksi {
        VARCHAR_36 id PK
        VARCHAR_36 program_id FK
        VARCHAR_16 nik_donatur FK
        VARCHAR_100 nama_donatur
        ENUM_tipe tipe_transaksi
        DECIMAL jumlah_dana
        TEXT keterangan
        TIMESTAMP created_at
    }

    bencana_alert {
        VARCHAR_36 id PK
        VARCHAR_50 tipe_bencana
        ENUM_status status_siaga
        TEXT deskripsi_instruksi
        VARCHAR_255 titik_evakuasi_peta
        JSONB kontak_darurat_json
        TIMESTAMP created_at
    }

    voting_musyawarah {
        VARCHAR_36 id PK
        VARCHAR_200 topik_musyawarah
        TEXT deskripsi
        JSONB pilihan_opsi_json
        TIMESTAMP tanggal_mulai
        TIMESTAMP tanggal_selesai
        BOOLEAN status_aktif
    }

    voting_partisipasi {
        VARCHAR_36 id PK
        VARCHAR_36 voting_id FK
        VARCHAR_16 nik_pemilih FK
        VARCHAR_100 pilihan_opsi_terpilih
        TIMESTAMP created_at
    }

    elearning_modul {
        VARCHAR_36 id PK
        VARCHAR_200 judul_materi
        VARCHAR_50 kategori
        TEXT deskripsi
        VARCHAR_255 video_url
        TEXT materi_teks
        JSONB quiz_questions_json
        INT reward_points
    }

    arsip_perdes {
        VARCHAR_36 id PK
        VARCHAR_100 nomor_dokumen
        INT tahun_terbit
        VARCHAR_255 judul
        ENUM_kategori kategori_arsip
        VARCHAR_255 file_url
        TIMESTAMP created_at
    }

    %% RELATIONSHIPS USING CARDINALITY MARKERS
    penduduk ||--o{ users : "registers_as_credential"
    penduduk ||--o{ surat_layanan : "submits_request"
    penduduk ||--o{ e_aduan : "reports_problem"
    penduduk ||--o{ umkm_katalog : "owns_merchant"
    penduduk ||--o{ bansos_penerima : "receives_subsidy"
    penduduk ||--o{ donasi_transaksi : "disburses_contributes"
    penduduk ||--o{ voting_partisipasi : "registers_ballot"

    bansos_info ||--o{ bansos_penerima : "allocates_program"
    donasi_program ||--o{ donasi_transaksi : "tracks_financials"
    voting_musyawarah ||--o{ voting_partisipasi : "collects_votes"
`;

