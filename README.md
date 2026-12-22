# Jelajah — Platform Wisata Nusantara

Aplikasi web pemesanan dan eksplorasi aktivitas wisata Indonesia yang dibangun menggunakan **React (Vite)**, **Tailwind CSS**, dan **shadcn/ui** dengan tema desain *Warm Linen & Lagoon Pine*. Aplikasi ini terintegrasi dengan REST API Travel Bootcamp untuk autentikasi pengguna, katalog aktivitas, promo, kategori, serta keranjang belanja.

---

## Fitur Utama

### Sudah Terimplementasi
- **Autentikasi Pengguna**: Registrasi, login, dan logout dengan persistensi sesi (`token` & `user`) di `localStorage` sehingga status login tetap bertahan saat halaman di-*refresh*.
- **Eksplorasi Wisata**: Menampilkan *banners*, filter berdasarkan *categories*, promo spesial (dengan fitur salin kode promo), dan daftar *activities*.
- **Detail Aktivitas**: Halaman detail lengkap dengan pilihan jumlah peserta, estimasi total harga otomatis, dan tombol **Tambah ke Keranjang** yang dilengkapi validasi status login (*auth guard*) serta indikator *loading*.
- **Keranjang Dinamis (Global State)**: Manajemen keranjang terpusat menggunakan `CartContext` yang terhubung ke endpoint `/carts`, `/add-cart`, `/update-cart`, dan `/delete-cart`.
- **Navbar Interaktif**: Menampilkan status autentikasi (*Masuk / nama pengguna & Keluar*) serta *badge* `cartCount` yang otomatis berubah mengikuti total kuantitas item di keranjang.

### Rencana Pengembangan Berikutnya
- Halaman keranjang belanja (`Cart.jsx`) untuk menampilkan daftar item, mengubah kuantitas, menghapus item, dan melihat ringkasan total harga.
- Pembuatan `MainLayout.jsx` untuk membungkus struktur *layout* halaman secara konsisten.
- Integrasi *checkout* / transaksi dan penerapan kode promo.

---

## Tech Stack

- **Library UI**: React (Vite)
- **Styling**: Tailwind CSS
- **Komponen UI**: shadcn/ui & Lucide React (ikon)
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Notifikasi**: Sonner (Toast)
- **State Management**: React Context API (`AuthContext` & `CartContext`)

---

## Struktur Folder

```text
src/
├── components/
│   ├── ui/               # Komponen shadcn/ui (Button, Input, dll.)
│   └── Navbar.jsx        # Navigasi utama, status login, dan badge cartCount
├── context/
│   ├── AuthContext.jsx   # State global autentikasi & persistensi localStorage
│   └── CartContext.jsx   # State global keranjang & sinkronisasi cartCount
├── pages/
│   ├── Home.jsx          # Halaman utama (banner, kategori, promo, aktivitas)
│   ├── ActivityDetail.jsx# Halaman detail aktivitas & tambah ke keranjang
│   ├── Login.jsx         # Halaman masuk akun
│   └── Register.jsx      # Halaman daftar akun baru
├── services/
│   ├── authService.js    # Integrasi API autentikasi
│   ├── cartService.js    # Integrasi API keranjang
│   └── travelService.js  # Integrasi API banners, categories, promos, activities
├── App.jsx               # Konfigurasi routing aplikasi
├── main.jsx              # Entry point (AuthProvider & CartProvider)
└── index.css             # Konfigurasi style global & Tailwind CSS