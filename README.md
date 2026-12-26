# ZHONDHONX STORE — Website Katalog Sparepart

Website katalog responsif berbasis HTML, CSS, dan JavaScript murni.

## Menjalankan website
1. Ekstrak folder `zhondhonx-store`.
2. Buka folder tersebut di VS Code.
3. Jalankan `index.html` menggunakan browser (disarankan ekstensi Live Server).
4. Tidak perlu database atau instalasi framework.

## File utama
- `index.html` — struktur halaman dan konten.
- `style.css` — desain, responsivitas, dan animasi.
- `script.js` — kategori motor, pencarian, pengurutan, serta data produk.
- `assets/logo-zhondhonx.webp` — logo toko dari gambar yang diberikan.

## Menambahkan produk asli
Buka `script.js`, cari bagian `const PRODUCTS = [...]`, lalu masukkan data dengan format:

```js
{
  id: "v75-001",
  motor: "yamaha-v75",
  name: "Nama sparepart",
  price: 75000,
  description: "Deskripsi singkat produk.",
  image: "assets/foto-produk.jpg",
  shopeeUrl: "https://shopee.co.id/tautan-produk-asli"
}
```

Nilai `motor` harus salah satu ID berikut:
- `yamaha-v75`
- `yamaha-v80`
- `suzuki-fr70`
- `yamaha-alfa`
- `yamaha-l2-super`
- `vespa`
- `suzuki-u50`

Simpan foto produk ke folder `assets`, lalu sesuaikan nilai `image`.
Pastikan `shopeeUrl` adalah tautan langsung ke halaman produk yang benar.

## Mengatur tautan toko Shopee
Di bagian atas `script.js`, isi:
```js
const STORE_CONFIG = {
  shopeeStoreUrl: "https://shopee.co.id/NAMA_TOKO"
};
```
Ganti dengan URL toko Shopee resmi.

## Catatan
Data produk belum dimasukkan karena foto, harga, stok, dan tautan Shopee asli belum diberikan. Website sengaja menampilkan keadaan katalog kosong dengan jelas, bukan mengarang produk atau tautan. Seluruh tujuh pilihan motor sudah aktif dan masing-masing membuka halaman katalog yang sesuai.
