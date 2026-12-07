/* ==========================================================
   data.js — SEMUA ISI WEBSITE DIATUR DI SINI
   Ubah teks di bawah ini sesuai data Anda. Tidak perlu mengubah
   index.html atau main.js untuk mengganti isi.
   ========================================================== */

const PROFILE = {
  name: 'Cahya Wiguna',            // ← ganti dengan nama Anda
  initials: 'CW',                        // dipakai jika foto belum ada
  photo: 'foto-profil.jpg',       // ← taruh foto Anda dengan nama ini
  roles: ['Mahasiswa Sistem Informasi', 'System Analyst', 'Web Developer Pemula'],
  tagline: 'Saya tertarik pada analisis dan perancangan sistem, implementasi ERP, serta pengembangan website yang rapi dan mudah digunakan.',
  about: [
    'Saya adalah mahasiswa Sistem Informasi yang gemar mempelajari bagaimana teknologi dapat membantu proses bisnis berjalan lebih efisien.',
    'Selama kuliah, saya mengerjakan berbagai tugas dan proyek, mulai dari analisis kebutuhan sistem, implementasi ERP dengan Odoo, hingga audit sistem informasi menggunakan COBIT 2019.',
    'Saya terbiasa bekerja dalam tim, terbuka terhadap masukan, dan terus belajar hal baru, termasuk pengembangan website dengan HTML, CSS, JavaScript, dan Bootstrap.'
  ],
  info: [
    { label: 'Nama', value: 'Cahya Wiguna' },
    { label: 'Pendidikan', value: 'S1 Sistem Informasi' },
    { label: 'Minat', value: 'Analisis Sistem, ERP, Web' },
    { label: 'Lokasi', value: 'Indonesia' }
  ]
};

const SKILLS = {
  technical: [
    { name: 'HTML, CSS & JavaScript', level: 75 },
    { name: 'Bootstrap 5', level: 70 },
    { name: 'Analisis & Perancangan Sistem (UML)', level: 80 },
    { name: 'Odoo ERP', level: 65 },
    { name: 'Audit SI (COBIT 2019)', level: 60 },
    { name: 'Figma / FigJam', level: 60 }
  ],
  soft: ['Kerja Tim', 'Komunikasi', 'Manajemen Waktu', 'Pemecahan Masalah', 'Presentasi', 'Mudah Belajar']
};

const PROJECTS = [
  {
    id: 'travel',
    title: 'Sistem Informasi Travel',
    category: 'Analisis & Perancangan',
    emoji: '🧭',
    summary: 'Perancangan sistem pemesanan paket wisata online untuk dua peran: Pengguna dan Admin.',
    details: [
      'Menyusun 23 functional requirement beserta aktornya',
      'Membuat use case skenario untuk setiap requirement',
      'Merancang web navigation diagram (Login, Dashboard, menu Pengguna dan Admin)'
    ],
    tags: ['Requirement', 'Use Case', 'FigJam'],
    role: 'Tugas kuliah · Analis sistem',
    link: ''
  },
  {
    id: 'odoo',
    title: 'Implementasi ERP dengan Odoo',
    category: 'Implementasi Sistem',
    emoji: '🧾',
    summary: 'Simulasi modul Sales Odoo untuk studi kasus Toko Sinar Jaya, dari data master sampai laporan penjualan.',
    details: [
      'Mengimpor data produk dan pelanggan melalui fitur import',
      'Membuat penawaran, sales order, faktur, dan pembayaran',
      'Menampilkan laporan penjualan dengan total transaksi Rp5.350.000'
    ],
    tags: ['Odoo', 'ERP', 'Sales'],
    role: 'Tugas kuliah · Implementator',
    link: ''
  },
  {
    id: 'cobit',
    title: 'Audit Sistem Informasi dengan COBIT 2019',
    category: 'Audit & Tata Kelola',
    emoji: '🛡️',
    summary: 'Perencanaan audit sistem informasi pada PT Unilever Indonesia Tbk (produk Pepsodent) memakai COBIT 2019 Design Toolkit.',
    details: [
      'Menilai Design Factors DF1 sampai DF5',
      'Menentukan proses prioritas: BAI06, APO13, DSS06, dan MEA03',
      'Menyusun alasan penilaian berdasarkan karakteristik bisnis perusahaan'
    ],
    tags: ['COBIT 2019', 'Audit SI', 'Tata Kelola TI'],
    role: 'Tugas kelompok · Auditor',
    link: ''
  },
  {
    id: 'kasir',
    title: 'Aplikasi Kasir Sederhana',
    category: 'Pengembangan Web',
    emoji: '🛒',
    summary: 'Proyek fiktif: aplikasi kasir berbasis web untuk mencatat pembelian dan menghitung total belanja.',
    details: [
      'Menambah dan menghapus barang pada keranjang',
      'Menghitung subtotal, diskon, dan total otomatis dengan JavaScript',
      'Tampilan responsif untuk desktop dan ponsel'
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    role: 'Proyek fiktif · Pengembang',
    link: ''
  },
  {
    id: 'portofolio',
    title: 'Website Portofolio Pribadi',
    category: 'Pengembangan Web',
    emoji: '🌐',
    summary: 'Website yang sedang Anda lihat: menampilkan profil, kemampuan, proyek, dan kontak.',
    details: [
      'Dibangun dengan HTML, CSS, JavaScript, dan Bootstrap 5',
      'Responsif, memiliki mode terang dan gelap, serta filter proyek',
      'Seluruh isi diatur dari satu berkas data agar mudah diubah'
    ],
    tags: ['Bootstrap 5', 'Responsive', 'JavaScript'],
    role: 'Proyek pribadi · Pengembang',
    link: ''
  }
];

const CONTACT = {
  email: 'cahyawiguna@gmail.com',             // ← ganti
  phone: '+62 812-0000-0000',            // ← ganti
  whatsapp: 'https://wa.me/6281200000000',
  linkedin: 'https://www.linkedin.com/in/username',
  github: 'https://github.com/username'
};
