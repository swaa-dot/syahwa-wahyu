// Semua teks portofolio ada di file ini.
// Cari tanda "[" untuk menemukan bagian yang masih placeholder dan perlu kamu isi.

export const site = {
  name: "Syahwa Wahyu",
  role: "Software Engineer",
  title: "Syahwa Wahyu | Software Engineer",
  description:
    "Portofolio Syahwa Wahyu, software engineer yang membangun aplikasi Laravel dan PostgreSQL dengan antarmuka yang cepat dan responsif.",
  url: "https://namadomainkamu.com",
  email: "syahwawahyus@gmail.com",
  headline:
    "Syahwa Wahyu | Portofolio ",
  intro:
    "Saya Syahwa Wahyu, mahasiswa program studi Software Engineer di Institut Teknologi Sains dan Kesehatan RS dr Soepraoen Malang yang mengerjakan sistem pelaporan, platform, dan aplikasi kasir dengan Laravel dan PostgreSQL.",
  links: {
    github: "https://github.com/swaa-dot",
    linkedin: "https://www.linkedin.com/in/syahwa-wahyu-a81616330/",
    instagram: "https://www.instagram.com/syahwe33/",
    scholar: "https://scholar.google.com/citations?hl=id&user=gyEztYUAAAAJ",
    whatsapp: "https://wa.me/6281231973100",
  },
};

// Tautan yang tampil di section Kontak, berurutan.
export const contactLinks = [
  { key: "linkedin", label: "LinkedIn" },
  { key: "instagram", label: "Instagram" },
  { key: "scholar", label: "Google Scholar" },
];

export const navLinks = [
  { href: "#tentang", label: "Tentang" },
  { href: "#proyek", label: "Proyek" },
  { href: "#keahlian", label: "Keahlian" },
  { href: "#pengalaman", label: "Pengalaman" },
  { href: "#kontak", label: "Kontak" },
];

export const about = {
  paragraphs: [
    "Saya mengerjakan sisi backend dan frontend dalam satu alur: dari rancangan database di PostgreSQL, endpoint API, sampai tampilan yang dirender dengan Blade, Tailwind CSS, dan Alpine.js.",
    "Saya suka pekerjaan yang hasilnya langsung dipakai orang, misalnya dasbor untuk memantau mitra, ekspor laporan, atau struk kasir. Saya terbiasa menulis test dan koleksi Postman supaya fitur mudah diverifikasi.",
  ],
  facts: [
    { label: "Fokus", value: "Next.js dan PostgreSQL" },
    { label: "Frontend", value: "Blade, Tailwind CSS, Alpine.js, Vite" },
    { label: "Mobile", value: "Flutter" },
    { label: "Bahasa", value: "Indonesia, English A2 - Elementary" },
  ],
  // Angka yang ditampilkan sebagai "konstanta" dengan animasi hitung naik.
  constants: [
    { symbol: "IPK", value: 3.8, decimals: 1, unit: "/ 4.0", label: "Indeks prestasi kumulatif" },
    // Nilai "n" diisi otomatis dari jumlah proyek di About.js.
    { symbol: "n", value: 0, decimals: 0, unit: "proyek", label: "Proyek yang ditulis dengan STAR" },
    { symbol: "Δt", value: 6, decimals: 0, unit: "bulan", label: "Magang di Kreasi Bali Sasmita" },
    { symbol: "t₀", value: 2023, decimals: 0, unit: "", label: "Mulai kuliah Software Engineer" },
  ],
};

// Setiap proyek ditulis dengan pendekatan STAR:
// situation = konteks masalah, task = tanggung jawabmu,
// action = langkah yang kamu ambil (daftar), result = dampak terukur.
export const projects = [
  {
    slug: "blue-cycle-gas",
    title: "Blue Cycle Gas",
    status: "Selesai",
    summary:
      "Sistem pelaporan keberlanjutan dengan dasbor mitra dan ekspor laporan PDF.",
    stack: ["Laravel", "PostgreSQL", "Sanctum", "Blade", "Tailwind CSS", "Alpine.js"],
    links: { live: "", repo: "" },
    star: {
      situation:
        "Data keberlanjutan dari para mitra perlu dikumpulkan dan disajikan sebagai laporan, sementara pemantauan mitra dan status pesanan membutuhkan dasbor yang mudah dibaca. [Sesuaikan dengan konteks asli proyek.]",
      task:
        "Membangun API dan dasbor mitra, mengamankan autentikasi, serta menyediakan ekspor laporan yang bisa diuji.",
      action: [
        "Menyelesaikan kompatibilitas Laravel Sanctum dengan primary key UUID lewat model token kustom dan trait HasUuidApiTokens.",
        "Membuat endpoint pengaturan admin (profil dan ganti password) dengan trait ApiResponse agar format respons seragam.",
        "Membangun tabel mitra dengan paginasi, sortir, dan filter memakai komponen Blade x-filter-select yang bisa dipakai ulang.",
        "Menambahkan badge status pesanan berlabel bahasa Indonesia dan modal Lihat Semua dengan filter di sisi klien.",
        "Menyusun koleksi Postman untuk endpoint ekspor dan memperbaiki perbedaan SQLite dan PostgreSQL di feature test.",
      ],
      result:
        "Autentikasi berbasis UUID berjalan stabil, dasbor mitra dapat difilter dan diurutkan, dan endpoint ekspor punya test yang bisa dijalankan ulang.",
    },
  },
  {
    slug: "ecosky",
    title: "EcoSky",
    status: "Selesai",
    summary:
      "Platform ekonomi sirkular untuk pengelolaan minyak jelantah dan kemitraan hospitality di Bali.",
    stack: ["Laravel", "PostgreSQL", "dompdf", "Excel export", "WhatsApp Cloud API", "Alpine.js"],
    links: { live: "", repo: "" },
    star: {
      situation:
        "Platform membutuhkan laporan ESG dan karbon untuk mitra hospitality, serta jalur kontak yang cepat bagi calon mitra. [Sesuaikan dengan konteks asli proyek.]",
      task:
        "Membangun modul laporan dengan data master, menyediakan ekspor PDF dan Excel, dan menghubungkan CTA situs ke WhatsApp Business.",
      action: [
        "Membangun modul Reports Engine beserta endpoint Master Data API.",
        "Membuat ekspor laporan ESG dan karbon dalam PDF (dompdf) dan Excel (maatwebsite/excel).",
        "Mengintegrasikan WhatsApp Business Cloud API untuk alur CTA, dengan tombol WhatsApp mengambang berbasis Blade dan Alpine.js.",
        "Memperbaiki data terstruktur JSON-LD untuk SEO dan merapikan logika statistik bersama di controller.",
      ],
      result:
        "Mitra bisa mengunduh laporan ESG dan karbon dalam dua format, dan calon mitra bisa menghubungi tim lewat satu klik.",
    },
  },
  {
    slug: "pos-kasir",
    title: "Sistem kasir POS",
    status: "Sedang dikerjakan",
    summary:
      "Aplikasi kasir Laravel dan Flutter dengan alur uang muka (DP), pelunasan, dan edit pesanan.",
    stack: ["Laravel", "Flutter", "Blade", "ESC/POS"],
    links: { live: "", repo: "" },
    star: {
      situation:
        "Outlet menerima pesanan dengan uang muka dan perlu melunasi atau menambah item pada pesanan lama, lengkap dengan struk yang rapi. [Sesuaikan dengan konteks asli proyek.]",
      task:
        "Menyediakan struk DP di web dan mobile, mendukung mode pelunasan dan edit pesanan, serta mengatur fitur per outlet.",
      action: [
        "Membuat template struk DP di Blade dengan branding outlet, PPN, pembulatan, dan informasi revisi atau pelunasan.",
        "Menambahkan mode pelunasan dan mode tambah item ke pesanan lama pada layar POS Flutter, dengan konfigurasi pajak per outlet.",
        "Membawa struk DP ke aplikasi mobile dengan tampilan bergaya thermal agar sama dengan struk web.",
        "Merencanakan pencetakan lewat printer Bluetooth ESC/POS dan mengaktifkan fitur per outlet lewat feature flag.",
      ],
      result:
        "Alur DP, pelunasan, dan edit pesanan sudah tertangani dalam satu aplikasi, dan struk mobile mengikuti tampilan struk web. Pencetakan thermal masih dalam pengerjaan. [Tambahkan hasil terukur jika sudah dipakai di outlet.]",
    },
  },
  {
    slug: "kos-teduh",
    title: "Kos Teduh",
    status: "Selesai",
    kind: "Jurnal",
    summary:
      "Landing page sewa kos dengan kalkulator biaya yang langsung membuat pesan WhatsApp.",
    stack: ["Next.js", "React", "JavaScript", "CSS", "JSON-LD"],
    links: {
      live: "https://kos-template-nu.vercel.app",
      repo: "https://github.com/swaa-dot/kos-teduh",
    },
    star: {
      situation:
        "Calon penghuni kos biasanya bertanya harga, fasilitas, dan ketersediaan kamar satu per satu lewat chat, sehingga pemilik kos menjawab pertanyaan yang sama berulang kali. [Sesuaikan dengan konteks asli proyek.]",
      task:
        "Membuat landing page yang cepat dan mudah diubah, yang menampilkan kamar dan harga serta mengarahkan calon penghuni langsung ke WhatsApp dengan pesan yang sudah terisi.",
      action: [
        "Membangun situs dengan Next.js App Router tanpa library UI tambahan; semua section adalah Server Component.",
        "Membuat kalkulator biaya sewa (tipe kamar, lama sewa, potongan, deposit) yang menyusun pesan WhatsApp otomatis.",
        "Menambahkan tombol pesan di tiap kartu kamar dan tombol WhatsApp mengambang di layar mobile.",
        "Menyusun FAQ dengan elemen details bawaan HTML, tanpa JavaScript.",
        "Menambahkan data terstruktur JSON-LD LodgingBusiness untuk SEO lokal, dan memusatkan semua konten di satu file data.",
      ],
      result:
        "Situs sudah online di Vercel. Hanya menu mobile dan kalkulator yang memakai JavaScript klien, tanpa gambar atau script pihak ketiga. [Tambahkan angka, misalnya skor Lighthouse atau jumlah pesan masuk.]",
    },
  },
  {
    slug: "simple-web-weather",
    title: "Web Cuaca",
    status: "Selesai",
    kind: "Jurnal",
    summary:
      "Aplikasi cuaca berbasis OpenWeatherMap dengan pencarian kota dan deteksi lokasi otomatis.",
    stack: ["HTML", "CSS", "JavaScript", "OpenWeatherMap API", "Geolocation API"],
    links: { live: "", repo: "https://github.com/swaa-dot/simple-web-weather" },
    star: {
      situation:
        "Butuh aplikasi web ringan untuk melihat cuaca terkini, baik untuk lokasi sendiri maupun kota lain, tanpa framework. [Sesuaikan dengan konteks asli proyek.]",
      task:
        "Menghubungkan Geocoding API dan Current Weather API dari OpenWeatherMap ke antarmuka yang responsif.",
      action: [
        "Membuat pencarian berdasarkan nama kota lewat Geocoding API, dengan pilihan lokasi ketika ada beberapa hasil.",
        "Menambahkan deteksi lokasi otomatis memakai Geolocation API browser.",
        "Menampilkan suhu dalam Celsius, kelembapan, kecepatan angin, koordinat, dan ikon yang sesuai kode cuaca.",
        "Menangani status memuat dan pesan galat, serta menyusun tampilan responsif dengan CSS murni.",
      ],
      result:
        "Pengguna bisa melihat cuaca dari nama kota atau posisinya sendiri dalam satu halaman statis tanpa dependensi. [Tambahkan hasil terukur jika ada.]",
    },
  },
];

export const skills = [
  { group: "Backend", items: ["Express", "Laravel", "REST API", "Laravel Sanctum", "PostgreSQL"] },
  { group: "Frontend", items: ["Blade", "Tailwind CSS", "Alpine.js", "Vite", "JavaScript", "Next.js"] },
  { group: "Mobile", items: ["Flutter"] },
  { group: "Alat bantu", items: ["Git", "Postman", "Excel export", "Feature test"] },
];

export const experience = [
  {
    role: "Software Engineer magang",
    org: "Kreasi Bali Sasmita",
    period: "Januari 2026 sampai Juni 2026",
    points: [
      "Membangun fitur aplikasi Laravel dan PostgreSQL untuk sistem pelaporan.",
      "Menyusun antarmuka dengan Blade, Tailwind CSS, dan Alpine.js.",
      "Menulis feature test dan koleksi Postman untuk endpoint API.",
    ],
  },
];

export const education = [
  {
    role: "Program Studi Software Engineer",
    org: "Institut Teknologi Sains dan Kesehatan RS dr Soepraoen Malang",
    period: "2023 sampai sekarang",
    points: ["IPK: 3.8/4.0", "Organisasi: Himpunan Mahasiswa Informatika sebagai anggota divisi PDD"],
  },
];

// Playlist pemutar musik.
// - Lagu dengan `synth` disintesis langsung di browser (lib/synth.js): bebas hak cipta, tanpa file.
// - Untuk menambah lagu sendiri, taruh file di public/music/ lalu tambahkan
//   { title: "Judul", artist: "Nama", src: "/music/nama-file.mp3", license: "CC0" }.
//   Pakai hanya lagu berlisensi CC0 / domain publik, atau yang izinnya kamu punya.
export const music = [
  { title: "Orbit", artist: "SW/LAB synth", synth: "orbit", license: "Generatif · bebas hak cipta", note: "ambient · 68 bpm" },
  { title: "Resonansi", artist: "SW/LAB synth", synth: "resonansi", license: "Generatif · bebas hak cipta", note: "lo-fi · 82 bpm" },
  { title: "Entropi", artist: "SW/LAB synth", synth: "entropi", license: "Generatif · bebas hak cipta", note: "drone · 96 bpm" },
];