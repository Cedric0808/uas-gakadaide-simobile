# SIMOBILE

SIMOBILE adalah aplikasi kasir dan manajemen toko berbasis Ionic Angular. Aplikasi menggunakan arsitektur **NgModule** dan menghubungkan fitur produk, transaksi, cabang, serta login ke layanan web.

## Tim

**Gak Ada Ide**

- 160424023_Cedric Gratia Tjia
- 160424039_Moriczio Cosmo Kenaya Wijaya
- 160424077_Giffert Matthew Richardsen Liwang

## Repository

https://github.com/Cedric0808/uas-gakadaide-simobile

## Teknologi

- Ionic Angular dan Angular
- TypeScript, HTML, dan SCSS
- REST API berbasis PHP dan database MySQL
- Capacitor Camera
- Dexie dan IndexedDB
- Angular Service Worker dan Web App Manifest
- Leaflet

## Persyaratan Menjalankan Aplikasi

- Node.js dan npm
- Ionic CLI jika ingin menggunakan perintah `ionic serve`
- Akses internet untuk mengakses API
- Backend PHP dan database MySQL yang dapat diakses aplikasi

## Instalasi

1. Clone repository:

   ```bash
   git clone https://github.com/Cedric0808/gakadaide-simobile.git
   ```

2. Masuk ke folder proyek:

   ```bash
   cd gakadaide-simobile
   ```

3. Install dependency:

   ```bash
   npm install
   ```

4. (Opsional) Pasang Ionic CLI jika belum tersedia:

   ```bash
   npm install -g @ionic/cli
   ```

Folder `node_modules` tidak disimpan di repository dan dibuat kembali melalui `npm install`.

## Cara Menjalankan Aplikasi

Jalankan project menggunakan:

```bash
ionic serve
```

Setelah proses build selesai, aplikasi akan dijalankan melalui development server Ionic dan dapat dibuka melalui browser.

## Fitur Aplikasi

### Navigasi dan Halaman

Aplikasi menggunakan Ionic Tabs dan Drawer / Side Menu. Tab utama menyediakan Dashboard, Produk, Transaksi, dan Profil. Drawer menyediakan akses ke Peta Cabang, Pengaturan, dan Tentang Aplikasi.

Halaman yang tersedia:

- `home` — Login dan Dashboard
- `produk` — Daftar dan pencarian produk
- `detail-produk/:id` — Detail produk, tambah ke keranjang, dan hapus produk
- `tambah-produk` — Form tambah produk
- `edit-produk/:id` — Form ubah produk
- `keranjang` — Keranjang dan checkout
- `transaksi` — Riwayat transaksi
- `detail-transaksi/:id` — Detail transaksi
- `profil` — Profil
- `pengaturan` — Pengaturan tema
- `tentang` — Informasi aplikasi
- `peta-cabang` — Peta lokasi cabang

### Login dan Dashboard

- Login mengirim username dan password ke layanan API.
- Informasi pengguna dan cabang yang diterima setelah login disimpan di Local Storage.
- Dashboard mengambil data produk dan transaksi dari API.
- Ringkasan Dashboard menampilkan jumlah produk, jumlah transaksi hari ini, pendapatan hari ini, dan produk terlaris.

### Produk dan Web Service

Data utama produk diambil dari REST API. Product Service menyimpan hasil respons sementara untuk digunakan oleh halaman yang sedang aktif; sumber data persisten tetap berada di server.

Fitur produk mencakup:

- Menampilkan dan mencari produk, termasuk nama, kategori, harga jual, dan stok.
- Melihat detail produk.
- Menambah produk melalui API.
- Mengubah produk melalui API.
- Menghapus produk melalui API.
- Mengambil foto produk menggunakan Capacitor Camera API dan mengunggahnya ke layanan upload gambar.
- Menggunakan URL/path gambar sebagai alternatif foto kamera.
- Memvalidasi nama, kategori, harga, dan stok sebelum menyimpan.

### Keranjang dan Transaksi

- Keranjang menggabungkan quantity jika produk yang sama ditambahkan kembali dan memvalidasi quantity terhadap stok.
- Isi keranjang beserta quantity disimpan di Local Storage dengan key berdasarkan cabang, sehingga dapat dipulihkan setelah aplikasi ditutup.
- Checkout mengirim item dan quantity ke API.
- Backend memeriksa ketersediaan stok, menyimpan transaksi dan detail item, menghitung total di server, lalu mengurangi stok dalam satu transaksi database.
- Riwayat transaksi dan detailnya diambil dari API.
- Detail transaksi memiliki struktur bersarang berupa transaksi dengan array `items`.

### Penyimpanan Lokal dan Offline

- Keranjang yang belum checkout disimpan dan dipulihkan menggunakan Local Storage.
- Data produk terakhir disimpan di IndexedDB melalui Dexie.
- Jika permintaan produk gagal, halaman Produk mencoba menampilkan cache IndexedDB.
- Selama halaman Produk terbuka, aplikasi mencoba mengambil ulang data produk secara berkala dan memperbarui cache ketika API tersedia kembali.
- Saat aplikasi mendeteksi perangkat offline ketika dibuka, tersedia layar fallback dengan pilihan untuk membuka daftar produk tersimpan atau mencoba kembali.

### Kamera

Form Tambah Produk menggunakan Capacitor Camera API untuk mengambil foto. Jika proses kamera gagal atau izin tidak tersedia, aplikasi menampilkan pesan kesalahan dan pengguna tetap dapat memilih gambar melalui URL/path.

### PWA

- Angular Service Worker didaftarkan untuk build produksi.
- Web App Manifest mendefinisikan nama aplikasi, warna tema, mode tampilan, dan ikon.
- Aplikasi memiliki splash screen saat mulai.
- Aplikasi memiliki layar fallback offline yang menyediakan akses ke produk tersimpan.

### Peta Cabang

Aplikasi menggunakan Leaflet untuk menampilkan marker cabang yang diambil dari API. Popup marker menampilkan nama cabang, alamat, dan jam operasional.

### Tema dan Animasi

- Pengaturan menyediakan pilihan Mode Gelap dan Mode Terang. Perubahan tema berlaku selama aplikasi berjalan, tetapi belum tersimpan lintas sesi.
- Dashboard menggunakan animasi fade-in.
- Ikon keranjang pada detail produk menggunakan animasi pop setelah produk berhasil ditambahkan.

## REST API

Klien saat ini menggunakan base URL:

```text
https://ubaya.fun/hybrid/160424023/simobile/
```

| Fitur | Metode | Endpoint |
|---|---|---|
| Daftar produk | GET | `products.php` |
| Detail produk | GET | `product_detail.php?id={id}` |
| Tambah produk | POST | `add_product.php` |
| Ubah produk | POST | `update_product.php` |
| Hapus produk | POST | `delete_product.php` |
| Unggah foto produk | POST | `upload_image.php` |
| Daftar transaksi | GET | `transactions.php` |
| Detail transaksi beserta item | GET | `transaction_detail.php?id={id}` |
| Checkout | POST | `checkout.php` |
| Daftar lokasi cabang | GET | `get_locations.php` |
| Login | POST | `login.php` |

## Persyaratan Pengembangan Lanjutan

Daftar berikut merangkum ketentuan tambahan dan statusnya berdasarkan implementasi saat ini:

1. **Integrasi Web Service** — Produk dan transaksi sudah menggunakan API sebagai sumber data persisten. Service Angular tetap memiliki state/cache sementara untuk tampilan.
2. **Nested JSON** — Detail transaksi sudah memiliki array `items` dan interface item TypeScript. Data pelanggan sebagai objek bersarang belum tersedia pada respons saat ini.
3. **CRUD Produk via API** — Tambah, ubah, dan hapus produk mengirim permintaan ke endpoint server.
4. **Local Storage** — Keranjang dan informasi sesi login disimpan secara lokal. Preferensi tema belum disimpan lintas sesi.
5. **Camera Handling** — Pengambilan foto dan pesan ketika kamera gagal sudah tersedia; URL/path gambar dapat digunakan sebagai alternatif.
6. **IndexedDB dan Sinkronisasi Offline** — Cache produk dan fallback pembacaan offline sudah tersedia. Pemutakhiran cache dilakukan dengan mengambil ulang data saat halaman Produk aktif; belum ada antrean sinkronisasi untuk perubahan offline.
7. **PWA** — Service worker, manifest, splash screen, dan fallback offline tersedia. Path ikon manifest perlu diselaraskan dengan lokasi file ikon aktual dan diuji pada hasil build.
8. **Peta Leaflet** — Marker dan popup informasi cabang tersedia. Pastikan API mengembalikan minimal dua lokasi cabang.

