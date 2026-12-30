const products = [
        {
          n: 'Single Face Corrugated Roll B/Flute & E/Flute',
          id: 'Roll Corrugated Single Face B/Flute & E/Flute',
          c: 'corrugated',
          crop: [76, 674, 323, 163],
          d: 'Corrugated roll for protective packaging and wrapping.',
          di: 'Roll corrugated untuk pembungkus dan pelindung produk.',
        },
        {
          n: 'Die Cut Box Cake / Food / Gift',
          id: 'Die Cut Box Kue / Makanan / Hadiah',
          c: 'boxes',
          crop: [434, 674, 321, 163],
          d: 'Die cut box options for cakes, food and gifts.',
          di: 'Pilihan kotak die cut untuk kue, makanan dan hadiah.',
        },
        {
          n: 'Kraftboard Laminated',
          id: 'Kraftboard Laminasi',
          c: 'paper',
          crop: [789, 674, 319, 163],
          d: 'Laminated board for packaging applications.',
          di: 'Board berlaminasi untuk kebutuhan pengemasan.',
        },
        {
          n: 'Single Face Corrugated Sheet B/Flute & E/Flute',
          id: 'Lembaran Corrugated B/Flute & E/Flute',
          c: 'corrugated',
          crop: [1144, 674, 316, 163],
          d: 'Corrugated sheets for protective packaging requirements.',
          di: 'Lembaran corrugated untuk kebutuhan pengemasan pelindung.',
        },
        {
          n: 'Single Face EF Kraft Board Duplex',
          id: 'Single Face EF Kraft Board Duplex',
          c: 'corrugated',
          crop: [789, 674, 319, 163],
          d: 'Kraft board duplex options. Request a quote for specifications.',
          di: 'Pilihan kraft board duplex. Hubungi kami untuk spesifikasi.',
        },
        {
          n: 'Kraft Paper Roll',
          id: 'Roll Kertas Kraft',
          c: 'paper',
          crop: [735, 130, 360, 185],
          d: 'Kraft paper in roll format. Contact sales for available sizes.',
          di: 'Kertas kraft dalam bentuk roll. Hubungi sales untuk ukuran.',
        },
      ];
      const translations = {
        id: {
          home: 'Beranda',
          products: 'Produk',
          industries: 'Industri',
          about: 'Tentang Kami',
          contact: 'Kontak',
          quote: 'Minta Penawaran',
          eyebrow: 'Solusi kertas & kemasan',
          headline: 'Kemasan andal. Untuk kebutuhan bisnis Anda.',
          subhead: 'Perdagangan kertas dan solusi kemasan corrugated untuk berbagai industri.',
          explore: 'Lihat Produk',
          since: 'Berdiri sejak 2017',
          custom: 'Spesifikasi Kustom',
          supply: 'Pasokan Andal',
          catalog: 'Jelajahi produk kami',
          catalogSub: 'Temukan solusi kertas dan kemasan yang tepat untuk bisnis Anda.',
          all: 'Semua produk',
          paper: 'Kertas',
          corrugated: 'Corrugated',
          boxes: 'Kotak',
          industryTitle: 'Industri yang kami layani',
          industrySub: 'Solusi kemasan untuk berbagai kebutuhan bisnis.',
          aboutTitle: 'Mitra Anda dalam kertas dan kemasan.',
          aboutText:
            'Berbasis di Surabaya, CV. Best Jaya Sukses bergerak di perdagangan kertas dan produksi kemasan corrugated sejak 2017. Kami berupaya memenuhi spesifikasi pelanggan serta mendukung ketersediaan dan pengiriman produk yang andal.',
          founded: 'Tahun berdiri',
          ranges: 'Jenis produk',
          office: 'Lokasi kantor',
          factory: 'Fasilitas produksi',
          contactTitle: 'Mari diskusikan kebutuhan kemasan Anda.',
          contactSub: 'Sampaikan kebutuhan Anda dan minta penawaran dari tim sales.',
          name: 'Nama lengkap',
          company: 'Perusahaan',
          phone: 'Telepon / WhatsApp',
          product: 'Produk',
          quantity: 'Estimasi jumlah',
          size: 'Ukuran / spesifikasi',
          notes: 'Kebutuhan tambahan',
          prepare: 'Siapkan email penawaran',
          disclaimer:
            'Form demo: membuka aplikasi email dengan pesan yang telah disiapkan. Tidak ada email yang dikirim otomatis.',
          demo: 'Konsep redesign website · Foto ilustrasi',
        },
      };
      const english = {};
      document.querySelectorAll('[data-t]').forEach((x) => (english[x.dataset.t] = x.textContent));
      let lang = 'en',
        filter = 'all',
        activeProduct = null;
      const t = (k) => (lang === 'id' ? translations.id[k] || english[k] : english[k]);
      const industries = [
        ['Furniture Manufacturing', 'Manufaktur Furnitur'],
        ['Electronics Manufacturing', 'Manufaktur Elektronik'],
        ['Tile Manufacturing', 'Manufaktur Keramik'],
        ['Food Box Distributors', 'Distributor Kotak Makanan'],
        ['Shopping Bag Manufacturing', 'Manufaktur Tas Belanja'],
        ['Book & Calendar Printing', 'Percetakan Buku & Kalender'],
        ['Gift Box Suppliers', 'Supplier Kotak Hadiah'],
        ['Retail & Offset Printing', 'Retail & Percetakan Offset'],
      ];
      function photo(p) {
        let [x, y, w, h] = p.crop;
        return (
          '<div class="photo" role="img" aria-label="Illustrative product photo" style="--x:' +
          x +
          ';--y:' +
          y +
          ';--w:' +
          w +
          ';--h:' +
          h +
          '"></div>'
        );
      }
      function render() {
        const query = document.getElementById('search').value.toLowerCase().trim();
        let list = products
          .map((p, i) => ({ p, i }))
          .filter(
            ({ p }) =>
              (filter === 'all' || p.c === filter) &&
              (p.n + ' ' + p.id).toLowerCase().includes(query),
          );
        document.getElementById('productList').innerHTML = list.length
          ? list
              .map(
                ({ p, i }) =>
                  '<article class="product">' +
                  photo(p) +
                  '<div class="product-copy"><span class="category">' +
                  t(p.c) +
                  '</span><h3>' +
                  (lang === 'id' ? p.id : p.n) +
                  '</h3><p>' +
                  (lang === 'id' ? p.di : p.d) +
                  '</p><button class="detail" data-detail="' +
                  i +
                  '">' +
                  (lang === 'id' ? 'Lihat detail' : 'View details') +
                  ' →</button></div></article>',
              )
              .join('')
          : '<div class="empty">' +
            (lang === 'id' ? 'Tidak ada produk ditemukan.' : 'No matching products.') +
            '</div>';
        document.getElementById('industryList').innerHTML = industries
          .map((x) => '<div class="industry"><b>✓</b>' + x[lang === 'id' ? 1 : 0] + '</div>')
          .join('');
        let s = document.getElementById('quoteProduct'),
          prev = s.value;
        s.innerHTML =
          '<option value="">' +
          (lang === 'id' ? 'Pilih produk' : 'Select a product') +
          '</option>' +
          products
            .map((p) => '<option value="' + p.n + '">' + (lang === 'id' ? p.id : p.n) + '</option>')
            .join('') +
          '<option value="Other">' +
          (lang === 'id' ? 'Lainnya' : 'Other') +
          '</option>';
        s.value = prev;
      }
      const dialog = document.getElementById('productDialog');
      function showDetail(i) {
        activeProduct = i;
        const p = products[i];
        document.getElementById('modalContent').innerHTML =
          photo(p) +
          '<div><div class="eyebrow">' +
          t(p.c) +
          '</div><h2 id="modalTitle">' +
          (lang === 'id' ? p.id : p.n) +
          '</h2><p>' +
          (lang === 'id' ? p.di : p.d) +
          '</p><p>' +
          (lang === 'id'
            ? 'Ukuran, minimum order, ketersediaan, harga dan waktu pengiriman dikonfirmasi oleh tim sales.'
            : 'Sizes, minimum order, availability, price and lead time are confirmed by the sales team.') +
          '</p><button class="btn" id="askQuote">' +
          t('quote') +
          '</button></div>';
        if (!dialog.open) dialog.showModal();
        document.getElementById('askQuote').onclick = () => {
          document.getElementById('quoteProduct').value = p.n;
          dialog.close();
          document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        };
      }
      document.getElementById('productList').addEventListener('click', (e) => {
        const b = e.target.closest('[data-detail]');
        if (b) showDetail(Number(b.dataset.detail));
      });
      document.getElementById('closeDialog').onclick = () => dialog.close();
      dialog.addEventListener('click', (e) => {
        if (e.target === dialog) dialog.close();
      });
      document.querySelectorAll('[data-filter]').forEach(
        (b) =>
          (b.onclick = () => {
            filter = b.dataset.filter;
            document
              .querySelectorAll('[data-filter]')
              .forEach((x) => x.classList.toggle('selected', x === b));
            render();
          }),
      );
      document.getElementById('search').addEventListener('input', render);
      document.querySelectorAll('[data-lang]').forEach(
        (b) =>
          (b.onclick = () => {
            lang = b.dataset.lang;
            document.documentElement.lang = lang;
            document.querySelectorAll('[data-lang]').forEach((x) => {
              x.classList.toggle('active', x === b);
              x.setAttribute('aria-pressed', x === b);
            });
            document.querySelectorAll('[data-t]').forEach((x) => (x.textContent = t(x.dataset.t)));
            document.getElementById('search').placeholder =
              lang === 'id' ? 'Cari produk…' : 'Search products…';
            render();
            if (dialog.open) showDetail(activeProduct);
          }),
      );
      const nav = document.getElementById('nav'),
        menu = document.getElementById('menu');
      menu.onclick = () => {
        let open = nav.classList.toggle('open');
        menu.setAttribute('aria-expanded', open);
      };
      nav.querySelectorAll('a').forEach(
        (a) =>
          (a.onclick = () => {
            nav.querySelectorAll('a').forEach((x) => x.classList.toggle('active', x === a));
            nav.classList.remove('open');
            menu.setAttribute('aria-expanded', 'false');
          }),
      );
      document.getElementById('quoteForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(e.target));
        const subject = 'Quotation inquiry — ' + d.product;
        const body = [
          'Hello Best Jaya Sukses,',
          'I would like to request a quotation.',
          '',
          'Name: ' + d.name,
          'Company: ' + d.company,
          'Email: ' + d.email,
          'Phone: ' + d.phone,
          'Product: ' + d.product,
          'Quantity: ' + d.quantity,
          'Specification: ' + d.size,
          'Additional requirements: ' + d.notes,
        ].join('\n');
        document.getElementById('formStatus').textContent =
          lang === 'id'
            ? 'Draft email siap. Periksa dan kirim dari aplikasi email Anda.'
            : 'Email draft prepared. Review and send from your email application.';
        window.location.href =
          'mailto:info@bestjayasukses.com?subject=' +
          encodeURIComponent(subject) +
          '&body=' +
          encodeURIComponent(body);
      });
      document.getElementById('year').textContent = new Date().getFullYear();
      render();
