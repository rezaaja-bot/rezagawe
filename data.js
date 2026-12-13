/* ==========================================================
   data.js — Data kategori dan produk BabyCare Store.
   Mudah dikembangkan: tambahkan objek baru ke PRODUCTS.
   (Untuk versi backend, array ini bisa diganti hasil fetch API.)
   ========================================================== */
(function (global) {
  'use strict';

  var CATEGORIES = [
    { id: 'pakaian',  nama: 'Pakaian Bayi',                  ket: 'Jumper, piyama, romper, dan topi',  image: 'images/categories/pakaian.png' },
    { id: 'susu',     nama: 'Susu dan Makanan Bayi',         ket: 'Susu formula, bubur, dan MPASI',    image: 'images/categories/susu.png' },
    { id: 'popok',    nama: 'Popok dan Perawatan Bayi',      ket: 'Popok, bedak, telon, tisu basah',   image: 'images/categories/popok.png' },
    { id: 'mandi',    nama: 'Perlengkapan Mandi',            ket: 'Sabun, shampo, handuk, mainan mandi', image: 'images/categories/mandi.png' },
    { id: 'mainan',   nama: 'Mainan Bayi',                   ket: 'Boneka, balok, dan rattle edukatif', image: 'images/categories/mainan.png' },
    { id: 'tidur',    nama: 'Perlengkapan Tidur',            ket: 'Bantal, guling, dan selimut',       image: 'images/categories/tidur.png' },
    { id: 'makan',    nama: 'Peralatan Makan Bayi',          ket: 'Botol susu, piring, dan sendok',    image: 'images/categories/makan.png' },
    { id: 'stroller', nama: 'Stroller dan Perlengkapan Bepergian', ket: 'Stroller, gendongan, dan tas', image: 'images/categories/perlengkapan pergi.png' }
  ];

  var SIZE_BAJU = ['NB', '0-3 Bln', '3-6 Bln', '6-12 Bln'];
  var WARNA3 = ['Krem', 'Pink', 'Biru'];

  /* Field produk:
     id, nama, kat, harga, hargaDiskon (opsional), rating, terjual, stok,
     image (path gambar utama), gallery (array path gambar tambahan) untuk galeri,
     baru (bool), deskripsi, variasi {label, opsi}, info {...} */
  var PRODUCTS = [
    { id: 'p01', nama: 'Jumper Bayi Katun Organik', kat: 'pakaian', harga: 89000, hargaDiskon: 69000, rating: 4.8, terjual: 412, stok: 34,
      image: 'images/products/jumper.jpg', gallery: ['images/products/p03-2.jpg', 'images/products/p03-3.jpg'],baru: false,
      deskripsi: 'Jumper lembut berbahan katun organik yang adem dan tidak membuat kulit bayi iritasi. Dilengkapi kancing snap di bagian bawah agar mudah saat mengganti popok.',
      variasi: { label: 'Ukuran', opsi: SIZE_BAJU },
      info: { Bahan: 'Katun organik 100%', Usia: '0 – 12 bulan', Berat: '120 g', Perawatan: 'Cuci mesin suhu dingin' } },
    { id: 'p02', nama: 'Setelan Piyama Bayi Motif Bintang', kat: 'pakaian', harga: 119000, rating: 4.7, terjual: 268, stok: 21,
      image: 'images/products/piyama.jpg', gallery: ['images/products/p02-2.jpg'], baru: true,
      deskripsi: 'Setelan piyama atasan dan celana panjang dengan motif bintang yang menggemaskan. Bahan stretch lembut membuat bayi nyaman bergerak sepanjang malam.',
      variasi: { label: 'Ukuran', opsi: SIZE_BAJU },
      info: { Bahan: 'Katun combed stretch', Usia: '0 – 12 bulan', Berat: '210 g', Isi: '1 set (2 pcs)' } },
    { id: 'p03', nama: 'Set Topi dan Kaus Kaki Newborn', kat: 'pakaian', harga: 45000, hargaDiskon: 39000, rating: 4.6, terjual: 190, stok: 52,
      image: 'images/products/settopii.png', gallery: ['images/products/p03-2.jpg', 'images/products/p03-3.jpg'], baru: false,
      deskripsi: 'Set topi dan kaus kaki rajut halus untuk menjaga kepala dan kaki si kecil tetap hangat. Cocok sebagai hadiah kelahiran.',
      variasi: { label: 'Warna', opsi: WARNA3 },
      info: { Bahan: 'Katun rajut', Usia: '0 – 6 bulan', Berat: '60 g', Isi: 'Topi + kaus kaki' } },
    { id: 'p04', nama: 'Romper Bayi Lengan Pendek', kat: 'pakaian', harga: 75000, rating: 4.5, terjual: 143, stok: 40,
      image: 'images/products/romper.jpg', gallery: ['images/products/p04-2.jpg', 'images/products/p04-3.jpg'], baru: true,
      deskripsi: 'Romper lengan pendek dengan potongan longgar yang nyaman. Cocok dipakai harian di rumah maupun saat bepergian.',
      variasi: { label: 'Ukuran', opsi: SIZE_BAJU },
      info: { Bahan: 'Katun jersey', Usia: '0 – 12 bulan', Berat: '95 g', Perawatan: 'Cuci mesin suhu dingin' } },

    { id: 'p05', nama: 'Susu Formula Tahap 1 (0–6 Bulan) 400 g', kat: 'susu', harga: 185000, hargaDiskon: 169000, rating: 4.9, terjual: 530, stok: 60,
      image: 'images/products/susuformula.jpg', gallery: ['images/products/p05-2.jpg', 'images/products/p05-3.jpg'], baru: false,
      deskripsi: 'Susu formula tahap awal dengan kandungan nutrisi lengkap untuk mendukung tumbuh kembang bayi usia 0–6 bulan. Konsultasikan pemakaian dengan dokter anak Anda.',
      variasi: { label: 'Varian', opsi: ['Original', 'Vanila'] },
      info: { Isi: '400 g', Usia: '0 – 6 bulan', Berat: '480 g', Penyimpanan: 'Simpan di tempat sejuk dan kering' } },
    { id: 'p06', nama: 'Bubur Bayi Organik Beras Merah 120 g', kat: 'susu', harga: 28000, rating: 4.7, terjual: 355, stok: 120,
      image: 'images/products/bubur.png', gallery: ['images/products/p06-2.jpg', 'images/products/p06-3.jpg'], baru: false,
      deskripsi: 'Bubur instan organik yang kaya serat dan zat besi. Cukup seduh dengan air hangat, praktis untuk MPASI harian.',
      variasi: { label: 'Varian', opsi: ['Beras Merah', 'Pisang', 'Apel'] },
      info: { Isi: '120 g', Usia: '6+ bulan', Berat: '150 g', Sertifikasi: 'Halal MUI' } },
    { id: 'p07', nama: 'Biskuit MPASI Bayi 6+ Bulan', kat: 'susu', harga: 22000, hargaDiskon: 19000, rating: 4.6, terjual: 210, stok: 95,
      image: 'images/products/bisquit.jpg', gallery: ['images/products/p07-2.jpg', 'images/products/p07-3.jpg'], baru: true,
      deskripsi: 'Biskuit lembut yang mudah larut di mulut, melatih bayi mengunyah dengan aman. Tanpa pengawet dan pewarna buatan.',
      variasi: { label: 'Rasa', opsi: ['Original', 'Pisang'] },
      info: { Isi: '50 g', Usia: '6+ bulan', Berat: '70 g', Sertifikasi: 'Halal MUI' } },

    { id: 'p08', nama: 'Popok Bayi Ultra Soft isi 40', kat: 'popok', harga: 95000, hargaDiskon: 82000, rating: 4.8, terjual: 640, stok: 75,
      image: 'images/products/popok.jpg', gallery: ['images/products/p08-2.jpg', 'images/products/p08-3.jpg'], baru: false,
      deskripsi: 'Popok perekat dengan lapisan super lembut dan daya serap tinggi hingga 12 jam. Indikator basah membantu Anda tahu kapan harus mengganti.',
      variasi: { label: 'Ukuran', opsi: ['S', 'M', 'L', 'XL'] },
      info: { Isi: '40 pcs', Berat: '1,2 kg', Fitur: 'Indikator basah, anti bocor', Daya_serap: 'Hingga 12 jam' } },
    { id: 'p09', nama: 'Bedak Bayi Lembut 200 g', kat: 'popok', harga: 28000, rating: 4.7, terjual: 402, stok: 88,
      image: 'images/products/bedak.png', gallery: ['images/products/p09-2.jpg', 'images/products/p09-3.jpg'], baru: false,
      deskripsi: 'Bedak tabur bebas talk dengan formula lembut untuk menjaga kulit bayi tetap kering dan nyaman, terutama di area lipatan.',
      variasi: { label: 'Aroma', opsi: ['Floral', 'Lavender'] },
      info: { Isi: '200 g', Usia: 'Semua usia bayi', Berat: '240 g', Fitur: 'Hypoallergenic' } },
    { id: 'p10', nama: 'Minyak Telon Lembut 60 ml', kat: 'popok', harga: 32000, hargaDiskon: 29000, rating: 4.9, terjual: 580, stok: 110,
      image: 'images/products/minyakbayi.png', gallery: ['images/products/p10-2.jpg', 'images/products/p10-3.jpg'], baru: false,
      deskripsi: 'Minyak telon dengan minyak kayu putih, adas, dan kelapa untuk menghangatkan tubuh bayi serta membantu mengurangi gigitan nyamuk.',
      variasi: { label: 'Ukuran', opsi: ['60 ml', '100 ml'] },
      info: { Isi: '60 ml', Usia: '0+ bulan', Berat: '80 g', Penggunaan: 'Oleskan tipis di perut dan punggung' } },
    { id: 'p11', nama: 'Tisu Basah Bayi Tanpa Alkohol', kat: 'popok', harga: 24000, rating: 4.6, terjual: 310, stok: 130,
      image: 'images/products/tisubasah.png', gallery: ['images/products/p11-2.jpg', 'images/products/p11-3.jpg'], baru: true,
      deskripsi: 'Tisu basah tebal dan lembut tanpa alkohol dan pewangi keras. Aman untuk membersihkan wajah, tangan, dan area popok bayi.',
      variasi: { label: 'Isi', opsi: ['50 lembar', '80 lembar'] },
      info: { Isi: '50 lembar', Usia: '0+ bulan', Berat: '320 g', Fitur: 'Tanpa alkohol' } },

    { id: 'p12', nama: 'Sabun Bayi Cair 2in1 Kepala dan Badan', kat: 'mandi', harga: 45000, hargaDiskon: 38000, rating: 4.8, terjual: 466, stok: 66,
      image: 'images/products/sabunbayi.png', gallery: ['images/products/p12-2.jpg', 'images/products/p12-3.jpg'], baru: false,
      deskripsi: 'Sabun cair dengan pelembap alami yang membersihkan sekaligus menjaga kelembapan kulit. Praktis dengan kemasan pump.',
      variasi: { label: 'Aroma', opsi: ['Original', 'Chamomile'] },
      info: { Isi: '400 ml', Usia: '0+ bulan', Berat: '460 g', Fitur: 'pH seimbang, dermatologically tested' } },
    { id: 'p13', nama: 'Shampo Bayi Bebas Air Mata', kat: 'mandi', harga: 42000, rating: 4.6, terjual: 187, stok: 48,
      image: 'images/products/shampobayi.png', gallery: ['images/products/p13-2.jpg', 'images/products/p13-3.jpg'], baru: false,
      deskripsi: 'Formula lembut yang tidak perih di mata, membersihkan rambut tipis bayi tanpa membuat kulit kepala kering.',
      variasi: { label: 'Ukuran', opsi: ['100 ml', '200 ml'] },
      info: { Isi: '200 ml', Usia: '0+ bulan', Berat: '230 g', Fitur: 'Bebas air mata' } },
    { id: 'p14', nama: 'Bebek Karet Mainan Mandi', kat: 'mandi', harga: 35000, rating: 4.7, terjual: 233, stok: 70,
      image: 'images/products/bebekkaret.png', gallery: ['images/products/p14-2.jpg', 'images/products/p14-3.jpg'], baru: true,
      deskripsi: 'Bebek karet berbunyi cit-cit yang membuat waktu mandi jadi menyenangkan. Bahan BPA-free dan aman untuk digigit.',
      variasi: { label: 'Warna', opsi: ['Kuning', 'Pink'] },
      info: { Bahan: 'Karet lunak BPA-free', Usia: '6+ bulan', Berat: '70 g', Fitur: 'Berbunyi saat ditekan' } },
    { id: 'p15', nama: 'Handuk Bayi Berkerudung', kat: 'mandi', harga: 79000, hargaDiskon: 69000, rating: 4.7, terjual: 155, stok: 37,
      image: 'images/products/handukbayi.png', gallery: ['images/products/p15-2.jpg', 'images/products/p15-3.jpg'], baru: false,
      deskripsi: 'Handuk dengan kerudung agar kepala si kecil tetap hangat setelah mandi. Serat tebal, lembut, dan cepat menyerap air.',
      variasi: { label: 'Warna', opsi: WARNA3 },
      info: { Bahan: 'Katun terry', Ukuran: '75 × 75 cm', Berat: '260 g', Usia: '0 – 24 bulan' } },
  ];

  global.BC_DATA = {
    CATEGORIES: CATEGORIES,
    PRODUCTS: PRODUCTS,
    TERLARIS_MIN: 400,        // produk dengan terjual >= angka ini ditandai "Terlaris"
    ONGKIR: 15000,            // ongkos kirim standar
    GRATIS_ONGKIR_MIN: 250000 // belanja di atas ini gratis ongkir
  };
})(window);
