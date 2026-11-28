(() => {
  'use strict';
  const products = window.BirbestCrochetProducts || [];
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const find = slug => products.find(p => p.slug === slug);
  const hats = window.BirbestHatProducts || [];
  const stickers = window.BirbestStickerProducts || [];
  const keychains = window.BirbestKeychainProducts || [];
  const shirts = window.BirbestShirtProducts || [];
  const birdToys = window.BirbestBirdToyProducts || [];
  const cleaners = window.BirbestCleanerProducts || [];
  const pouches = window.BirbestPouchProducts || [];
  const groups = [...new Set([...products, ...hats, ...stickers, ...keychains, ...shirts, ...birdToys, ...cleaners, ...pouches].map(p => p.group))];
  const thaiNames = {'Cockatiel':'ค็อกคาเทล','Conure':'คอนัวร์ ซันคอนัว กรีนชีค','African Grey':'แอฟริกันเกรย์','Alexandrine':'อเล็กซานดรีน','Budgie':'หงส์หยก','Caique':'ไคค์','Cockatoo':'กระตั้ว','Eclectus':'อิเล็คตัส','Forpus':'ฟอพัส','Lovebird':'เลิฟเบิร์ด','Macaw':'มาคอว์','Monk':'ม็องค์','Rainbow Lorikeet':'เรนโบว์ ลอริคีท','Ringneck':'ริงเน็ค','Other Birds':'นกชนิดอื่น'};
  // Founder stopped sales while developing a new formula, 2026-11-28; retain legacy data.
  const daily = {slug:'daily-pack',available:false,title:'Mixed Seed',group:'Daily Pack',price:19,shots:[{file:'daily-mixed-sachet.jpg',width:941,height:941}]};
  const items = [daily, ...cleaners, ...birdToys, ...hats, ...shirts, ...pouches, ...stickers, ...keychains, ...products].filter(p=>p.available!==false);
  function card(p) {
    const photo = p.cardImage || p.shots[p.coverIndex ?? 0];
    const isFood = p.slug === 'daily-pack';
    if (p.kind === 'pouch') {
      return `<a class="shop-product" href="#/shop/${escape(p.slug)}"><div class="shop-product-art"><img src="assets/${escape(photo.file)}" alt="กระเป๋าโครเชต์ ${escape(p.keywords)}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async"></div><div class="shop-product-label"><div><p>BIRBEST CROCHET POUCH</p><h2>${escape(p.title)}</h2><span>กระเป๋าโครเชต์ลายนก</span></div><span class="shop-product-arrow" aria-hidden="true">→</span></div></a>`;
    }
    if (p.kind === 'bird-toy' || p.kind === 'cleaner') {
      return `<a class="shop-product" href="#/shop/${escape(p.slug)}"><div class="shop-product-art"><img src="assets/${escape(photo.file)}" alt="${escape(p.title+' '+p.subtitle)}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async"></div><div class="shop-product-label"><div><p>BIRBEST BIRD ACCESSORIES</p><h2>${escape(p.title)}</h2><span>${escape(p.subtitle)}</span></div><span class="shop-product-arrow" aria-hidden="true">→</span></div></a>`;
    }
    if (p.kind === 'shirt') {
      return `<a class="shop-product" href="#/shop/${escape(p.slug)}"><div class="shop-product-art"><img src="assets/${escape(photo.file)}" alt="เสื้อครอปสีดำลายซันคอนัว" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async"></div><div class="shop-product-label"><div><p>BIRBEST SHIRTS</p><h2>${escape(p.title)}</h2><span>เสื้อครอปสีดำ · ลายซันคอนัว</span></div><span class="shop-product-arrow" aria-hidden="true">→</span></div></a>`;
    }
    if (p.kind === 'keychain') {
      return `<a class="shop-product" href="#/shop/${escape(p.slug)}"><div class="shop-product-art"><img src="assets/${escape(photo.file)}" alt="พวงกุญแจซันคอนัว ${escape(p.code)}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async"></div><div class="shop-product-label"><div><p>BIRBEST KEYCHAINS</p><h2>${escape(p.title)}</h2><span>พวงกุญแจภาพซันคอนัว · ${escape(p.code)}</span></div><span class="shop-product-arrow" aria-hidden="true">→</span></div></a>`;
    }
    if (p.kind === 'sticker') {
      return `<a class="shop-product" href="#/shop/${escape(p.slug)}"><div class="shop-product-art"><img src="assets/${escape(photo.file)}" alt="สติกเกอร์ ${escape(p.keywords)}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async"></div><div class="shop-product-label"><div><p>BIRBEST STICKERS</p><h2>${escape(p.title)}</h2><span>Chirp Mochi Crayon · แพ็กคู่</span></div><span class="shop-product-arrow" aria-hidden="true">→</span></div></a>`;
    }
    if (p.kind === 'hat') {
      return `<a class="shop-product" href="#/shop/${escape(p.slug)}"><div class="shop-product-art"><img src="assets/${escape(photo.file)}" alt="หมวก ${escape(p.title)}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async"></div><div class="shop-product-label"><div><p>BIRBEST HATS</p><h2>${escape(p.title)}</h2><span>Chirpy Fluffy Hat</span></div><span class="shop-product-arrow" aria-hidden="true">→</span></div></a>`;
    }
    return `<a class="shop-product" href="#/shop/${escape(p.slug)}"><div class="shop-product-art"><img src="assets/${escape(photo.file)}" alt="${escape(isFood ? 'Birbest Daily Pack สูตร Mixed Seed' : 'โครเชต์ '+p.title)}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async"></div><div class="shop-product-label"><div><p>${isFood ? 'DAILY PACK' : 'BIRBEST CROCHET'}</p><h2>${escape(p.title)}</h2><span>${isFood ? 'สำหรับค็อกคาเทล · 1 / 7 / 30 ซอง' : 'พวงกุญแจโครเชต์'}</span></div><span class="shop-product-arrow" aria-hidden="true">→</span></div></a>`;
  }
  function filterItems(query, group) {
    const term = query.trim().toLocaleLowerCase().replaceAll('ซันคอนัวร์', 'ซันคอนัว');
    return items.filter(p => (!group || p.group === group) && `${p.title} ${p.group} ${p.keywords || ''} ${thaiNames[p.group] || ''} ${p.kind === 'pouch' ? 'กระเป๋า โครเชต์ ถัก Pouch' : p.kind === 'bird-toy' ? 'ของเล่น อุปกรณ์นก' : p.kind === 'shirt' ? 'เสื้อครอป สีดำ ซันคอนัว S M L ตารางไซซ์' : p.kind === 'keychain' ? 'พวงกุญแจภาพนก ซันคอนัว '+p.code : p.kind === 'sticker' ? 'สติกเกอร์ สติ๊กเกอร์ Chirp Mochi Crayon แพ็กคู่' : p.kind === 'hat' ? 'หมวก Chirpy Fluffy Hat '+(p.slug === 'cockatiel-hat' ? 'ค็อกคาเทล' : 'ซันคอนัว') : p.slug === 'daily-pack' ? 'อาหาร เมล็ดผสม ค็อกคาเทล' : 'โครเชต์ พวงกุญแจ งานฝีมือ'}`.toLocaleLowerCase().includes(term));
  }
  function mountCatalog() {
    const host = document.querySelector('#route-view .shop-catalog');
    if (!host || host.dataset.expanded) return;
    host.dataset.expanded = 'true';
    host.innerHTML = `<div class="shop-tools"><label>ค้นหาสินค้า<input type="search" data-shop-query placeholder="ชื่อสินค้า / สายพันธุ์" autocomplete="off"></label><label>หมวดสินค้า<select data-shop-group><option value="">สินค้าทั้งหมด</option>${groups.map(g=>`<option value="${escape(g)}">${escape(g === 'Other Birds' ? 'นกชนิดอื่น ๆ' : g)}</option>`).join('')}</select></label></div><p class="shop-count" role="status" aria-live="polite"></p><div class="crochet-grid"></div><div class="shop-empty" hidden><p>ยังไม่พบสินค้าที่ตรงกัน</p><button type="button" class="pill" data-shop-reset>ดูสินค้าทั้งหมด</button></div>`;
    const picks = [
      ['BIRD CARE','Bird Home Cleaner',['bird-home-cleaner'],['ดู Bird Home Cleaner'],'shop-bird-home-cleaner-banner-20261128.webp'],
      ['WINTER EDIT','Chirpy Fluffy Hat หมวกค็อกคาเทล Birbest',['cockatiel-hat','chirp-snug-hut'],['ดูหมวก','ดูเต็นท์นก'],'shop-fluffy-hat-banner-20261115.webp'],
      ['BIRBEST PICKS','Chirp Snug Hut สำหรับนก',['chirp-snug-hut'],['ดูเต็นท์นก Chirp Snug Hut'],'shop-chirp-snug-hut-banner-20261115.webp']
    ];
    const rail = document.createElement('section');
    rail.className = 'season-edit';
    rail.innerHTML = '<div class="season-track">' + picks.map(([label,title,slugs,names],index) => picks[index][4] ? '<article class="season-artwork"><a href="#/shop/'+escape(slugs[0])+'" aria-label="'+escape(names[0])+'"><img src="assets/'+picks[index][4]+'" alt="'+escape(title)+'" width="1536" height="1024"></a></article>' : '<article><div class="season-heading"><small>'+label+'</small><h2>'+title+'</h2></div><div class="season-pair">'+slugs.map((slug,i)=>{
      const product = items.find(p=>p.slug===slug);
      if (!product) return '';
      return '<a href="#/shop/'+slug+'"><img src="assets/'+escape(product.shots[product.coverIndex ?? 0].file)+'" alt=""><span>'+names[i]+' →</span></a>';
    }).join('')+'</div></article>').join('')+'</div><nav aria-label="เลือกแบนเนอร์"><button aria-label="ก่อนหน้า">←</button><output>1 / '+picks.length+'</output><button aria-label="ถัดไป">→</button></nav>';
    host.before(rail);
    window.BirbestBannerCarousel?.(rail);
    const query = host.querySelector('[data-shop-query]');
    const group = host.querySelector('[data-shop-group]');
    const grid = host.querySelector('.crochet-grid');
    const count = host.querySelector('.shop-count');
    const empty = host.querySelector('.shop-empty');
    function update() {
      const matches = filterItems(query.value, group.value);
      grid.innerHTML = matches.map(card).join('');
      count.textContent = `${matches.length} รายการ`;
      empty.hidden = matches.length > 0;
    }
    query.addEventListener('input', update);
    group.addEventListener('change', update);
    host.querySelector('[data-shop-reset]').addEventListener('click', () => {
      query.value = ''; group.value = ''; update(); query.focus();
    });
    update();
  }
  window.BirbestCrochet = {find, products, mountCatalog, filterItems, card};
})();
