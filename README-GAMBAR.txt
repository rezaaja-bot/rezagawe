BABYCARE STORE — VERSI MENGGUNAKAN FILE IMAGE

PERUBAHAN
- art.js sudah tidak digunakan dan tidak perlu disertakan.
- index.html tidak lagi memanggil art.js.
- Gambar produk/kategori sekarang menggunakan file gambar biasa.
- Fungsi toko (keranjang, checkout, stok, riwayat, navigasi) tetap dipertahankan.

CARA MEMASUKKAN GAMBAR SENDIRI
1. Buka folder images/products.
2. Masukkan foto produk dan beri nama sesuai daftar di bawah.
3. Gunakan format JPG/JPEG/PNG/WebP. Jika memakai ekstensi selain .jpg,
   ubah path `image` dan `gallery` produk terkait di data.js.
4. Foto tambahan untuk galeri bersifat opsional. Jika tidak ada, gambar utama
   akan digunakan kembali.
5. Buka index.html melalui browser atau jalankan lewat server lokal.

NAMA FILE GAMBAR PRODUK (gambar utama)
- images/products/bisquit.png
- images/products/buburbayi.png
- images/products/jumper.png
- images/products/piyama.png
- images/products/susuformula.png
- images/products/romper.jpg
- images/products/p07.jpg
- images/products/p08.jpg
- images/products/p09.jpg
- images/products/p10.jpg
- images/products/p11.jpg
- images/products/sabunbayi.png
- images/products/p13.jpg
- images/products/p14.jpg
- images/products/p15.jpg
- images/products/p16.jpg
- images/products/p17.jpg
- images/products/p18.jpg


FOTO TAMBAHAN GALERI (opsional)
- images/products/p01-2.jpg dan p01-3.jpg, dan seterusnya sampai p27.
- Bila tidak tersedia, aplikasi otomatis memakai foto utama produk.

GAMBAR KATEGORI
- images/categories/pakaian.png
- images/categories/susu.png
- images/categories/popok.png
- images/categories/mandi.png
- images/categories/mainan.png
- images/categories/tidur.png
- images/categories/makan.png
- images/categories/perlengkapan pergi.png

GAMBAR LAIN
- images/ui/no-image.svg adalah gambar cadangan jika gambar belum tersedia.
- Hero dan halaman Tentang memakai foto produk p25, p16, p22, dan p01.
  Anda dapat mengganti path tersebut di app.js bila ingin memakai foto lain.

CATATAN
- Jangan hapus folder images.
- Nama file harus sama persis dengan path yang dipanggil (termasuk huruf besar/kecil).
- art.js lama tidak diperlukan; boleh dihapus dari project Android Studio/WebView.
