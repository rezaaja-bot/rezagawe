/* ==========================================================
   store.js — Penyimpanan data di browser (localStorage).
   Menyimpan keranjang, pesanan, stok terbaru, dan profil pembeli.
   Jika localStorage tidak tersedia, otomatis memakai memori sementara.
   ========================================================== */
(function (global) {
  'use strict';

  var PREFIX = 'bc_';
  var memory = {};
  var useLS = (function () {
    try {
      var k = '__bc_test__';
      localStorage.setItem(k, '1');
      localStorage.removeItem(k);
      return true;
    } catch (e) { return false; }
  })();

  function read(key, fallback) {
    try {
      var raw = useLS ? localStorage.getItem(PREFIX + key) : memory[key];
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function write(key, value) {
    var raw = JSON.stringify(value);
    try {
      if (useLS) localStorage.setItem(PREFIX + key, raw);
      else memory[key] = raw;
    } catch (e) { memory[key] = raw; }
  }

  var STATUS = ['Menunggu Pembayaran', 'Diproses', 'Dikirim', 'Selesai'];

  var Store = {
    STATUS: STATUS,

    /* ---- Keranjang: [{key, id, variasi, qty}] ---- */
    getCart: function () { return read('cart', []); },
    saveCart: function (cart) { write('cart', cart); },
    clearCart: function () { write('cart', []); },

    /* ---- Stok terkini: {id: sisa} ---- */
    getStock: function () { return read('stock', {}); },
    saveStock: function (map) { write('stock', map); },

    /* ---- Pesanan ---- */
    getOrders: function () { return read('orders', []); },
    saveOrders: function (orders) { write('orders', orders); },
    addOrder: function (order) {
      var orders = Store.getOrders();
      orders.unshift(order);
      Store.saveOrders(orders);
    },
    findOrder: function (id) {
      var list = Store.getOrders();
      for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
      return null;
    },
    advanceOrder: function (id) {
      var orders = Store.getOrders();
      var o = orders.filter(function (x) { return x.id === id; })[0];
      if (!o) return null;
      var idx = STATUS.indexOf(o.status);
      if (idx > -1 && idx < STATUS.length - 1) o.status = STATUS[idx + 1];
      Store.saveOrders(orders);
      return o;
    },

    /* ---- Profil pembeli (mengisi otomatis form checkout) ---- */
    getProfile: function () { return read('profile', {}); },
    saveProfile: function (p) { write('profile', p); },

    /* ---- Pesan dari halaman Kontak ---- */
    addMessage: function (msg) {
      var list = read('messages', []);
      list.unshift(msg);
      write('messages', list);
    },

    /* ---- Data contoh (hanya sekali, supaya Riwayat tidak kosong) ---- */
    seedOnce: function () {
      if (read('seeded', false)) return;
      var day = 86400000, now = Date.now();
      var demo = [
        {
          id: 'BC-DEMO-2041', demo: true, tanggal: new Date(now - 9 * day).toISOString(), status: 'Selesai',
          pembeli: { nama: 'Contoh Pelanggan', telepon: '081234567890', alamat: 'Jl. Melati No. 12', kota: 'Jakarta', kodepos: '12345', catatan: '' },
          metode: 'Transfer Bank', ongkir: 0, total: 187000,
          items: [
            { id: 'p01', nama: 'Jumper Bayi Katun Organik', variasi: '0-3 Bln', harga: 69000, qty: 2, image: 'images/products/p01.jpg' },
            { id: 'p10', nama: 'Minyak Telon Lembut 60 ml', variasi: '60 ml', harga: 29000, qty: 1, image: 'images/products/p10.jpg' }
          ]
        },
        {
          id: 'BC-DEMO-3377', demo: true, tanggal: new Date(now - 3 * day).toISOString(), status: 'Dikirim',
          pembeli: { nama: 'Contoh Pelanggan', telepon: '081234567890', alamat: 'Jl. Melati No. 12', kota: 'Jakarta', kodepos: '12345', catatan: 'Titip ke satpam' },
          metode: 'E-Wallet', ongkir: 15000, total: 112000,
          items: [
            { id: 'p08', nama: 'Popok Bayi Ultra Soft isi 40', variasi: 'M', harga: 82000, qty: 1, image: 'images/products/p08.jpg' },
            { id: 'p12', nama: 'Sabun Bayi Cair 2in1 Kepala dan Badan', variasi: 'Original', harga: 38000, qty: 1, image: 'images/products/p12.jpg' }
          ]
        }
      ];
      // total contoh: pastikan konsisten dengan item
      demo.forEach(function (o) {
        var sub = o.items.reduce(function (s, i) { return s + i.harga * i.qty; }, 0);
        o.subtotal = sub;
        o.total = sub + o.ongkir;
      });
      var existing = Store.getOrders();
      Store.saveOrders(existing.concat(demo));
      write('seeded', true);
    }
  };

  global.Store = Store;
})(window);