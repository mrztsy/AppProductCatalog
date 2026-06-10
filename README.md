# Marca - Product Catalog

Marca adalah aplikasi katalog produk berbasis React + Vite yang mengambil data dari Fake Store API. Aplikasi ini menampilkan daftar produk, menyediakan pencarian dan filter, serta simulasi keranjang belanja sederhana.

## Fitur

- Daftar produk dalam grid responsif dengan gambar, nama produk, kategori, harga, dan rating.
- Pencarian produk secara real-time berdasarkan judul.
- Filter kategori dari data Fake Store API.
- Filter rentang harga minimum dan maksimum.
- Filter rating minimum.
- Sorting produk berdasarkan harga termurah, harga termahal, dan rating tertinggi.
- Modal detail produk berisi gambar, deskripsi, harga, kategori, dan rating.
- Simulasi keranjang belanja dengan cart drawer.
- Pengaturan jumlah item dan hapus item dari keranjang.
- Toast notification saat produk ditambahkan ke keranjang.
- Loading skeleton ketika data sedang dimuat.
- Error state dengan tombol retry ketika request API gagal.

## Teknologi

- React 18
- Vite
- Axios
- CSS Modules
- Fake Store API

## Instalasi

Pastikan Node.js dan npm sudah terpasang, lalu jalankan:

```bash
npm install
```

## Menjalankan Aplikasi

```bash
npm run dev
```

Buka alamat berikut di browser:

```text
http://localhost:5173
```

## Build Production

```bash
npm run build
```

Untuk melihat hasil build secara lokal:

```bash
npm run preview
```

## Struktur Folder

```text
src/
+-- components/
|   +-- CartDrawer.jsx
|   +-- Controls.jsx
|   +-- Header.jsx
|   +-- Modal.jsx
|   +-- ProductCard.jsx
|   +-- ProductGrid.jsx
|   +-- Skeleton.jsx
|   +-- StarsRating.jsx
|   +-- Toast.jsx
+-- styles/
|   +-- CartDrawer.module.css
|   +-- Controls.module.css
|   +-- Header.module.css
|   +-- Modal.module.css
|   +-- ProductCard.module.css
|   +-- ProductGrid.module.css
|   +-- Skeleton.module.css
|   +-- StarsRating.module.css
|   +-- Toast.module.css
|   +-- global.css
+-- App.jsx
+-- main.jsx
```

## API

Aplikasi menggunakan endpoint dari `https://fakestoreapi.com`.

```text
GET /products
GET /products/categories
GET /products/category/{category}
```

## Script NPM

```text
npm run dev      Menjalankan development server
npm run build    Membuat build production
npm run preview  Menjalankan preview hasil build
```
