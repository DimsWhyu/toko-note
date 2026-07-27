# Aplikasi Manajemen Toko Terpadu

Aplikasi pencatatan operasional toko modern berkonsep *mobile-first* yang dirancang untuk mengelola katalog harga barang, pembukuan kasbon pelanggan, dan hutang/piutang supplier secara cepat, akurat, dan intuitif.

---

## 🌟 Fitur Utama

### 1. 📦 Katalog Barang & Stok
- Database barang lengkap dengan **Harga Modal (HPP)**, **Harga Jual**, dan estimasi **Untung / Margin**.
- **Fitur Peringatan Stok Menipis (Low Stock Alert)** otomatis ketika stok di bawah ambang batas (threshold).
- Pencarian cepat (search bar) & filter stok menipis.
- Pengaturan stok cepat (`+` / `-`) langsung dari kartu barang.

### 2. 📖 Buku Kasbon Pelanggan
- Pencatatan transaksi hutang pelanggan (Nama, Nominal Awal, Sisa Kasbon, No. WhatsApp/HP).
- **Riwayat Cicilan / Pembayaran Parsial**: Mencatat setiap angsuran pembayaran pelanggan beserta tanggal dan catatan transaksi.
- Pelunasan otomatis ketika sisa kasbon mencapai Rp 0.

### 3. 🚚 Buku Piutang Supplier (Pemasok / Agen)
- Pencatatan tagihan toko ke pemasok/agen atas pengadaan barang masuk (Nama Supplier, No. Nota/Faktur, Tanggal Jatuh Tempo).
- **Riwayat Cicilan Pembayaran Supplier**: Membantu mengatur jadwal pelunasan tagihan barang masuk.
- Indikator tanggal jatuh tempo untuk mencegah keterlambatan pembayaran.

### 4. 📊 Dashboard Metrik & Analitik Visual
- Ringkasan total kasbon pelanggan, total hutang supplier, total item & estimasi nilai modal stok toko.
- **Grafik Analitik Visual (Recharts)** untuk memantau perbandingan kasbon vs tagihan supplier.
- Tombol Aksi Cepat (*Quick Actions*) untuk mempercepat operasional toko harian.

### 5. 🌙 Kenyamanan Pengguna (Dark Mode)
- Mendukung **Mode Gelap (Dark Mode)** yang nyaman di mata untuk merekap data operasional di malam hari.
- Toggle instan mode terang / gelap dengan persistensi otomatis di `localStorage`.

---

## 🛠️ Arsitektur Tech Stack

- **Framework**: React / TanStack Start / Vite
- **Bahasa**: TypeScript
- **Styling & Design System**: Tailwind CSS v4, Lucide Icons, Modern Glassmorphism & iOS Mobile UI
- **Grafik & Visual**: Recharts
- **Persistensi Data**: LocalStorage (client-side browser storage)

---

## 🚀 Cara Menjalankan Aplikasi Secara Lokal

1. Pastikan Node.js (v18+) dan npm/bun sudah terpasang.
2. Clone repository ini:
   ```bash
   git clone <repository-url>
   cd toko-note
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Jalankan dev server:
   ```bash
   npm run dev
   ```
5. Akses di browser: `http://localhost:3000` (atau port yang ditampilkan Vite).
