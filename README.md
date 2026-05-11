# SITTA Stock Management

Ananda Purnomo - 052714972 | Sistem Informasi Manajemen Stok Bahan Ajar untuk Universitas Terbuka (SITTA)

## 📋 Deskripsi Proyek

Aplikasi web front-end untuk manajemen pemesanan dan distribusi bahan ajar di lingkungan Universitas Terbuka. Dibangun sebagai implementasi fundamental HTML, CSS, dan JavaScript DOM untuk memenuhi Tugas Praktik Mata Kuliah Pengembangan Web.

## ✨ Fitur Utama

### 1. Halaman Login
- Autentikasi pengguna dengan email dan password
- Validasi form dengan alert error feedback
- Modal popup untuk "Lupa Password" dan "Daftar"

### 2. Dashboard
- Greeting dinamis berdasarkan waktu lokal (Pagi/Siang/Sore/Malam)
- Navigasi menu ke semua fitur utama

### 3. Informasi Stok Bahan Ajar
- Menampilkan data stok dari dummy data
- **Tambah data baru dengan upload gambar cover buku**
- **Preview gambar sebelum upload**
- **Klik gambar cover untuk memperbesar (image modal viewer)**
- Data dan gambar tersimpan di localStorage

### 4. Tracking Pengiriman
- Cari status Delivery Order (DO)
- Tampilkan detail pengiriman dan riwayat perjalanan
- Progress bar status pengiriman

### 5. Laporan & Analisis
- Dashboard statistik dengan cards
- Grafik batang (bar chart) stok per bahan ajar
- Grafik donut (doughnut) proporsi jenis bahan ajar
- Grafik pie status pengiriman DO
- Ekspor laporan ke CSV

## 🛠️ Teknologi yang Digunakan

| Teknologi | Fungsi |
|-----------|--------|
| HTML5 | Struktur halaman semantik |
| CSS3 | Styling dan layout responsif |
| JavaScript | Manipulasi DOM, logika interaktif |
| Chart.js | Visualisasi data grafik |
| Font Awesome | Ikon-ikon antarmuka |
| LocalStorage | Penyimpanan data dan gambar |

## 📁 Struktur Folder

```
sitta-stock-management/
│
├── index.html              # Halaman login
├── dashboard.html          # Halaman dashboard utama
├── stok.html               # Halaman manajemen stok
├── tracking.html           # Halaman tracking pengiriman
├── laporan.html            # Halaman laporan & analisis
│
├── css/
│   └── style.css           # Stylesheet utama
│
├── js/
│   ├── data.js             # Data dummy (pengguna, bahan ajar, tracking)
│   ├── auth.js             # Autentikasi & navigasi
│   ├── stok.js             # Manajemen stok & upload gambar
│   └── laporan-chart.js    # Grafik & visualisasi data
│
└── assets/
    └── img/                # Folder gambar cover buku
        ├── pengantar_komunikasi.jpg
        ├── manajemen_keuangan.jpg
        ├── kepemimpinan.jpg
        ├── mikrobiologi.jpg
        ├── paud_perkembangan.jpeg
        └── placeholder.jpg
```

## 🔐 Informasi Login (Dummy Data)

| Email | Password | Role |
|-------|----------|------|
| rina@ut.ac.id | rina123 | UPBJJ Jakarta |
| agus@ut.ac.id | agus123 | UPBJJ Makassar |
| siti@ut.ac.id | siti123 | Puslaba |
| doni@ut.ac.id | doni123 | Fakultas |
| admin@ut.ac.id | admin123 | Administrator |

## 🚀 Cara Menjalankan Aplikasi

### Langkah-langkah

1. **Clone repository**
   ```bash
   git clone https://github.com/username/sitta-stock-management.git
   cd sitta-stock-management
   ```

2. **Buka dengan Live Server**
   - Gunakan ekstensi Live Server di VS Code
   - Atau buka langsung file `index.html` di browser

3. **Login**
   - Masukkan email dan password dari tabel di atas
   - Klik tombol "Login"

4. **Eksplorasi Fitur**
   - Dashboard: Lihat menu utama dan greeting
   - Informasi Bahan Ajar: Kelola stok dan upload cover buku
   - Tracking Pengiriman: Cek status DO
   - Laporan: Lihat grafik dan ekspor data

## 💡 Fitur Unggulan

### Upload Gambar Cover Buku
- Pilih file gambar (JPG, PNG, WEBP)
- Preview gambar sebelum upload
- Gambar tersimpan di localStorage
- Klik gambar di tabel untuk memperbesar

### Penyimpanan Data Persisten
- Data bahan ajar baru tersimpan di localStorage
- Gambar cover juga tersimpan sebagai base64
- Data tetap ada meskipun halaman di-refresh

### Visualisasi Data Interaktif
- Grafik batang stok per jenis bahan ajar
- Grafik donut proporsi BMP vs lainnya
- Grafik pie status pengiriman DO

## 📚 Referensi

- [W3Schools - Modals](https://www.w3schools.com/howto/howto_css_modals.asp)
- [W3Schools - JavaScript Popups](https://www.w3schools.com/js/js_popup.asp)
- [Chart.js Documentation](https://www.chartjs.org/docs/latest/)
- [Font Awesome Icons](https://fontawesome.com/)

## 🙏 Kontribusi

Dikembangkan untuk memenuhi Tugas Praktik Mata Kuliah Pengembangan Website.

**Dibuat dengan ❤️ untuk Tugas Praktik SITTA**
```
