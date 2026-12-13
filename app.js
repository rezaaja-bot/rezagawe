/* ==========================================================
   app.js — Logika aplikasi BabyCare Store.
   Struktur:
     1. Util & ikon          5. Katalog & detail produk
     2. Data produk          6. Keranjang
     3. Toast                7. Checkout, konfirmasi, riwayat
     4. Header & footer      8. Tentang, kontak, router
   Navigasi memakai hash (#/produk, #/keranjang, dst.)
   sehingga bisa dibuka langsung dari file index.html.
   ========================================================== */
(function () {
  'use strict';

  var D = window.BC_DATA;
  var CATS = D.CATEGORIES;
  var Store = window.Store;

  /* ============ 1. UTIL & IKON ============ */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function rupiah(n) { return 'Rp' + Math.round(n).toLocaleString('id-ID'); }
  function fmtDate(iso) {
    var d = new Date(iso);
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) + ', ' +
      d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':');
  }

  var ICONS = {
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 7H6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    truck: '<path d="M1 6h13v10H1z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    gift: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 13h18M12 8c-3 0-5-1-5-3s3-2 5 3c2-5 5-5 5-3s-2 3-5 3z"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
    music: '<path d="M9 18V6l10-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>',
    chat: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/>',
    bank: '<path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/>',
    wallet: '<path d="M3 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 7l2-3h12"/><circle cx="17" cy="14" r="1.2"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/>',
    package: '<path d="M12 3 3 7.5v9L12 21l9-4.5v-9z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'
  };
  function icon(name, cls) {
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || '') + '</svg>';
  }
  function stars(r) {
    var on = Math.round(r), out = '';
    for (var i = 1; i <= 5; i++) out += icon('star', i <= on ? 'star-on' : 'star-off');
    return '<span class="stars" role="img" aria-label="Rating ' + r.toFixed(1) + ' dari 5">' + out + '</span>';
  }
  function logo() {
    return '<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#FFC9D9"/><circle cx="12" cy="13" r="6" fill="#FF8FB1"/><circle cx="36" cy="13" r="6" fill="#FF8FB1"/><circle cx="24" cy="26" r="15" fill="#FFF8EE"/><circle cx="18.5" cy="24" r="2" fill="#3A3350"/><circle cx="29.5" cy="24" r="2" fill="#3A3350"/><ellipse cx="24" cy="30" rx="4.5" ry="3.2" fill="#FFD0DE"/><path d="M22 29.5q2 2 4 0" stroke="#3A3350" fill="none" stroke-width="1.6" stroke-linecap="round"/></svg>';
  }

  /* ============ 2. DATA PRODUK ============ */
  function allProducts() {
    var sm = Store.getStock();
    return D.PRODUCTS.map(function (p) {
      var q = {};
      for (var k in p) q[k] = p[k];
      if (sm[p.id] !== undefined) q.stok = sm[p.id];
      q.efektif = p.hargaDiskon || p.harga;
      q.diskonPersen = p.hargaDiskon ? Math.round((1 - p.hargaDiskon / p.harga) * 100) : 0;
      q.terlaris = p.terjual >= D.TERLARIS_MIN;
      return q;
    });
  }
  function getProduct(id) {
    var list = allProducts();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function getCat(id) {
    for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i];
    return null;
  }
  function catName(id) { var c = getCat(id); return c ? c.nama : ''; }
  // Semua gambar memakai file biasa di folder images/.
  // Gambar utama ada pada p.image; foto tambahan pada p.gallery.
  function img(p, i) {
    var fallback = 'images/ui/no-image.svg';
    if (!p) return fallback;
    if (i > 0 && p.gallery && p.gallery[i - 1]) return p.gallery[i - 1];
    return p.image || fallback;
  }
  function maxDiskon() {
    return allProducts().reduce(function (m, p) { return Math.max(m, p.diskonPersen); }, 0);
  }
  function stockLabel(p) {
    if (p.stok <= 0) return '<span class="p-stock out">Stok habis</span>';
    if (p.stok <= 10) return '<span class="p-stock low">Stok: ' + p.stok + ' (segera habis)</span>';
    return '<span class="p-stock">Stok: ' + p.stok + '</span>';
  }

  /* ============ 3. TOAST ============ */
  function toast(msg, type, link) {
    var box = $('#toasts');
    var el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.innerHTML = icon(type === 'error' || type === 'warn' ? 'alert' : 'check') +
      '<div>' + msg + (link ? ' <a href="' + link.href + '">' + link.text + '</a>' : '') + '</div>';
    box.appendChild(el);
    setTimeout(function () {
      el.classList.add('out');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 320);
    }, 4200);
  }

  /* ============ 4. HEADER & FOOTER ============ */
  var NAV = [
    { id: 'home', href: '#/', label: 'Home' },
    { id: 'produk', href: '#/produk', label: 'Produk' },
    { id: 'kategori', href: '#/kategori', label: 'Kategori' },
    { id: 'tentang', href: '#/tentang', label: 'Tentang Kami' },
    { id: 'kontak', href: '#/kontak', label: 'Kontak' }
  ];

  function renderHeader() {
    $('#header').innerHTML =
      '<div class="promo-bar">' + icon('truck') + '<span>Gratis ongkir min. belanja ' + rupiah(D.GRATIS_ONGKIR_MIN) + ' &nbsp;•&nbsp; Diskon hingga ' + maxDiskon() + '%</span></div>' +
      '<div class="container nav">' +
        '<a class="brand" href="#/" aria-label="BabyCare Store, ke beranda">' + logo() + '<span><b>BabyCare</b> Store</span></a>' +
        '<nav class="nav-links" id="navLinks" aria-label="Menu utama">' +
          NAV.map(function (n) { return '<a href="' + n.href + '" data-nav="' + n.id + '">' + n.label + '</a>'; }).join('') +
        '</nav>' +
        '<form class="nav-search" id="navSearch" role="search">' +
          '<label class="sr" for="navQ">Cari produk</label>' +
          '<input type="search" id="navQ" placeholder="Cari produk bayi…" autocomplete="off">' +
          '<button type="submit" aria-label="Cari">' + icon('search') + '</button>' +
        '</form>' +
        '<div class="nav-icons">' +
          '<a class="icon-btn" href="#/pesanan" aria-label="Riwayat pesanan" title="Riwayat pesanan" data-nav="pesanan">' + icon('receipt') + '</a>' +
          '<a class="icon-btn" href="#/keranjang" aria-label="Keranjang belanja" title="Keranjang" data-nav="keranjang">' + icon('cart') + '<span class="badge" id="cartBadge">0</span></a>' +
          '<button class="icon-btn nav-toggle" id="navToggle" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="navLinks">' + icon('menu') + '</button>' +
        '</div>' +
      '</div>';

    $('#navToggle').addEventListener('click', function () {
      var open = $('#navLinks').classList.toggle('open');
      this.setAttribute('aria-expanded', open ? 'true' : 'false');
      this.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
      this.innerHTML = icon(open ? 'close' : 'menu');
    });
    $('#navSearch').addEventListener('submit', function (e) {
      e.preventDefault();
      var q = $('#navQ').value.trim();
      location.hash = '#/produk' + (q ? '?q=' + encodeURIComponent(q) : '');
      $('#navQ').blur();
    });
    updateBadge();
  }

  function renderFooter() {
    $('#footer').innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div><a class="brand" href="#/">' + logo() + '<span><b>BabyCare</b> Store</span></a>' +
            '<p class="about-text" style="margin-top:14px">Toko perlengkapan bayi yang menyediakan produk berkualitas, aman, dan terjangkau untuk mendampingi tumbuh kembang si kecil.</p>' +
            '<div class="social">' +
              '<a href="#/kontak" aria-label="Instagram BabyCare Store">' + icon('instagram') + '</a>' +
              '<a href="#/kontak" aria-label="Facebook BabyCare Store">' + icon('facebook') + '</a>' +
              '<a href="#/kontak" aria-label="TikTok BabyCare Store">' + icon('music') + '</a>' +
              '<a href="#/kontak" aria-label="WhatsApp BabyCare Store">' + icon('chat') + '</a>' +
            '</div></div>' +
          '<div><h4>Belanja</h4><ul>' +
            '<li><a href="#/produk">Semua Produk</a></li><li><a href="#/kategori">Kategori</a></li>' +
            '<li><a href="#/produk?laris=1">Produk Terlaris</a></li><li><a href="#/keranjang">Keranjang</a></li></ul></div>' +
          '<div><h4>Bantuan</h4><ul>' +
            '<li><a href="#/pesanan">Riwayat Pesanan</a></li><li><a href="#/tentang">Tentang Kami</a></li><li><a href="#/kontak">Hubungi Kami</a></li></ul></div>' +
          '<div><h4>Kontak</h4>' +
            '<div class="contact-line">' + icon('pin') + '<span>Jl. Pelangi No. 21, Jakarta Selatan 12345</span></div>' +
            '<div class="contact-line">' + icon('phone') + '<span>0812-3456-7890</span></div>' +
            '<div class="contact-line">' + icon('mail') + '<span>halo@babycarestore.id</span></div>' +
            '<div class="contact-line">' + icon('clock') + '<span>Setiap hari, 08.00 – 20.00 WIB</span></div></div>' +
        '</div>' +
        '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + ' BabyCare Store. Semua hak dilindungi.</span><span>Dibuat dengan cinta untuk si kecil</span></div>' +
      '</div>';
  }

  function updateBadge(bump) {
    var n = Store.getCart().reduce(function (s, i) { return s + i.qty; }, 0);
    var b = $('#cartBadge');
    if (!b) return;
    b.textContent = n > 99 ? '99+' : n;
    b.style.display = n ? '' : 'none';
    if (bump) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  }

  function setActiveNav(id) {
    $$('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
      if (a.parentNode && a.parentNode.id === 'navLinks') a.classList.toggle('active', a.getAttribute('data-nav') === id);
    });
  }

  /* ============ 5. KOMPONEN PRODUK, KATALOG, DETAIL ============ */
  function badgesHtml(p) {
    var b = '';
    if (p.diskonPersen) b += '<span class="badge-tag tag-disc">-' + p.diskonPersen + '%</span>';
    if (p.terlaris) b += '<span class="badge-tag tag-hot">' + icon('sparkle').replace('class="ic ', 'style="width:13px;height:13px" class="ic ') + ' Terlaris</span>';
    if (p.baru) b += '<span class="badge-tag tag-new">Baru</span>';
    return b ? '<div class="p-badges">' + b + '</div>' : '';
  }
  function priceHtml(p) {
    return '<strong>' + rupiah(p.efektif) + '</strong>' + (p.hargaDiskon ? '<span class="p-old">' + rupiah(p.harga) + '</span>' : '');
  }

  function productCard(p) {
    var out = p.stok <= 0;
    return '<article class="p-card">' +
      '<a class="p-img" href="#/produk/' + p.id + '" aria-label="Lihat detail ' + esc(p.nama) + '">' +
        '<img src="' + img(p) + '" alt="' + esc(p.nama) + '" loading="lazy" width="400" height="400">' +
        badgesHtml(p) + (out ? '<div class="p-soldout"><span>Habis</span></div>' : '') +
      '</a>' +
      '<div class="p-body">' +
        '<span class="p-cat">' + esc(catName(p.kat)) + '</span>' +
        '<h3 class="p-name"><a href="#/produk/' + p.id + '">' + esc(p.nama) + '</a></h3>' +
        '<div class="p-rating">' + stars(p.rating) + '<span>' + p.rating.toFixed(1) + ' · ' + p.terjual + ' terjual</span></div>' +
        '<div class="p-price">' + priceHtml(p) + '</div>' +
        stockLabel(p) +
        '<div class="p-actions">' +
          '<a class="btn btn-soft btn-sm" href="#/produk/' + p.id + '">Lihat Detail</a>' +
          '<button class="btn btn-primary btn-sm" type="button" data-add="' + p.id + '"' + (out ? ' disabled' : '') + '>' + icon('cart') + ' Tambah ke Keranjang</button>' +
        '</div>' +
      '</div></article>';
  }

  function catCard(c) {
    var count = allProducts().filter(function (p) { return p.kat === c.id; }).length;
    return '<a class="cat-card" href="#/produk?kat=' + c.id + '">' +
      '<div class="cat-img"><img src="' + (c.image || 'images/ui/no-image.svg') + '" alt="" loading="lazy" width="400" height="400"></div>' +
      '<span class="cat-count">' + count + ' produk</span>' +
      '<div class="cat-body"><h3>' + esc(c.nama) + '</h3><p>' + esc(c.ket) + '</p></div></a>';
  }

  function pageHead(title, sub, crumbs) {
    var trail = '<a href="#/">Home</a>';
    (crumbs || []).forEach(function (c) { trail += '<span aria-hidden="true">/</span>' + (c.href ? '<a href="' + c.href + '">' + esc(c.label) + '</a>' : '<span aria-current="page">' + esc(c.label) + '</span>'); });
    return '<section class="page-head"><div class="container"><nav class="crumbs" aria-label="Breadcrumb">' + trail + '</nav><h1>' + esc(title) + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div></section>';
  }
  function sectionHead(title, sub, href, linkText) {
    return '<div class="section-head"><div><h2>' + title + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' +
      (href ? '<a class="more" href="' + href + '">' + linkText + ' ' + icon('arrow') + '</a>' : '') + '</div>';
  }
  function emptyState(title, text, btnHtml) {
    return '<div class="empty"><img src="' + 'images/ui/no-image.svg' + '" alt=""><h3>' + title + '</h3><p>' + text + '</p>' + (btnHtml || '') + '</div>';
  }
  function notFound(msg) {
    return '<section class="container page-body">' + emptyState('Ups, halaman tidak ditemukan', msg || 'Halaman yang Anda cari tidak tersedia.', '<a class="btn btn-primary" href="#/">Kembali ke Home</a>') + '</section>';
  }

  /* ---- Home ---- */
  function viewHome() {
    var all = allProducts();
    var avg = (all.reduce(function (s, p) { return s + p.rating; }, 0) / all.length).toFixed(1).replace('.', ',');
    var baru = all.filter(function (p) { return p.baru; }).slice(0, 4);
    var laris = all.slice().sort(function (a, b) { return b.terjual - a.terjual; }).slice(0, 4);

    return '' +
    '<section class="hero"><div class="container hero-grid">' +
      '<div class="hero-copy">' +
        '<span class="pill">' + icon('sparkle') + ' Promo Akhir Tahun · Diskon hingga ' + maxDiskon() + '%</span>' +
        '<h1>Temukan Kebutuhan <em>Terbaik</em> untuk Si Kecil</h1>' +
        '<p class="hero-lead">Pakaian, susu, popok, mainan, sampai stroller — semua perlengkapan bayi pilihan dalam satu toko. Aman, lembut, dan harganya ramah di kantong.</p>' +
        '<div class="hero-cta"><a class="btn btn-primary btn-lg" href="#/produk">Belanja Sekarang ' + icon('arrow') + '</a><a class="btn btn-ghost btn-lg" href="#/kategori">Lihat Kategori</a></div>' +
        '<div class="hero-stats"><div><strong>' + all.length + '+</strong><span>Produk pilihan</span></div><div><strong>' + CATS.length + '</strong><span>Kategori lengkap</span></div><div><strong>' + avg + '/5</strong><span>Rating rata-rata</span></div></div>' +
      '</div>' +
      '<div class="hero-art" aria-hidden="true">' +
        '<div class="hero-card hc-1"><img src="' + 'images/products/piyama.jpg' + '" alt=""></div>' +
        '<div class="hero-card hc-2"><img src="' + 'images/products/jumper.jpg' + '" alt=""></div>' +
        '<div class="hero-card hc-3"><img src="' + 'images/products/settopii.png' + '" alt=""></div>' +
        '<div class="hero-card hc-4"><img src="' + 'images/products/minyakbayi.png' + '" alt=""></div>' +
        '<span class="hero-chip c1">' + icon('shield') + ' Aman &amp; teruji</span>' +
        '<span class="hero-chip c2">' + icon('truck') + ' Kirim cepat</span>' +
      '</div>' +
    '</div></section>' +

    '<section class="container"><div class="features">' +
      feature('f-pink', 'shield', 'Produk Berkualitas', 'Bahan lembut, BPA-free, dan dipilih khusus untuk kulit sensitif bayi.') +
      feature('f-blue', 'tag', 'Harga Terjangkau', 'Harga bersahabat dengan diskon dan promo setiap bulan.') +
      feature('f-yellow', 'truck', 'Pengiriman Cepat', 'Pesanan diproses cepat dan dikemas aman sampai ke rumah.') +
      feature('f-mint', 'heart', 'Layanan Ramah', 'Tim kami siap membantu memilih kebutuhan si kecil.') +
    '</div></section>' +

    '<section class="section container">' + sectionHead('Belanja per Kategori', 'Temukan kebutuhan si kecil dengan lebih cepat', '#/kategori', 'Semua kategori') +
      '<div class="cat-grid">' + CATS.map(catCard).join('') + '</div></section>' +

    '<section class="section container">' + sectionHead('Promo &amp; Diskon', 'Penawaran spesial yang tidak boleh terlewat') +
      '<div class="promo-grid">' +
        '<div class="promo-card promo-a"><span class="pill">' + icon('gift') + ' Promo Akhir Tahun</span>' +
          '<h2 style="margin-top:14px">Diskon hingga</h2><div class="off">' + maxDiskon() + '%</div>' +
          '<p>Untuk botol susu, selimut, jumper, dan produk pilihan lainnya. Berakhir dalam:</p>' +
          '<div class="countdown" id="countdown" aria-label="Hitung mundur promo"><div><strong id="cdD">00</strong><span>Hari</span></div><div><strong id="cdH">00</strong><span>Jam</span></div><div><strong id="cdM">00</strong><span>Menit</span></div><div><strong id="cdS">00</strong><span>Detik</span></div></div>' +
          '<a class="btn btn-primary" href="#/produk?urut=diskon">Lihat Produk Diskon ' + icon('arrow') + '</a></div>' +
        '<div class="promo-card promo-b"><span class="pill">' + icon('truck') + ' Gratis Ongkir</span>' +
          '<h2 style="margin-top:14px">Belanja ' + rupiah(D.GRATIS_ONGKIR_MIN) + ' lebih hemat</h2>' +
          '<p>Nikmati gratis ongkos kirim untuk setiap pembelian minimal ' + rupiah(D.GRATIS_ONGKIR_MIN) + '. Lengkapi kebutuhan si kecil sekaligus!</p>' +
          '<div><a class="btn btn-blue" href="#/produk">Mulai Belanja</a></div></div>' +
      '</div></section>' +

    '<section class="section container">' + sectionHead('Produk Terbaru', 'Koleksi baru untuk si kecil', '#/produk?urut=baru', 'Lihat semua') +
      '<div class="grid products">' + baru.map(productCard).join('') + '</div></section>' +

    '<section class="section container">' + sectionHead('Produk Terlaris', 'Paling banyak dipilih orang tua', '#/produk?laris=1', 'Lihat semua') +
      '<div class="grid products">' + laris.map(productCard).join('') + '</div></section>';
  }
  function feature(cls, ic, title, text) {
    return '<div class="feature"><div class="f-ic ' + cls + '">' + icon(ic) + '</div><div><h3>' + title + '</h3><p>' + text + '</p></div></div>';
  }
  function mountHome() {
    var now = new Date();
    var target = new Date(now.getFullYear(), 11, 31, 23, 59, 59);
    if (target - now <= 0) target = new Date(now.getFullYear() + 1, 11, 31, 23, 59, 59);
    function tick() {
      var diff = Math.max(0, target - new Date());
      var parts = { cdD: Math.floor(diff / 86400000), cdH: Math.floor(diff / 3600000) % 24, cdM: Math.floor(diff / 60000) % 60, cdS: Math.floor(diff / 1000) % 60 };
      for (var id in parts) { var el = document.getElementById(id); if (el) el.textContent = String(parts[id]).padStart(2, '0'); }
    }
    tick();
    var t = setInterval(tick, 1000);
    return function () { clearInterval(t); };
  }

  /* ---- Kategori ---- */
  function viewKategori() {
    return pageHead('Kategori Produk', 'Pilih kategori untuk melihat produk yang sesuai', [{ label: 'Kategori' }]) +
      '<section class="container page-body"><div class="cat-grid">' + CATS.map(catCard).join('') + '</div></section>';
  }

  /* ---- Katalog ---- */
  var PRICE_OPTS = [['', 'Semua harga'], ['u50', 'Di bawah Rp50.000'], ['50-100', 'Rp50.000 – Rp100.000'], ['100-250', 'Rp100.000 – Rp250.000'], ['o250', 'Di atas Rp250.000']];
  var SORT_OPTS = [['relevan', 'Paling relevan'], ['laris', 'Terlaris'], ['baru', 'Terbaru'], ['diskon', 'Diskon terbesar'], ['termurah', 'Harga terendah'], ['termahal', 'Harga tertinggi'], ['rating', 'Rating tertinggi']];

  function readFilters(q) {
    return { q: q.q || '', kat: q.kat || '', harga: q.harga || '', urut: q.urut || 'relevan', laris: q.laris === '1' };
  }
  function optionsHtml(opts, cur) {
    return opts.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === cur ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('');
  }

  function viewProduk(r) {
    var f = readFilters(r.query);
    return pageHead('Katalog Produk', 'Cari dan filter perlengkapan bayi sesuai kebutuhan Anda', [{ label: 'Produk' }]) +
    '<section class="container page-body">' +
      '<div class="filters card-box" role="search">' +
        '<div class="field search-field"><label for="fQ"><span>Cari produk</span></label><div class="input-wrap">' + icon('search') + '<input type="search" id="fQ" placeholder="Cari baju, botol, popok…" value="' + esc(f.q) + '" autocomplete="off"></div></div>' +
        '<div class="field"><label for="fKat"><span>Kategori</span></label><select id="fKat"><option value="">Semua kategori</option>' +
          CATS.map(function (c) { return '<option value="' + c.id + '"' + (c.id === f.kat ? ' selected' : '') + '>' + esc(c.nama) + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label for="fHarga"><span>Harga</span></label><select id="fHarga">' + optionsHtml(PRICE_OPTS, f.harga) + '</select></div>' +
        '<div class="field"><label for="fUrut"><span>Urutkan</span></label><select id="fUrut">' + optionsHtml(SORT_OPTS, f.urut) + '</select></div>' +
        '<label class="chip-toggle"><input type="checkbox" id="fLaris"' + (f.laris ? ' checked' : '') + '><span>' + icon('sparkle') + ' Produk Terlaris</span></label>' +
        '<button class="btn btn-ghost" type="button" id="fReset">Reset</button>' +
      '</div>' +
      '<div class="cat-pills" id="catPills" role="group" aria-label="Filter cepat kategori"></div>' +
      '<div class="result-bar"><p id="resCount" aria-live="polite"></p></div>' +
      '<div class="grid products" id="prodGrid"></div>' +
    '</section>';
  }

  function filterProducts(f) {
    var terms = f.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var list = allProducts().filter(function (p) {
      if (f.kat && p.kat !== f.kat) return false;
      if (f.laris && !p.terlaris) return false;
      if (terms.length) {
        var hay = (p.nama + ' ' + catName(p.kat) + ' ' + p.deskripsi).toLowerCase();
        for (var i = 0; i < terms.length; i++) if (hay.indexOf(terms[i]) === -1) return false;
      }
      var x = p.efektif;
      if (f.harga === 'u50' && x >= 50000) return false;
      if (f.harga === '50-100' && (x < 50000 || x > 100000)) return false;
      if (f.harga === '100-250' && (x < 100000 || x > 250000)) return false;
      if (f.harga === 'o250' && x <= 250000) return false;
      return true;
    });
    var by = {
      laris: function (a, b) { return b.terjual - a.terjual; },
      baru: function (a, b) { return (b.baru ? 1 : 0) - (a.baru ? 1 : 0) || b.terjual - a.terjual; },
      diskon: function (a, b) { return b.diskonPersen - a.diskonPersen; },
      termurah: function (a, b) { return a.efektif - b.efektif; },
      termahal: function (a, b) { return b.efektif - a.efektif; },
      rating: function (a, b) { return b.rating - a.rating || b.terjual - a.terjual; }
    };
    if (by[f.urut]) list.sort(by[f.urut]);
    return list;
  }

  function mountProduk(r) {
    var f = readFilters(r.query);
    var timer = null;

    function pillsHtml() {
      var h = '<button type="button" class="pill-btn' + (!f.kat ? ' active' : '') + '" data-pill="" aria-pressed="' + (!f.kat) + '">Semua</button>';
      CATS.forEach(function (c) {
        h += '<button type="button" class="pill-btn' + (f.kat === c.id ? ' active' : '') + '" data-pill="' + c.id + '" aria-pressed="' + (f.kat === c.id) + '">' + esc(c.nama) + '</button>';
      });
      return h;
    }
    function syncUrl() {
      var qs = [];
      if (f.q.trim()) qs.push('q=' + encodeURIComponent(f.q.trim()));
      if (f.kat) qs.push('kat=' + f.kat);
      if (f.harga) qs.push('harga=' + f.harga);
      if (f.urut !== 'relevan') qs.push('urut=' + f.urut);
      if (f.laris) qs.push('laris=1');
      try { history.replaceState(null, '', '#/produk' + (qs.length ? '?' + qs.join('&') : '')); } catch (e) { /* diabaikan */ }
    }
    function apply() {
      var list = filterProducts(f);
      $('#prodGrid').innerHTML = list.length ? list.map(productCard).join('') :
        emptyState('Produk tidak ditemukan', 'Coba ubah kata kunci atau longgarkan filter yang dipakai.', '<button class="btn btn-primary" type="button" id="emptyReset">Reset filter</button>');
      $('#resCount').textContent = 'Menampilkan ' + list.length + ' produk' + (f.kat ? ' di ' + catName(f.kat) : '');
      $('#catPills').innerHTML = pillsHtml();
      var er = $('#emptyReset'); if (er) er.addEventListener('click', reset);
      syncUrl();
    }
    function reset() {
      f = readFilters({});
      $('#fQ').value = ''; $('#fKat').value = ''; $('#fHarga').value = ''; $('#fUrut').value = 'relevan'; $('#fLaris').checked = false;
      apply();
    }

    $('#fQ').addEventListener('input', function () {
      clearTimeout(timer);
      var v = this.value;
      timer = setTimeout(function () { f.q = v; apply(); }, 150);
    });
    $('#fKat').addEventListener('change', function () { f.kat = this.value; apply(); });
    $('#fHarga').addEventListener('change', function () { f.harga = this.value; apply(); });
    $('#fUrut').addEventListener('change', function () { f.urut = this.value; apply(); });
    $('#fLaris').addEventListener('change', function () { f.laris = this.checked; apply(); });
    $('#fReset').addEventListener('click', reset);
    $('#catPills').addEventListener('click', function (e) {
      var b = e.target.closest('[data-pill]');
      if (!b) return;
      f.kat = b.getAttribute('data-pill');
      $('#fKat').value = f.kat;
      apply();
    });
    apply();
    return function () { clearTimeout(timer); };
  }

  /* ---- Detail produk ---- */
  function viewDetail(id) {
    var p = getProduct(id);
    if (!p) return notFound('Produk yang Anda cari tidak ditemukan atau sudah tidak tersedia.');
    var out = p.stok <= 0;
    var rows = [['Kategori', catName(p.kat)], ['Stok', out ? 'Habis' : p.stok + ' tersedia'], ['Kode produk', p.id.toUpperCase()]];
    for (var k in p.info) rows.push([k.replace(/_/g, ' '), p.info[k]]);
    var related = allProducts().filter(function (x) { return x.kat === p.kat && x.id !== p.id; }).slice(0, 4);

    var variasi = '';
    if (p.variasi) {
      variasi = '<fieldset class="opt-group"><legend>' + esc(p.variasi.label) + '</legend><div class="opts">' +
        p.variasi.opsi.map(function (o, i) {
          return '<label class="opt"><input type="radio" name="variasi" value="' + esc(o) + '"' + (i === 0 ? ' checked' : '') + '><span>' + esc(o) + '</span></label>';
        }).join('') + '</div></fieldset>';
    }

    return pageHead('Detail Produk', '', [{ label: 'Produk', href: '#/produk' }, { label: catName(p.kat), href: '#/produk?kat=' + p.kat }, { label: p.nama }]) +
    '<section class="container page-body">' +
      '<div class="detail">' +
        '<div class="gallery">' +
          '<div class="gallery-main"><img id="mainImg" src="' + img(p, 0) + '" alt="' + esc(p.nama) + '" width="600" height="600">' + badgesHtml(p) + '</div>' +
          '<div class="thumbs" role="group" aria-label="Galeri foto produk">' +
            [0, 1, 2].map(function (i) {
              return '<button type="button" class="thumb' + (i === 0 ? ' active' : '') + '" data-thumb="' + i + '" data-src="' + img(p, i) + '" aria-label="Foto ' + (i + 1) + '"><img src="' + img(p, i) + '" alt=""></button>';
            }).join('') + '</div>' +
        '</div>' +
        '<div class="d-info">' +
          '<span class="p-cat">' + esc(catName(p.kat)) + '</span>' +
          '<h2 style="font-size:clamp(1.5rem,3vw,2.1rem);margin:6px 0 10px">' + esc(p.nama) + '</h2>' +
          '<div class="d-rating">' + stars(p.rating) + '<span>' + p.rating.toFixed(1) + '</span><span>·</span><span>' + p.terjual + ' terjual</span></div>' +
          '<div class="d-price">' + priceHtml(p) + (p.diskonPersen ? '<span class="badge-tag tag-disc">Hemat ' + p.diskonPersen + '%</span>' : '') + '</div>' +
          '<p class="d-desc">' + esc(p.deskripsi) + '</p>' +
          '<form id="detailForm" data-id="' + p.id + '" novalidate>' + variasi +
            '<div class="d-buy"><div><span class="opt-label" id="qtyLabel">Jumlah</span>' +
              '<div class="qty" role="group" aria-labelledby="qtyLabel">' +
                '<button type="button" data-qty-step="-1" aria-label="Kurangi jumlah"' + (out ? ' disabled' : '') + '>' + icon('minus') + '</button>' +
                '<input type="number" id="dQty" value="1" min="1" max="' + Math.max(1, p.stok) + '" inputmode="numeric" aria-label="Jumlah dibeli"' + (out ? ' disabled' : '') + '>' +
                '<button type="button" data-qty-step="1" aria-label="Tambah jumlah"' + (out ? ' disabled' : '') + '>' + icon('plus') + '</button></div></div>' +
              '<span class="stock-note">' + (out ? 'Stok habis' : 'Tersedia ' + p.stok + ' item') + '</span></div>' +
            '<div class="d-actions">' +
              '<button class="btn btn-primary btn-lg" type="button" data-add-detail' + (out ? ' disabled' : '') + '>' + icon('cart') + ' Tambah ke Keranjang</button>' +
              '<button class="btn btn-blue btn-lg" type="button" data-buy-now' + (out ? ' disabled' : '') + '>Beli Sekarang</button>' +
            '</div>' +
          '</form>' +
          '<div class="perks"><div>' + icon('shield') + 'Produk aman &amp; teruji</div><div>' + icon('truck') + 'Pengiriman cepat</div><div>' + icon('package') + 'Dikemas rapi</div></div>' +
        '</div>' +
      '</div>' +
      '<div class="spec-card card-box"><h2 style="font-size:1.35rem">Informasi Produk</h2><table class="spec"><tbody>' +
        rows.map(function (rw) { return '<tr><th scope="row">' + esc(rw[0]) + '</th><td>' + esc(rw[1]) + '</td></tr>'; }).join('') +
      '</tbody></table></div>' +
      (related.length ? '<div class="section" style="padding-top:48px">' + sectionHead('Produk Serupa', 'Lainnya dari kategori ' + esc(catName(p.kat))) + '<div class="grid products">' + related.map(productCard).join('') + '</div></div>' : '') +
    '</section>';
  }

  function mountDetail() {
    var form = $('#detailForm');
    if (!form) return;
    var input = $('#dQty');
    var max = parseInt(input.max, 10) || 1;
    function clamp() {
      var v = parseInt(input.value, 10);
      if (isNaN(v) || v < 1) v = 1;
      if (v > max) { v = max; toast('Jumlah maksimal sesuai stok: ' + max + ' item.', 'warn'); }
      input.value = v;
    }
    input.addEventListener('change', clamp);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); clamp(); } });
  }

  /* ============ 6. KERANJANG ============ */
  function addToCart(id, variasi, qty) {
    var p = getProduct(id);
    if (!p) return false;
    if (p.stok <= 0) { toast('Maaf, <b>' + esc(p.nama) + '</b> sedang habis.', 'error'); return false; }
    var cart = Store.getCart();
    var key = id + '|' + (variasi || '');
    var inCart = cart.filter(function (i) { return i.id === id; }).reduce(function (s, i) { return s + i.qty; }, 0);
    if (inCart + qty > p.stok) {
      toast('Stok <b>' + esc(p.nama) + '</b> tinggal ' + p.stok + '. Di keranjang sudah ada ' + inCart + '.', 'warn');
      return false;
    }
    var ex = cart.filter(function (i) { return i.key === key; })[0];
    if (ex) ex.qty += qty; else cart.push({ key: key, id: id, variasi: variasi || '', qty: qty });
    Store.saveCart(cart);
    updateBadge(true);
    toast('<b>' + esc(p.nama) + '</b>' + (variasi ? ' (' + esc(variasi) + ')' : '') + ' ditambahkan ke keranjang.', '', { href: '#/keranjang', text: 'Lihat keranjang' });
    return true;
  }

  function cartDetailed() {
    var items = [], subtotal = 0, hemat = 0, count = 0;
    Store.getCart().forEach(function (c) {
      var p = getProduct(c.id);
      if (!p) return;
      var sub = p.efektif * c.qty;
      subtotal += sub; hemat += (p.harga - p.efektif) * c.qty; count += c.qty;
      items.push({ key: c.key, p: p, variasi: c.variasi, qty: c.qty, sub: sub });
    });
    var ongkir = items.length === 0 ? 0 : (subtotal >= D.GRATIS_ONGKIR_MIN ? 0 : D.ONGKIR);
    return { items: items, subtotal: subtotal, hemat: hemat, ongkir: ongkir, total: subtotal + ongkir, count: count };
  }

  function viewCart() {
    var c = cartDetailed();
    var head = pageHead('Keranjang Belanja', c.count ? c.count + ' item siap dibeli' : 'Belum ada produk di keranjang', [{ label: 'Keranjang' }]);
    if (!c.items.length) {
      return head + '<section class="container page-body">' + emptyState('Keranjang Anda masih kosong', 'Yuk, pilih perlengkapan terbaik untuk si kecil terlebih dahulu.', '<a class="btn btn-primary" href="#/produk">Mulai Belanja</a>') + '</section>';
    }
    var kurang = Math.max(0, D.GRATIS_ONGKIR_MIN - c.subtotal);
    var pct = Math.min(100, Math.round(c.subtotal / D.GRATIS_ONGKIR_MIN * 100));
    return head + '<section class="container page-body"><div class="cart-layout">' +
      '<div class="cart-list">' + c.items.map(function (it) {
        var p = it.p;
        return '<div class="cart-item">' +
          '<a class="ci-img" href="#/produk/' + p.id + '"><img src="' + img(p) + '" alt="' + esc(p.nama) + '" width="96" height="96"></a>' +
          '<div class="ci-info"><h3><a href="#/produk/' + p.id + '">' + esc(p.nama) + '</a></h3>' +
            '<div class="ci-meta">' + esc(catName(p.kat)) + (it.variasi ? ' · ' + esc(p.variasi ? p.variasi.label : 'Varian') + ': ' + esc(it.variasi) : '') + '</div>' +
            '<div class="ci-ctrl"><span class="ci-unit">' + rupiah(p.efektif) + '</span>' +
              '<div class="qty" role="group" aria-label="Jumlah ' + esc(p.nama) + '">' +
                '<button type="button" data-cart="dec" data-key="' + esc(it.key) + '" aria-label="Kurangi jumlah">' + icon('minus') + '</button>' +
                '<output aria-live="polite">' + it.qty + '</output>' +
                '<button type="button" data-cart="inc" data-key="' + esc(it.key) + '" aria-label="Tambah jumlah">' + icon('plus') + '</button></div></div></div>' +
          '<div class="ci-side"><div class="ci-sub"><small>Subtotal</small>' + rupiah(it.sub) + '</div>' +
            '<button type="button" class="del-btn" data-cart="del" data-key="' + esc(it.key) + '" aria-label="Hapus ' + esc(p.nama) + ' dari keranjang">' + icon('trash') + ' Hapus</button></div>' +
        '</div>';
      }).join('') +
        '<div class="cart-actions"><a class="btn btn-ghost" href="#/produk">Lanjutkan Belanja</a><button type="button" class="btn btn-ghost" data-cart="clear">' + icon('trash') + ' Kosongkan Keranjang</button></div></div>' +
      '<aside class="summary card-box" aria-label="Ringkasan belanja"><h2>Ringkasan Belanja</h2>' +
        '<div class="free-ship">' + (kurang > 0 ? 'Belanja ' + rupiah(kurang) + ' lagi untuk <b>gratis ongkir</b>' : 'Selamat! Anda mendapat <b>gratis ongkir</b>') + '<div class="bar"><i style="width:' + pct + '%"></i></div></div>' +
        '<div class="sum-row"><span>Total harga (' + c.count + ' item)</span><span>' + rupiah(c.subtotal + c.hemat) + '</span></div>' +
        (c.hemat ? '<div class="sum-row save"><span>Hemat dari diskon</span><span>-' + rupiah(c.hemat) + '</span></div>' : '') +
        '<div class="sum-row"><span>Ongkos kirim</span><span>' + (c.ongkir ? rupiah(c.ongkir) : 'Gratis') + '</span></div>' +
        '<div class="sum-row total"><span>Total</span><strong>' + rupiah(c.total) + '</strong></div>' +
        '<a class="btn btn-primary btn-lg btn-block" href="#/checkout">Checkout</a>' +
        '<a class="btn btn-ghost btn-block" href="#/produk">Lanjutkan Belanja</a>' +
      '</aside></div></section>';
  }

  function cartAction(act, key) {
    var cart = Store.getCart();
    var it = cart.filter(function (i) { return i.key === key; })[0];
    if (act === 'clear') { cart = []; toast('Keranjang dikosongkan.'); }
    else if (it) {
      var p = getProduct(it.id);
      if (act === 'inc') {
        var total = cart.filter(function (i) { return i.id === it.id; }).reduce(function (s, i) { return s + i.qty; }, 0);
        if (p && total >= p.stok) { toast('Stok tersedia hanya ' + p.stok + ' item.', 'warn'); return; }
        it.qty += 1;
      } else if (act === 'dec') {
        it.qty -= 1;
        if (it.qty <= 0) cart = cart.filter(function (i) { return i.key !== key; });
      } else if (act === 'del') {
        cart = cart.filter(function (i) { return i.key !== key; });
        toast('Produk dihapus dari keranjang.');
      }
    }
    Store.saveCart(cart);
    updateBadge();
    render(true);
  }

  /* ============ 7. CHECKOUT, KONFIRMASI, RIWAYAT ============ */
  var PAY = [
    { id: 'transfer', label: 'Transfer Bank', sub: 'BCA, Mandiri, BNI', ic: 'bank' },
    { id: 'va', label: 'Virtual Account', sub: 'Konfirmasi otomatis', ic: 'card' },
    { id: 'ewallet', label: 'E-Wallet', sub: 'GoPay, OVO, DANA', ic: 'wallet' },
    { id: 'cod', label: 'Bayar di Tempat (COD)', sub: 'Bayar saat barang tiba', ic: 'cash' }
  ];
  function payById(id) { return PAY.filter(function (p) { return p.id === id; })[0] || PAY[0]; }

  function miniItems(items) {
    return '<div class="mini-list">' + items.map(function (it) {
      return '<div class="mini-item"><img src="' + it.src + '" alt="" width="56" height="56"><div><h4>' + esc(it.nama) + '</h4><small>' + (it.variasi ? esc(it.variasi) + ' · ' : '') + it.qty + ' × ' + rupiah(it.harga) + '</small></div><span class="price">' + rupiah(it.harga * it.qty) + '</span></div>';
    }).join('') + '</div>';
  }

  function viewCheckout() {
    var c = cartDetailed();
    var head = pageHead('Checkout', 'Lengkapi data pengiriman dan pilih metode pembayaran', [{ label: 'Keranjang', href: '#/keranjang' }, { label: 'Checkout' }]);
    if (!c.items.length) {
      return head + '<section class="container page-body">' + emptyState('Tidak ada produk untuk di-checkout', 'Tambahkan produk ke keranjang terlebih dahulu.', '<a class="btn btn-primary" href="#/produk">Mulai Belanja</a>') + '</section>';
    }
    var pr = Store.getProfile();
    function fld(id, label, type, extra, full, val) {
      return '<div class="field' + (full ? ' full' : '') + '"><label for="' + id + '"><span>' + label + ' <span class="req" aria-hidden="true">*</span></span></label>' +
        (type === 'textarea' ? '<textarea id="' + id + '" name="' + id + '" ' + extra + '>' + esc(val || '') + '</textarea>' : '<input id="' + id + '" name="' + id + '" type="' + type + '" value="' + esc(val || '') + '" ' + extra + '>') +
        '<p class="err" id="err-' + id + '" role="alert"></p></div>';
    }
    return head + '<section class="container page-body"><form class="checkout-layout" id="checkoutForm" novalidate>' +
      '<div>' +
        '<div class="form-card card-box"><h2><span class="step-num">1</span> Data Pembeli &amp; Pengiriman</h2><div class="form-grid">' +
          fld('nama', 'Nama lengkap', 'text', 'autocomplete="name" placeholder="Contoh: Siti Aisyah" required', true, pr.nama) +
          fld('telepon', 'Nomor telepon', 'tel', 'autocomplete="tel" inputmode="tel" placeholder="08xxxxxxxxxx" required', true, pr.telepon) +
          fld('alamat', 'Alamat lengkap', 'textarea', 'autocomplete="street-address" placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan" required', true, pr.alamat) +
          fld('kota', 'Kota', 'text', 'autocomplete="address-level2" placeholder="Contoh: Jakarta Selatan" required', false, pr.kota) +
          fld('kodepos', 'Kode pos', 'text', 'autocomplete="postal-code" inputmode="numeric" maxlength="5" placeholder="5 digit" required', false, pr.kodepos) +
          '<div class="field full"><label for="catatan"><span>Catatan pesanan (opsional)</span></label><textarea id="catatan" name="catatan" placeholder="Contoh: titip ke satpam, kirim sore hari"></textarea></div>' +
        '</div></div>' +
        '<div class="form-card card-box"><h2><span class="step-num">2</span> Metode Pembayaran</h2>' +
          '<fieldset style="border:0;padding:0;margin:0"><legend class="sr">Pilih metode pembayaran</legend><div class="pay-options">' +
          PAY.map(function (m, i) {
            return '<div class="pay-opt"><input type="radio" name="bayar" id="pay-' + m.id + '" value="' + m.id + '"' + (i === 0 ? ' checked' : '') + '><label for="pay-' + m.id + '"><span class="pay-ic">' + icon(m.ic) + '</span><span><strong>' + m.label + '</strong><small>' + m.sub + '</small></span></label></div>';
          }).join('') + '</div></fieldset></div>' +
      '</div>' +
      '<aside class="summary card-box" aria-label="Ringkasan pesanan"><h2>Ringkasan Pesanan</h2>' +
        miniItems(c.items.map(function (i) { return { nama: i.p.nama, variasi: i.variasi, qty: i.qty, harga: i.p.efektif, src: img(i.p) }; })) +
        '<div class="sum-row"><span>Subtotal</span><span>' + rupiah(c.subtotal) + '</span></div>' +
        (c.hemat ? '<div class="sum-row save"><span>Hemat dari diskon</span><span>-' + rupiah(c.hemat) + '</span></div>' : '') +
        '<div class="sum-row"><span>Ongkos kirim</span><span>' + (c.ongkir ? rupiah(c.ongkir) : 'Gratis') + '</span></div>' +
        '<div class="sum-row total"><span>Total pembayaran</span><strong>' + rupiah(c.total) + '</strong></div>' +
        '<button class="btn btn-primary btn-lg btn-block" type="submit" id="submitOrder">Buat Pesanan</button>' +
        '<a class="btn btn-ghost btn-block" href="#/keranjang">Kembali ke Keranjang</a>' +
      '</aside></form></section>';
  }

  var VALID = {
    nama: function (v) { return v.trim().length >= 3 ? '' : 'Nama lengkap minimal 3 karakter.'; },
    telepon: function (v) { return /^(\+62|62|0)8[0-9]{7,11}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Masukkan nomor telepon yang valid, contoh 081234567890.'; },
    alamat: function (v) { return v.trim().length >= 10 ? '' : 'Alamat lengkap minimal 10 karakter.'; },
    kota: function (v) { return v.trim().length >= 3 ? '' : 'Kota wajib diisi.'; },
    kodepos: function (v) { return /^\d{5}$/.test(v.trim()) ? '' : 'Kode pos harus 5 digit angka.'; }
  };
  function setErr(id, msg) {
    var el = document.getElementById(id); var er = document.getElementById('err-' + id);
    if (!el || !er) return;
    er.textContent = msg;
    el.parentNode.classList.toggle('has-error', !!msg);
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  }

  function mountCheckout() {
    var form = $('#checkoutForm');
    if (!form) return;
    Object.keys(VALID).forEach(function (id) {
      var el = document.getElementById(id);
      el.addEventListener('blur', function () { setErr(id, VALID[id](el.value)); });
      el.addEventListener('input', function () { if (el.parentNode.classList.contains('has-error')) setErr(id, VALID[id](el.value)); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null;
      Object.keys(VALID).forEach(function (id) {
        var msg = VALID[id](document.getElementById(id).value);
        setErr(id, msg);
        if (msg && !first) first = id;
      });
      if (first) { document.getElementById(first).focus(); toast('Mohon lengkapi data yang masih salah.', 'warn'); return; }
      placeOrder();
    });
  }

  function genOrderId() {
    var d = new Date(), id;
    var ymd = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    do { id = 'BC-' + ymd + '-' + String(Math.floor(1000 + Math.random() * 9000)); } while (Store.findOrder(id));
    return id;
  }

  function placeOrder() {
    var c = cartDetailed();
    if (!c.items.length) { toast('Keranjang kosong.', 'error'); return; }
    // validasi stok terakhir
    var need = {};
    c.items.forEach(function (i) { need[i.p.id] = (need[i.p.id] || 0) + i.qty; });
    for (var pid in need) {
      var p = getProduct(pid);
      if (!p || need[pid] > p.stok) { toast('Stok <b>' + esc(p ? p.nama : pid) + '</b> tidak mencukupi. Silakan perbarui keranjang.', 'error', { href: '#/keranjang', text: 'Ke keranjang' }); return; }
    }
    var pay = payById(($('input[name="bayar"]:checked') || {}).value);
    var buyer = {
      nama: $('#nama').value.trim(), telepon: $('#telepon').value.trim(), alamat: $('#alamat').value.trim(),
      kota: $('#kota').value.trim(), kodepos: $('#kodepos').value.trim(), catatan: $('#catatan').value.trim()
    };
    var order = {
      id: genOrderId(), tanggal: new Date().toISOString(),
      status: pay.id === 'cod' ? 'Diproses' : 'Menunggu Pembayaran',
      pembeli: buyer, metode: pay.label, metodeId: pay.id,
      subtotal: c.subtotal, ongkir: c.ongkir, total: c.total,
      items: c.items.map(function (i) { return { id: i.p.id, nama: i.p.nama, variasi: i.variasi, harga: i.p.efektif, qty: i.qty, image: i.p.image }; })
    };
    // kurangi stok
    var sm = Store.getStock();
    for (var id in need) { var cur = getProduct(id); sm[id] = cur.stok - need[id]; }
    Store.saveStock(sm);
    Store.saveProfile({ nama: buyer.nama, telepon: buyer.telepon, alamat: buyer.alamat, kota: buyer.kota, kodepos: buyer.kodepos });
    Store.addOrder(order);
    Store.clearCart();
    updateBadge();
    toast('Pesanan <b>' + order.id + '</b> berhasil dibuat!');
    location.hash = '#/konfirmasi/' + order.id + '?baru=1';
  }

  function orderItemsHtml(o) {
    return miniItems(o.items.map(function (i) {
      var product = getProduct(i.id);
      return { nama: i.nama, variasi: i.variasi, qty: i.qty, harga: i.harga,
        src: i.image || (product ? img(product) : 'images/ui/no-image.svg') };
    }));
  }
  function statusBadge(s) { return '<span class="status st-' + Math.max(0, Store.STATUS.indexOf(s)) + '">' + esc(s) + '</span>'; }

  function payInstruction(o) {
    var t = {
      transfer: 'Transfer <b>' + rupiah(o.total) + '</b> ke rekening <b>BCA 0000 0000 00</b> a.n. BabyCare Store, lalu konfirmasi pembayaran melalui halaman Kontak.',
      va: 'Bayar <b>' + rupiah(o.total) + '</b> ke nomor Virtual Account <b>8800 0000 0000</b>. Pembayaran akan terkonfirmasi otomatis.',
      ewallet: 'Selesaikan pembayaran <b>' + rupiah(o.total) + '</b> melalui aplikasi E-Wallet pilihan Anda.',
      cod: 'Siapkan uang pas <b>' + rupiah(o.total) + '</b>. Pembayaran dilakukan kepada kurir saat pesanan tiba.'
    };
    var mid = o.metodeId || 'transfer';
    return '<div class="pay-note">' + (t[mid] || t.transfer) + '<br><small>Instruksi di atas hanya contoh untuk demo aplikasi.</small></div>';
  }

  function viewKonfirmasi(id, query) {
    var o = Store.findOrder(id);
    if (!o) return notFound('Pesanan dengan nomor ' + esc(id) + ' tidak ditemukan.');
    var fresh = query.baru === '1';
    var idx = Store.STATUS.indexOf(o.status);
    var steps = Store.STATUS.map(function (s, i) {
      return '<div class="step' + (i < idx ? ' done' : i === idx ? ' current' : '') + '"' + (i === idx ? ' aria-current="step"' : '') + '>' + esc(s) + '</div>';
    }).join('');
    return pageHead(fresh ? 'Konfirmasi Pesanan' : 'Detail Pesanan', '', [{ label: 'Pesanan', href: '#/pesanan' }, { label: o.id }]).replace('<p></p>', '') +
    '<section class="container page-body">' +
      '<div class="success-hero"><div class="success-ic">' + icon('check') + '</div>' +
        '<h2>' + (fresh ? 'Pesanan Berhasil Dibuat!' : 'Pesanan ' + esc(o.id)) + '</h2>' +
        '<p style="color:var(--ink-2)">' + (fresh ? 'Terima kasih, ' + esc(o.pembeli.nama) + '! Pesanan Anda sudah kami terima.' : 'Dipesan pada ' + fmtDate(o.tanggal)) + '</p>' +
        '<span class="order-no">' + esc(o.id) + '</span></div>' +
      '<div class="order-layout">' +
        '<div>' +
          '<div class="form-card card-box"><h2>Status Pesanan</h2><div class="stepper" role="list">' + steps + '</div><p style="margin:14px 0 0">Status saat ini: ' + statusBadge(o.status) + '</p></div>' +
          '<div class="form-card card-box"><h2>Produk yang Dibeli</h2>' + orderItemsHtml(o) +
            '<div class="sum-row"><span>Subtotal</span><span>' + rupiah(o.subtotal != null ? o.subtotal : o.total - o.ongkir) + '</span></div>' +
            '<div class="sum-row"><span>Ongkos kirim</span><span>' + (o.ongkir ? rupiah(o.ongkir) : 'Gratis') + '</span></div>' +
            '<div class="sum-row total"><span>Total pembayaran</span><strong>' + rupiah(o.total) + '</strong></div></div>' +
        '</div>' +
        '<aside><div class="form-card card-box"><h2>Informasi Pesanan</h2><dl class="info-list">' +
          '<div><dt>Tanggal pesanan</dt><dd>' + fmtDate(o.tanggal) + '</dd></div>' +
          '<div><dt>Penerima</dt><dd>' + esc(o.pembeli.nama) + '<br>' + esc(o.pembeli.telepon) + '</dd></div>' +
          '<div><dt>Alamat pengiriman</dt><dd>' + esc(o.pembeli.alamat) + '<br>' + esc(o.pembeli.kota) + ' ' + esc(o.pembeli.kodepos) + '</dd></div>' +
          (o.pembeli.catatan ? '<div><dt>Catatan</dt><dd>' + esc(o.pembeli.catatan) + '</dd></div>' : '') +
          '<div><dt>Metode pembayaran</dt><dd>' + esc(o.metode) + '</dd></div>' +
        '</dl></div>' +
        (o.status === 'Menunggu Pembayaran' ? payInstruction(o) : '') +
        '<div style="display:grid;gap:10px;margin-top:16px"><a class="btn btn-primary" href="#/pesanan">Lihat Riwayat Pesanan</a><a class="btn btn-ghost" href="#/produk">Belanja Lagi</a></div></aside>' +
      '</div></section>';
  }

  var ADV_LABEL = { 'Menunggu Pembayaran': 'Simulasikan Pembayaran', 'Diproses': 'Simulasikan Pengiriman', 'Dikirim': 'Tandai Pesanan Diterima' };

  var orderFilter = '';
  function ordersListHtml() {
    var orders = Store.getOrders().filter(function (o) { return !orderFilter || o.status === orderFilter; });
    if (!orders.length) return emptyState(orderFilter ? 'Tidak ada pesanan "' + esc(orderFilter) + '"' : 'Belum ada pesanan', orderFilter ? 'Coba pilih status lainnya.' : 'Pesanan yang Anda buat akan muncul di sini.', '<a class="btn btn-primary" href="#/produk">Mulai Belanja</a>');
    return orders.map(function (o) {
      return '<article class="order-card card-box">' +
        '<div class="oc-head"><div><h3>' + esc(o.id) + (o.demo ? '<span class="demo-tag">Contoh</span>' : '') + '</h3><small>' + fmtDate(o.tanggal) + ' · ' + esc(o.metode) + '</small></div>' + statusBadge(o.status) + '</div>' +
        orderItemsHtml(o) +
        '<div class="oc-foot"><div class="total">Total pembayaran<strong>' + rupiah(o.total) + '</strong></div>' +
          '<div class="oc-btns"><a class="btn btn-soft btn-sm" href="#/konfirmasi/' + esc(o.id) + '">Lihat Detail</a>' +
          (ADV_LABEL[o.status] ? '<button type="button" class="btn btn-ghost btn-sm" data-advance="' + esc(o.id) + '">' + ADV_LABEL[o.status] + '</button>' : '') + '</div></div>' +
      '</article>';
    }).join('');
  }
  function viewPesanan() {
    var chips = [''].concat(Store.STATUS).map(function (s) {
      return '<button type="button" class="pill-btn' + (s === orderFilter ? ' active' : '') + '" data-ofilter="' + esc(s) + '" aria-pressed="' + (s === orderFilter) + '">' + (s || 'Semua') + '</button>';
    }).join('');
    return pageHead('Riwayat Pesanan', 'Pantau status semua pesanan Anda', [{ label: 'Riwayat Pesanan' }]) +
      '<section class="container page-body"><div class="cat-pills" style="margin-top:0" role="group" aria-label="Filter status pesanan">' + chips + '</div>' +
      '<p style="color:var(--ink-2);font-size:.88rem;margin:6px 0 18px">Tombol “Simulasikan” hanya untuk demo. Pada toko sungguhan, status pesanan diperbarui oleh admin toko.</p>' +
      '<div id="orderList">' + ordersListHtml() + '</div></section>';
  }
  function mountPesanan() {
    var holder = $('#orderList');
    $$('[data-ofilter]').forEach(function (b) {
      b.addEventListener('click', function () {
        orderFilter = b.getAttribute('data-ofilter');
        $$('[data-ofilter]').forEach(function (x) { var on = x === b; x.classList.toggle('active', on); x.setAttribute('aria-pressed', on); });
        holder.innerHTML = ordersListHtml();
      });
    });
  }

  /* ============ 8. TENTANG, KONTAK, ROUTER ============ */
  function viewTentang() {
    return pageHead('Tentang Kami', 'Mengenal BabyCare Store lebih dekat', [{ label: 'Tentang Kami' }]) +
    '<section class="container page-body">' +
      '<div class="about-grid"><div class="about-img"><img src="' + 'images/categories/mainan.png' + '" alt="Boneka beruang BabyCare Store"></div>' +
        '<div><span class="pill">' + icon('heart') + ' Sejak awal untuk si kecil</span>' +
          '<h2 style="margin-top:14px">BabyCare Store, teman belanja orang tua</h2>' +
          '<p style="color:var(--ink-2)">BabyCare Store adalah toko online perlengkapan bayi yang lahir dari satu keyakinan sederhana: setiap orang tua berhak mendapat produk yang aman, nyaman, dan terjangkau untuk buah hati mereka.</p>' +
          '<p style="color:var(--ink-2)"><b>Tujuan kami</b> adalah memudahkan orang tua menemukan semua kebutuhan bayi di satu tempat, mulai dari pakaian, susu dan makanan, popok, perlengkapan mandi, mainan, sampai stroller.</p>' +
          '<p style="color:var(--ink-2)"><b>Komitmen kami</b> adalah menyediakan perlengkapan bayi berkualitas dengan bahan yang lembut dan aman, dikemas rapi, dan dikirim dengan cepat. Tim kami juga siap membantu bila Anda bingung memilih.</p>' +
          '<a class="btn btn-primary" href="#/produk">Mulai Belanja</a></div></div>' +
      '<div class="values">' +
        value('f-pink', 'shield', 'Aman &amp; Berkualitas', 'Kami memilih produk dengan bahan lembut, bebas BPA, dan nyaman untuk kulit sensitif bayi.') +
        value('f-blue', 'tag', 'Harga Terjangkau', 'Harga bersahabat, promo rutin, dan gratis ongkir untuk belanja tertentu.') +
        value('f-mint', 'heart', 'Pelayanan Sepenuh Hati', 'Kami mendengarkan kebutuhan Anda dan membantu dengan ramah, kapan pun diperlukan.') +
      '</div>' +
      '<div class="stat-row"><div class="stat"><strong>' + D.PRODUCTS.length + '+</strong><span>Produk pilihan</span></div><div class="stat"><strong>' + CATS.length + '</strong><span>Kategori</span></div><div class="stat"><strong>08–20</strong><span>Jam layanan (WIB)</span></div><div class="stat"><strong>100%</strong><span>Dikemas rapi</span></div></div>' +
      '<div class="section" style="padding-top:56px"><div class="card-box" style="padding:28px"><h2 style="font-size:1.4rem">Kontak &amp; Media Sosial</h2>' +
        '<div class="contact-line">' + icon('pin') + '<span>Jl. Pelangi No. 21, Jakarta Selatan 12345</span></div>' +
        '<div class="contact-line">' + icon('phone') + '<span>0812-3456-7890 (WhatsApp)</span></div>' +
        '<div class="contact-line">' + icon('mail') + '<span>halo@babycarestore.id</span></div>' +
        '<div class="social"><a href="#/kontak" aria-label="Instagram">' + icon('instagram') + '</a><a href="#/kontak" aria-label="Facebook">' + icon('facebook') + '</a><a href="#/kontak" aria-label="TikTok">' + icon('music') + '</a><a href="#/kontak" aria-label="WhatsApp">' + icon('chat') + '</a></div>' +
        '<p style="margin:16px 0 0;color:var(--ink-2);font-size:.9rem">Instagram / Facebook / TikTok: @babycarestore.id</p></div></div>' +
    '</section>';
  }
  function value(cls, ic, title, text) {
    return '<div class="value card-box"><div class="f-ic ' + cls + '">' + icon(ic, 'ic-lg') + '</div><h3>' + title + '</h3><p>' + text + '</p></div>';
  }

  function viewKontak() {
    return pageHead('Hubungi Kami', 'Ada pertanyaan seputar produk atau pesanan? Kami siap membantu.', [{ label: 'Kontak' }]) +
    '<section class="container page-body"><div class="contact-layout">' +
      '<div class="contact-cards">' +
        contactCard('f-pink', 'pin', 'Alamat Toko', 'Jl. Kyai H. Abdul Latif, Sumurpecung, Kec. Serang, Kota Serang, Banten 42117') +
        contactCard('f-blue', 'phone', 'Telepon / WhatsApp', '082114306583') +
        contactCard('f-yellow', 'mail', 'Email', 'halo@babycarestore.id') +
        contactCard('f-mint', 'clock', 'Jam Layanan', 'Setiap hari, 08.00 – 20.00 WIB') +
      '</div>' +
      '<form class="form-card card-box" id="contactForm" novalidate><h2>Kirim Pesan</h2><div class="form-grid">' +
        '<div class="field"><label for="kNama"><span>Nama <span class="req" aria-hidden="true">*</span></span></label><input id="kNama" type="text" autocomplete="name" required><p class="err" id="err-kNama" role="alert"></p></div>' +
        '<div class="field"><label for="kEmail"><span>Email <span class="req" aria-hidden="true">*</span></span></label><input id="kEmail" type="email" autocomplete="email" required><p class="err" id="err-kEmail" role="alert"></p></div>' +
        '<div class="field full"><label for="kPesan"><span>Pesan <span class="req" aria-hidden="true">*</span></span></label><textarea id="kPesan" required placeholder="Tulis pertanyaan atau kendala Anda…"></textarea><p class="err" id="err-kPesan" role="alert"></p></div>' +
        '<div class="full"><button class="btn btn-primary btn-lg" type="submit">Kirim Pesan</button></div>' +
      '</div></form>' +
    '</div></section>';
  }
  function contactCard(cls, ic, title, text) {
    return '<div class="contact-card card-box"><div class="f-ic ' + cls + '">' + icon(ic, 'ic-lg') + '</div><div><h3>' + title + '</h3><p>' + text + '</p></div></div>';
  }
  function mountKontak() {
    var form = $('#contactForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nama = $('#kNama').value.trim(), email = $('#kEmail').value.trim(), pesan = $('#kPesan').value.trim();
      var eN = nama.length < 3 ? 'Nama minimal 3 karakter.' : '';
      var eE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? '' : 'Masukkan alamat email yang valid.';
      var eP = pesan.length < 10 ? 'Pesan minimal 10 karakter.' : '';
      setErr('kNama', eN); setErr('kEmail', eE); setErr('kPesan', eP);
      if (eN || eE || eP) { toast('Mohon periksa kembali isian formulir.', 'warn'); return; }
      Store.addMessage({ nama: nama, email: email, pesan: pesan, tanggal: new Date().toISOString() });
      form.reset();
      toast('Terima kasih, ' + esc(nama) + '! Pesan Anda sudah terkirim.');
    });
  }

  /* ---- Router ---- */
  var cleanup = null;

  function parseRoute() {
    var raw = location.hash.replace(/^#/, '') || '/';
    var pq = raw.split('?');
    var query = {};
    if (pq[1]) pq[1].split('&').forEach(function (pair) {
      var kv = pair.split('=');
      try { query[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' ')); } catch (e) { /* abaikan */ }
    });
    return { parts: pq[0].split('/').filter(Boolean), query: query };
  }

  function render(keepScroll) {
    if (cleanup) { cleanup(); cleanup = null; }
    var r = parseRoute(), p = r.parts, html, mount, nav = '', title = 'BabyCare Store';
    var main = $('#main');

    if (!p.length) { html = viewHome(); mount = mountHome; nav = 'home'; }
    else if (p[0] === 'produk' && p[1]) { html = viewDetail(p[1]); mount = mountDetail; nav = 'produk'; var pr = getProduct(p[1]); title = pr ? pr.nama : 'Produk'; }
    else if (p[0] === 'produk') { html = viewProduk(r); mount = mountProduk; nav = 'produk'; title = 'Katalog Produk'; }
    else if (p[0] === 'kategori') { html = viewKategori(); nav = 'kategori'; title = 'Kategori Produk'; }
    else if (p[0] === 'keranjang') { html = viewCart(); nav = 'keranjang'; title = 'Keranjang Belanja'; }
    else if (p[0] === 'checkout') { html = viewCheckout(); mount = mountCheckout; nav = 'keranjang'; title = 'Checkout'; }
    else if (p[0] === 'konfirmasi' && p[1]) { html = viewKonfirmasi(p[1], r.query); nav = 'pesanan'; title = 'Konfirmasi Pesanan'; }
    else if (p[0] === 'pesanan') { html = viewPesanan(); mount = mountPesanan; nav = 'pesanan'; title = 'Riwayat Pesanan'; }
    else if (p[0] === 'tentang') { html = viewTentang(); nav = 'tentang'; title = 'Tentang Kami'; }
    else if (p[0] === 'kontak') { html = viewKontak(); mount = mountKontak; nav = 'kontak'; title = 'Kontak'; }
    else { html = notFound(); title = 'Halaman tidak ditemukan'; }

    main.innerHTML = '<div class="page">' + html + '</div>';
    document.title = title + (title === 'BabyCare Store' ? ' — Perlengkapan Bayi Terbaik untuk Si Kecil' : ' | BabyCare Store');
    if (mount) cleanup = mount(r) || null;
    setActiveNav(nav);

    var nl = $('#navLinks');
    if (nl && nl.classList.contains('open')) { $('#navToggle').click(); }
    if (keepScroll !== true) { window.scrollTo(0, 0); try { main.focus({ preventScroll: true }); } catch (e) { /* diabaikan */ } }
  }

  /* ---- Event global (delegasi) ---- */
  document.addEventListener('click', function (e) {
    var t;
    if ((t = e.target.closest('[data-add]'))) {
      var p = getProduct(t.getAttribute('data-add'));
      if (p) addToCart(p.id, p.variasi ? p.variasi.opsi[0] : '', 1);
      return;
    }
    if ((t = e.target.closest('[data-add-detail],[data-buy-now]'))) {
      var form = $('#detailForm'); if (!form) return;
      var checked = form.querySelector('input[name="variasi"]:checked');
      var qty = Math.max(1, parseInt($('#dQty').value, 10) || 1);
      var ok = addToCart(form.getAttribute('data-id'), checked ? checked.value : '', qty);
      if (ok && t.hasAttribute('data-buy-now')) location.hash = '#/checkout';
      return;
    }
    if ((t = e.target.closest('[data-qty-step]'))) {
      var inp = $('#dQty'); if (!inp) return;
      var max = parseInt(inp.max, 10) || 1;
      var v = (parseInt(inp.value, 10) || 1) + parseInt(t.getAttribute('data-qty-step'), 10);
      if (v > max) { toast('Jumlah maksimal sesuai stok: ' + max + ' item.', 'warn'); v = max; }
      inp.value = Math.max(1, v);
      return;
    }
    if ((t = e.target.closest('[data-thumb]'))) {
      $('#mainImg').src = t.getAttribute('data-src');
      $$('[data-thumb]').forEach(function (b) { b.classList.toggle('active', b === t); });
      return;
    }
    if ((t = e.target.closest('[data-cart]'))) {
      cartAction(t.getAttribute('data-cart'), t.getAttribute('data-key'));
      return;
    }
    if ((t = e.target.closest('[data-advance]'))) {
      var o = Store.advanceOrder(t.getAttribute('data-advance'));
      if (o) { toast('Status pesanan <b>' + esc(o.id) + '</b> kini: ' + esc(o.status) + '.'); $('#orderList').innerHTML = ordersListHtml(); }
      return;
    }
  });

  window.addEventListener('hashchange', function () { render(); });

  /* ---- Mulai ---- */
  Store.seedOnce();
  renderHeader();
  renderFooter();
  render();
})();