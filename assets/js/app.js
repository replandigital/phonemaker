/* PhoneMaker demo store: catalogue, search, product page with installments, cart, checkout (cash on delivery), repair booking. Nothing leaves the browser. */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = (id, w = 500) => `https://m.media-amazon.com/images/I/${id}._AC_SL${w >= 600 ? 1000 : 500}_.jpg`;
const egp = n => Math.round(n).toLocaleString('en-US') + ' ج.م';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const store = {get(k, d) { try { return JSON.parse(localStorage.getItem('pm_' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('pm_' + k, JSON.stringify(v)); } catch (e) {} }};
const P = window.PM.items.map(([id, cat, brand, n, price, old, img, rate, rev, flags]) => ({id, cat, brand, n, price, old, img, rate, rev, flags: (flags + (old ? ' deal' : '')).split(' ')}));
const byId = id => P.find(p => p.id === id);
const CATS = [['phones', 'موبايلات', '61yFTls2naL'], ['tablets', 'تابلت', '616FFqht2sL'], ['audio', 'سماعات', '61o7EzoRpBL'], ['wear', 'ساعات ذكية', '71FwYuL1FDL'], ['charge', 'شواحن وباور بانك', '71iQIOCsEzL'], ['cases', 'جرابات', '61RsH-ZXiSL'], ['screens', 'اسكرينات', '714e6Qo2kGL'], ['acc', 'إكسسوارات', '61Qd9Z9caRL'], ['home', 'أجهزة منزلية', '616ivBAxZtL']];
const catName = id => (CATS.find(c => c[0] === id) || [])[1] || '';
const GOVS = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القليوبية', 'الشرقية', 'الدقهلية', 'الغربية', 'المنوفية', 'البحيرة', 'كفر الشيخ', 'دمياط', 'بورسعيد', 'الإسماعيلية', 'السويس', 'الفيوم', 'بني سويف', 'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'الأقصر', 'أسوان', 'البحر الأحمر', 'جنوب سيناء', 'مطروح'];
const FREE = 1000, SHIP = 60;
let cart = store.get('cart', {}), wish = store.get('wish', []), orders = store.get('orders', []);
let tt; const toast = t => { const el = $('#toast'); el.innerHTML = t; el.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('is-on'), 2400); };
const stars = r => `<span class="stars" role="img" aria-label="تقييم ${r}">${[1, 2, 3, 4, 5].map(i => `<svg class="ic ${i <= Math.round(r) ? 'on' : ''}"><use href="#i-star"/></svg>`).join('')}</span>`;
const eta = () => { const d = new Date(); d.setDate(d.getDate() + 2); return d.toLocaleDateString('ar-EG', {weekday: 'long', day: 'numeric', month: 'long'}); };

/* ---------- cards ---------- */
const card = p => `<article class="pc" data-pid="${p.id}" tabindex="0">
  <div class="pc-img"><img src="${IMG(p.img, 400)}" alt="" loading="lazy">${p.old ? `<span class="off">-${Math.round((1 - p.price / p.old) * 100)}%</span>` : ''}${p.flags.includes('new') ? '<span class="nw">جديد</span>' : ''}
    <button class="wbtn ${wish.includes(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="أضف للمفضلة"><svg class="ic"><use href="#i-heart"/></svg></button></div>
  <div class="pc-b"><small class="br">${p.brand}</small><h3>${esc(p.n)}</h3><div class="rt">${stars(p.rate)}<small>(${p.rev})</small></div>
    <div class="pr"><b>${egp(p.price)}</b>${p.old ? `<s>${egp(p.old)}</s>` : ''}</div>
    ${p.price >= 3000 ? `<small class="inst">أو ${egp(p.price / 12)} / شهر</small>` : '<small class="inst ok">توصيل خلال يومين</small>'}
    <button class="btn btn-addc" data-add="${p.id}"><svg class="ic"><use href="#i-cart"/></svg>أضف للسلة</button></div></article>`;

/* ---------- home sections ---------- */
$('#cats').innerHTML = CATS.map(([id, n, img]) => `<button class="cat" data-cat="${id}"><span><img src="${IMG(img, 300)}" alt="" loading="lazy"></span><b>${n}</b></button>`).join('');
const PB = ['الكل', 'Apple', 'Samsung', 'Xiaomi', 'OPPO', 'Honor', 'Infinix', 'realme', 'Tecno', 'vivo', 'Nokia'];
let pBrand = 'الكل', pShow = 10;
const renderPhones = () => {
  $('#btabs').innerHTML = PB.map(b => `<button role="tab" aria-selected="${b === pBrand}" class="${b === pBrand ? 'is-on' : ''}" data-pbrand="${b}">${b}</button>`).join('');
  const list = P.filter(p => p.cat === 'phones' && (pBrand === 'الكل' || p.brand === pBrand));
  $('#gPhones').innerHTML = list.slice(0, pShow).map(card).join('');
  $('#morePhones').hidden = list.length <= pShow; $('#morePhones').textContent = `اعرض موبايلات أكتر (${list.length - pShow})`;
};
$('#morePhones').onclick = () => { pShow += 10; renderPhones(); };
$('#deals').innerHTML = [
  ['phones', 'موبايلات', 7505, '61yFTls2naL', 'big dark'], ['tablets', 'تابلت', 11777, '616FFqht2sL', ''], ['wear', 'ساعات ذكية', 1790, '71FwYuL1FDL', ''],
  ['audio', 'سماعات وسبيكرات', 657, '61o7EzoRpBL', ''], ['charge', 'شواحن وباور بانك', 157, '71iQIOCsEzL', 'green']]
  .map(([c, n, from, img, cls]) => `<button class="tile ${cls}" data-cat="${c}"><span class="t-tx"><b>${n}</b><small>أسعار تبدأ من</small><em>${egp(from)}</em><i>اشتري الآن</i></span><img src="${IMG(img, 600)}" alt="" loading="lazy"></button>`).join('');
const AT = [['charge', 'شواحن'], ['cases', 'جرابات'], ['screens', 'اسكرينات'], ['acc', 'إكسسوارات']]; let aTab = 'charge';
const renderAcc = () => { $('#accTabs').innerHTML = AT.map(([v, n]) => `<button class="chip ${aTab === v ? 'is-on' : ''}" data-atab="${v}">${n}</button>`).join(''); $('#gAcc').innerHTML = P.filter(p => p.cat === aTab).slice(0, 10).map(card).join(''); };
const renderHome = () => {
  renderPhones(); renderAcc();
  $('#gDeals').innerHTML = P.filter(p => p.old && p.cat !== 'home').sort((a, b) => (b.old - b.price) / b.old - (a.old - a.price) / a.old).slice(0, 10).map(card).join('');
  $('#gAudio').innerHTML = P.filter(p => p.cat === 'audio' || p.cat === 'wear').slice(0, 10).map(card).join('');
  $('#gBest').innerHTML = P.filter(p => p.flags.includes('hot')).slice(0, 15).map(card).join('');
};
$('#brands').innerHTML = ['Apple', 'Samsung', 'Xiaomi', 'OPPO', 'Honor', 'Infinix', 'realme', 'Tecno', 'vivo', 'Nokia', 'Anker', 'JBL', 'Oraimo', 'UGREEN'].map(b => `<button class="brand" data-brand="${b}">${b}</button>`).join('');
const tick = () => { const n = new Date(), e = new Date(n); e.setHours(24, 0, 0, 0); let s = Math.floor((e - n) / 1000); const h = Math.floor(s / 3600); s %= 3600; $('#cd').textContent = [h, Math.floor(s / 60), s % 60].map(x => String(x).padStart(2, '0')).join(' : '); };
tick(); setInterval(tick, 1000);

/* ---------- search ---------- */
const norm = s => s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
const ALIAS = {'ايفون': 'iphone', 'آيفون': 'iphone', 'سامسونج': 'samsung', 'شاومي': 'xiaomi', 'ريدمي': 'redmi', 'اوبو': 'oppo', 'هونر': 'honor', 'انفينكس': 'infinix', 'تكنو': 'tecno', 'ريلمي': 'realme', 'نوكيا': 'nokia', 'ايباد': 'ipad', 'ايربودز': 'airpods', 'باور': 'باور بانك'};
const match = (p, q) => { let v = norm(q); Object.entries(ALIAS).forEach(([a, b]) => { if (v.includes(norm(a))) v = v.replace(norm(a), b); }); const hay = norm(p.n + ' ' + p.brand + ' ' + catName(p.cat)); return v.split(/\s+/).every(w => hay.includes(w)); };
const q = $('#q'), sugg = $('#sugg');
q.oninput = () => { const v = q.value.trim(); if (v.length < 2) { sugg.hidden = true; return; } const m = P.filter(p => match(p, v)).slice(0, 6);
  sugg.innerHTML = m.length ? m.map(p => `<button type="button" data-pid="${p.id}"><img src="${IMG(p.img, 100)}" alt=""><span>${esc(p.n)}</span><b>${egp(p.price)}</b></button>`).join('') : '<p>مفيش نتايج. دوس Enter للبحث.</p>'; sugg.hidden = false; };
q.onblur = () => setTimeout(() => sugg.hidden = true, 200);
$('#search').onsubmit = e => { e.preventDefault(); sugg.hidden = true; listing({q: q.value.trim()}); };

/* ---------- sheet ---------- */
const sheet = $('#sheet'), scrim = $('#scrim'); let lastFocus, view = '';
const open = (html, v, wide) => { lastFocus = lastFocus || document.activeElement; view = v; sheet.innerHTML = html; sheet.classList.toggle('wide', !!wide); sheet.classList.add('is-open'); scrim.classList.add('is-open'); document.body.classList.add('lock'); sheet.scrollTop = 0; setTimeout(() => sheet.querySelector('button,input')?.focus(), 50); };
const close = () => { sheet.classList.remove('is-open'); scrim.classList.remove('is-open'); document.body.classList.remove('lock'); view = ''; lastFocus?.focus?.(); lastFocus = null; };
scrim.onclick = close; document.addEventListener('keydown', e => e.key === 'Escape' && close());
const head = (t, s = '') => `<div class="sh-h"><div><h3>${t}</h3>${s ? `<small>${s}</small>` : ''}</div><button class="ibtn" data-close aria-label="إغلاق"><svg class="ic"><use href="#i-x"/></svg></button></div>`;

/* ---------- listing ---------- */
let L = {};
const listing = f => {
  L = {q: '', cat: '', brand: '', flag: '', sort: 'rec', max: 0, ...f};
  let list = P.filter(p => (!L.cat || p.cat === L.cat) && (!L.brand || p.brand === L.brand) && (!L.flag || p.flags.includes(L.flag)) && (!L.q || match(p, L.q)) && (!L.max || p.price <= L.max));
  ({low: () => list.sort((a, b) => a.price - b.price), high: () => list.sort((a, b) => b.price - a.price), rate: () => list.sort((a, b) => b.rate - a.rate), rec: () => list.sort((a, b) => b.flags.includes('hot') - a.flags.includes('hot') || b.rev - a.rev)})[L.sort]();
  const brands = [...new Set(P.filter(p => !L.cat || p.cat === L.cat).map(p => p.brand))];
  const title = L.q ? `نتايج البحث عن “${esc(L.q)}”` : L.cat ? catName(L.cat) : L.brand ? L.brand : L.flag === 'deal' ? 'العروض' : L.flag === 'hot' ? 'الأكثر مبيعًا' : 'كل المنتجات';
  const prices = L.cat === 'phones' ? [[0, 'أي سعر'], [10000, 'أقل من 10 آلاف'], [20000, 'أقل من 20 ألف'], [40000, 'أقل من 40 ألف']] : [[0, 'أي سعر'], [500, 'أقل من 500'], [2000, 'أقل من 2,000'], [10000, 'أقل من 10 آلاف']];
  open(head(title, `${list.length} منتج`) + `<div class="sh-body"><div class="lf">
    <select id="lSort" aria-label="ترتيب"><option value="rec">الأنسب</option><option value="low">السعر: من الأقل</option><option value="high">السعر: من الأعلى</option><option value="rate">الأعلى تقييمًا</option></select>
    <div class="lchips">${prices.map(([v, n]) => `<button class="chip ${L.max === v ? 'is-on' : ''}" data-lmax="${v}">${n}</button>`).join('')}</div></div>
    <div class="lchips brands-f"><button class="chip ${!L.brand ? 'is-on' : ''}" data-lbrand="">كل الماركات</button>${brands.map(b => `<button class="chip ${L.brand === b ? 'is-on' : ''}" data-lbrand="${b}">${b}</button>`).join('')}</div>
    <div class="lgrid">${list.map(card).join('') || '<p class="dim">مفيش منتجات بالاختيار ده.</p>'}</div></div>`, 'list', true);
  $('#lSort').value = L.sort; $('#lSort').onchange = e => listing({...L, sort: e.target.value});
};

/* ---------- product ---------- */
const product = id => {
  const p = byId(id); if (!p) return; let qty = 1, months = 12;
  const similar = P.filter(x => x.cat === p.cat && x.id !== p.id).sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price)).slice(0, 4);
  const extra = p.cat === 'phones' ? P.filter(x => ['cases', 'screens', 'charge'].includes(x.cat) && (x.n.includes(p.brand === 'Apple' ? 'iPhone' : p.brand) || x.brand === p.brand || x.cat === 'charge')).slice(0, 3) : [];
  const instRow = () => [6, 12, 24].map(m => `<button class="chip ${months === m ? 'is-on' : ''}" data-mon="${m}">${m} شهر</button>`).join('');
  open(head(p.brand, catName(p.cat)) + `<div class="sh-body pd">
    <div class="pd-img"><img src="${IMG(p.img, 900)}" alt="">${p.old ? `<span class="off">-${Math.round((1 - p.price / p.old) * 100)}%</span>` : ''}</div>
    <div class="pd-i"><h2>${esc(p.n)}</h2><div class="rt">${stars(p.rate)}<small>${p.rate} · ${p.rev} تقييم</small></div>
      <div class="pr big"><b>${egp(p.price)}</b>${p.old ? `<s>${egp(p.old)}</s><span class="save">وفّر ${egp(p.old - p.price)}</span>` : ''}</div><small class="dim">السعر شامل ضريبة القيمة المضافة</small>
      ${p.price >= 3000 ? `<div class="inst-box"><b>قسّطها بفوايد 0%</b><div class="mons" id="mons">${instRow()}</div><p id="instTxt">${egp(p.price / months)} شهريًا لمدة ${months} شهر مع valU أو أمان</p></div>` : ''}
      <ul class="assure"><li><svg class="ic"><use href="#i-truck"/></svg>يوصلك ${eta()}</li><li><svg class="ic"><use href="#i-shield"/></svg>${['phones', 'tablets', 'wear'].includes(p.cat) ? 'ضمان الوكيل سنة' : 'ضمان 6 شهور'}</li><li><svg class="ic"><use href="#i-return"/></svg>استرجاع مجاني خلال 14 يوم</li><li><svg class="ic"><use href="#i-cash"/></svg>دفع عند الاستلام متاح</li></ul>
      ${extra.length ? `<h4>اشتري معاه</h4><div class="mini-row">${extra.map(x => `<button class="mini" data-pid="${x.id}"><img src="${IMG(x.img, 120)}" alt=""><span>${esc(x.n)}</span><b>${egp(x.price)}</b></button>`).join('')}</div>` : ''}</div>
    ${similar.length ? `<div class="pd-sim"><h4>منتجات مشابهة</h4><div class="lgrid">${similar.map(card).join('')}</div></div>` : ''}</div>
    <div class="sh-foot pd-foot"><div class="qty"><button data-pq="1" aria-label="زيادة">+</button><b id="pq">1</b><button data-pq="-1" aria-label="نقص">−</button></div><button class="btn btn-line wbtn2" data-wish="${p.id}" aria-label="المفضلة"><svg class="ic"><use href="#i-heart"/></svg></button><button class="btn btn-g" id="pdAdd">أضف للسلة · ${egp(p.price)}</button></div>`, 'prod', true);
  $$('[data-pq]', sheet).forEach(b => b.onclick = () => { qty = Math.max(1, Math.min(5, qty + +b.dataset.pq)); $('#pq').textContent = qty; $('#pdAdd').textContent = `أضف للسلة · ${egp(p.price * qty)}`; });
  $('#mons') && ($('#mons').onclick = e => { const b = e.target.closest('[data-mon]'); if (!b) return; months = +b.dataset.mon; $('#mons').innerHTML = instRow(); $('#instTxt').textContent = `${egp(p.price / months)} شهريًا لمدة ${months} شهر مع valU أو أمان`; });
  $('#pdAdd').onclick = () => { cart[id] = (cart[id] || 0) + qty; sync(); openCart(); };
};

/* ---------- cart / checkout ---------- */
const lines = () => Object.entries(cart).map(([id, q]) => ({p: byId(id), q})).filter(l => l.p);
const totals = () => { const sub = lines().reduce((s, l) => s + l.p.price * l.q, 0); const save = lines().reduce((s, l) => s + (l.p.old ? (l.p.old - l.p.price) * l.q : 0), 0); const ship = !sub || sub >= FREE ? 0 : SHIP; return {sub, save, ship, total: sub + ship}; };
const sync = () => { store.set('cart', cart); store.set('wish', wish); const n = Object.values(cart).reduce((a, b) => a + b, 0); $('#cartBadge').textContent = n; $('#cartBadge').classList.toggle('is-on', n > 0); $('#wishBadge').textContent = wish.length; $('#wishBadge').classList.toggle('is-on', wish.length > 0); };
const sumHtml = t => `<div class="sum"><div><span>المجموع</span><b>${egp(t.sub)}</b></div><div><span>الشحن</span><b>${t.ship ? egp(t.ship) : '<em>مجاني</em>'}</b></div><div class="grand"><span>الإجمالي</span><b>${egp(t.total)}</b></div>${t.save ? `<p class="saved">إنت موفّر ${egp(t.save)} في الطلب ده 🎉</p>` : ''}</div>`;
const openCart = () => { const Ls = lines(), t = totals();
  if (!Ls.length) return open(head('السلة') + '<div class="sh-body blank"><svg class="ic"><use href="#i-cart"/></svg><b>السلة فاضية</b><p class="dim">شوف العروض وضيف اللي يعجبك.</p><button class="btn btn-g" data-flag="deal">شوف العروض</button></div>', 'cart');
  open(head('السلة', `${Ls.reduce((a, l) => a + l.q, 0)} منتج`) + `<div class="sh-body">${t.sub < FREE ? `<p class="ship-n">ضيف بـ ${egp(FREE - t.sub)} كمان والشحن يبقى <b>مجاني</b></p>` : '<p class="ship-n ok">✓ طلبك عليه شحن مجاني</p>'}
    ${Ls.map(({p, q}) => `<div class="line"><img src="${IMG(p.img, 200)}" alt=""><div><b>${esc(p.n)}</b><small>${egp(p.price)}</small><div class="ln-f"><div class="qty sm"><button data-q="${p.id}" data-d="1" aria-label="زيادة">+</button><b>${q}</b><button data-q="${p.id}" data-d="-1" aria-label="نقص">−</button></div><button class="rm" data-rm="${p.id}"><svg class="ic"><use href="#i-trash"/></svg>شيل</button></div></div><b class="lp">${egp(p.price * q)}</b></div>`).join('')}
    ${sumHtml(t)}</div><div class="sh-foot"><button class="btn btn-g btn-full" data-checkout>إتمام الطلب · ${egp(t.total)}</button></div>`, 'cart'); };
const openWish = () => { const Ls = wish.map(byId).filter(Boolean);
  open(head('المفضلة', `${Ls.length} منتج`) + `<div class="sh-body">${Ls.length ? `<div class="lgrid">${Ls.map(card).join('')}</div>` : '<div class="blank"><svg class="ic"><use href="#i-heart"/></svg><b>مفيش حاجة في المفضلة</b><p class="dim">دوس على القلب في أي منتج عشان تحفظه.</p></div>'}</div>`, 'wish', true); };
const checkout = () => { const prof = store.get('profile', {}), t = totals();
  open(head('إتمام الطلب', 'نسخة تجريبية: مفيش أي فلوس هتتخصم') + `<form class="sh-body" id="coF" novalidate>
    <h4>1. عنوان التوصيل</h4>
    <div class="row2"><label class="fl"><span>الاسم بالكامل</span><input id="cN" value="${esc(prof.name || '')}" autocomplete="name"></label><label class="fl"><span>رقم الموبايل</span><input id="cP" type="tel" dir="ltr" placeholder="01xxxxxxxxx" value="${esc(prof.phone || '')}" autocomplete="tel"></label></div>
    <div class="row2"><label class="fl"><span>المحافظة</span><select id="cG">${GOVS.map(g => `<option ${g === prof.gov ? 'selected' : ''}>${g}</option>`).join('')}</select></label><label class="fl"><span>المنطقة</span><input id="cA" value="${esc(prof.area || '')}" placeholder="مثلًا: مدينة نصر"></label></div>
    <label class="fl"><span>الشارع والعمارة والدور والشقة</span><input id="cS" value="${esc(prof.street || '')}"></label>
    <h4>2. طريقة الدفع</h4><div class="pays">
      <label class="pay"><input type="radio" name="pay" checked><span><b>الدفع عند الاستلام</b><small>كاش أو فيزا مع المندوب</small></span></label>
      <label class="pay dis"><input type="radio" name="pay" disabled><span><b>فيزا / ماستركارد / ميزة</b><small>مش متاح في النسخة التجريبية</small></span></label>
      <label class="pay dis"><input type="radio" name="pay" disabled><span><b>تقسيط valU / أمان / سوهولة</b><small>مش متاح في النسخة التجريبية</small></span></label>
      <label class="pay dis"><input type="radio" name="pay" disabled><span><b>فودافون كاش / InstaPay</b><small>مش متاح في النسخة التجريبية</small></span></label></div>
    ${sumHtml(t)}<p class="msg" id="coOut" role="alert"></p></form>
    <div class="sh-foot"><button class="btn btn-g btn-full" form="coF">أكّد الطلب · ${egp(t.total)}</button></div>`, 'co');
  $('#coF').onsubmit = e => { e.preventDefault(); const n = $('#cN').value.trim(), ph = $('#cP').value.replace(/\D/g, ''), a = $('#cA').value.trim(), s = $('#cS').value.trim(), o = $('#coOut');
    const err = n.length < 3 ? 'اكتب اسمك بالكامل' : !/^01[0125]\d{8}$/.test(ph) ? 'رقم الموبايل لازم 11 رقم ويبدأ بـ 01' : a.length < 2 ? 'اكتب المنطقة' : s.length < 5 ? 'اكتب العنوان بالتفصيل' : '';
    if (err) { o.className = 'msg is-err'; o.textContent = err; return; }
    store.set('profile', {name: n, phone: ph, gov: $('#cG').value, area: a, street: s});
    const ord = {no: 'PM' + String(Date.now()).slice(-8), at: Date.now(), items: lines().map(({p, q}) => [p.id, q]), total: totals().total, gov: $('#cG').value};
    orders.unshift(ord); store.set('orders', orders); cart = {}; sync();
    open(head('تم الطلب ✅') + `<div class="sh-body blank"><span class="okc"><svg class="ic"><use href="#i-check"/></svg></span><b>شكرًا يا ${esc(n.split(' ')[0])}!</b><p>رقم طلبك <b dir="ltr">${ord.no}</b> وهيوصلك ${eta()}.</p><p class="dim">هنكلمك على ${ph} نأكد الطلب. هتدفع ${egp(ord.total)} للمندوب.</p><p class="dim sm">نسخة تجريبية: الطلب ما اتبعتش لأي حد.</p></div><div class="sh-foot two"><button class="btn btn-line" data-open="orders">طلباتي</button><button class="btn btn-g" data-close>كمّل تسوق</button></div>`, 'done'); };
};
const openOrders = () => { const sv = store.get('repairs', []);
  open(head('طلباتي') + `<div class="sh-body">${orders.length || sv.length ? orders.map(o => `<div class="ord"><div class="ord-h"><b dir="ltr">${o.no}</b><span>${egp(o.total)}</span></div><div class="ord-i">${o.items.map(([id]) => byId(id) ? `<img src="${IMG(byId(id).img, 100)}" alt="">` : '').join('')}</div><small class="dim">قيد التجهيز · ${o.gov}</small></div>`).join('') + sv.map(r => `<div class="ord"><div class="ord-h"><b dir="ltr">${r.code}</b><span>${egp(r.min)} – ${egp(r.max)}</span></div><small class="dim">صيانة ${r.model} · ${r.issues.join('، ')}</small></div>`).join('') : '<div class="blank"><b>مفيش طلبات لسه</b></div>'}</div>`, 'orders'); };

/* ---------- repair booking ---------- */
const RB = {Apple: ['iPhone 17 Pro Max', 'iPhone 17 Pro', 'iPhone 17', 'iPhone 16 Pro Max', 'iPhone 16', 'iPhone 15 Pro Max', 'iPhone 15', 'iPhone 14', 'iPhone 13', 'iPhone 12', 'iPhone 11'], Samsung: ['Galaxy S25 Ultra', 'Galaxy S24 Ultra', 'Galaxy S23', 'Galaxy A56', 'Galaxy A36', 'Galaxy A17', 'Galaxy A15', 'Galaxy A05'], Xiaomi: ['Redmi Note 15 Pro', 'Redmi Note 14', 'Redmi Note 13', 'Redmi 15C', 'Poco X7'], OPPO: ['Reno14 F', 'Reno13', 'A6', 'A79'], 'أخرى': ['Honor', 'Infinix', 'Tecno', 'realme', 'vivo', 'Huawei']};
const ISS = [['screen', 'شاشة مكسورة', [1200, 9000]], ['battery', 'بطارية', [650, 3500]], ['port', 'مدخل شحن', [350, 1200]], ['back', 'ضهر مكسور', [500, 3000]], ['camera', 'كاميرا', [800, 5500]], ['water', 'وقع في مية', [600, 2500]], ['soft', 'سوفت وير / فورمات', [200, 450]], ['speaker', 'سماعة / مايك', [300, 1100]]];
let sB = 'Apple', sIss = ['screen'];
const tier = () => { const m = $('#sModel').value; if (/Pro Max|Ultra/.test(m)) return 1; if (/Pro|S2|Galaxy S|Reno1/.test(m)) return .75; if (/iPhone 1[5-7]/.test(m)) return .62; if (/iPhone/.test(m)) return .42; return .28; };
const renderSvc = () => {
  $('#sBrands').innerHTML = Object.keys(RB).map(b => `<button type="button" class="chip ${sB === b ? 'is-on' : ''}" data-sb="${b}">${b}</button>`).join('');
  if (!$('#sModel').dataset.b || $('#sModel').dataset.b !== sB) { $('#sModel').innerHTML = RB[sB].map(m => `<option>${m}</option>`).join(''); $('#sModel').dataset.b = sB; }
  $('#sIssues').innerHTML = ISS.map(([k, n]) => `<button type="button" class="iss ${sIss.includes(k) ? 'is-on' : ''}" data-iss="${k}" aria-pressed="${sIss.includes(k)}">${n}</button>`).join('');
  const t = tier(), sel = ISS.filter(i => sIss.includes(i[0]));
  const lo = sel.reduce((s, [, , [a, b]]) => s + Math.round((a + (b - a) * t * .8) / 50) * 50, 0), hi = sel.reduce((s, [, , [a, b]]) => s + Math.round((a + (b - a) * t) / 50) * 50, 0);
  const pick = $('[name=sWay]:checked')?.value === 'pickup' ? 100 : 0;
  $('#sEst').innerHTML = sel.length ? `<span>التكلفة المتوقعة</span><b>${egp(lo + pick)} – ${egp(hi + pick)}</b><small>${sIss.includes('screen') || sIss.includes('battery') ? 'قطع غيار أصلية · ' : ''}الفحص مجاني لو صلّحت عندنا</small>` : '<span>اختار مشكلة واحدة على الأقل</span>';
  return {lo: lo + pick, hi: hi + pick};
};
$('#svcF').addEventListener('click', e => { const b = e.target.closest('[data-sb]'); if (b) { sB = b.dataset.sb; renderSvc(); } const i = e.target.closest('[data-iss]'); if (i) { const k = i.dataset.iss; sIss = sIss.includes(k) ? sIss.filter(x => x !== k) : [...sIss, k]; renderSvc(); } });
$('#svcF').addEventListener('change', renderSvc);
$('#svcF').onsubmit = e => { e.preventDefault(); const n = $('#sName').value.trim(), ph = $('#sPhone').value.replace(/\D/g, ''), o = $('#sOut');
  const err = !sIss.length ? 'اختار المشكلة' : n.length < 3 ? 'اكتب اسمك' : !/^01[0125]\d{8}$/.test(ph) ? 'رقم الموبايل لازم 11 رقم ويبدأ بـ 01' : '';
  if (err) { o.className = 'msg is-err'; o.textContent = err; return; }
  const {lo, hi} = renderSvc(), r = {code: 'SV' + String(Date.now()).slice(-6), model: $('#sModel').value, issues: ISS.filter(i => sIss.includes(i[0])).map(i => i[1]), min: lo, max: hi, way: $('[name=sWay]:checked').value};
  const rs = store.get('repairs', []); rs.unshift(r); store.set('repairs', rs); o.className = 'msg'; o.textContent = '';
  open(head('تم حجز الصيانة 🔧', `رقم الحجز ${r.code}`) + `<div class="sh-body blank"><span class="okc"><svg class="ic"><use href="#i-tool"/></svg></span><b>${r.model}</b><p>${r.issues.join(' + ')}</p><p>التكلفة المتوقعة <b>${egp(r.min)} – ${egp(r.max)}</b></p><p class="dim">${r.way === 'pickup' ? 'المندوب هيكلمك يستلم الجهاز من البيت خلال ساعتين.' : 'تقدر تيجي الفرع في أي وقت من 11 الصبح لـ 12 بالليل، وقول رقم الحجز.'}</p><p class="dim sm">نسخة تجريبية: الحجز ما اتبعتش لأي حد.</p></div><div class="sh-foot"><button class="btn btn-g btn-full" data-close>تمام</button></div>`, 'svc'); };

/* ---------- clicks ---------- */
document.addEventListener('click', e => {
  const g = s => e.target.closest(s);
  if (g('[data-close]')) return close();
  if (g('[data-add]')) { const id = g('[data-add]').dataset.add; cart[id] = (cart[id] || 0) + 1; sync(); toast(`<svg class="ic"><use href="#i-check"/></svg> اتضاف للسلة · <u data-open="cart">شوف السلة</u>`); return; }
  if (g('[data-wish]')) { const id = g('[data-wish]').dataset.wish, k = wish.indexOf(id); k > -1 ? wish.splice(k, 1) : wish.push(id); sync(); $$(`[data-wish="${id}"]`).forEach(b => b.classList.toggle('on', k < 0)); toast(k > -1 ? 'اتشال من المفضلة' : 'اتحفظ في المفضلة ♥'); if (view === 'wish') openWish(); return; }
  if (g('[data-q]')) { const b = g('[data-q]'), id = b.dataset.q; cart[id] = Math.min(5, cart[id] + +b.dataset.d); if (cart[id] <= 0) delete cart[id]; sync(); return openCart(); }
  if (g('[data-rm]')) { delete cart[g('[data-rm]').dataset.rm]; sync(); return openCart(); }
  if (g('[data-checkout]')) return checkout();
  if (g('[data-open]')) { setMenu(false); return ({cart: openCart, wish: openWish, orders: openOrders})[g('[data-open]').dataset.open](); }
  if (g('[data-pbrand]')) { pBrand = g('[data-pbrand]').dataset.pbrand; pShow = 10; return renderPhones(); }
  if (g('[data-atab]')) { aTab = g('[data-atab]').dataset.atab; return renderAcc(); }
  if (g('[data-lbrand]')) return listing({...L, brand: g('[data-lbrand]').dataset.lbrand});
  if (g('[data-lmax]')) return listing({...L, max: +g('[data-lmax]').dataset.lmax});
  if (g('[data-cat]')) { setMenu(false); return listing({cat: g('[data-cat]').dataset.cat}); }
  if (g('[data-brand]')) return listing({brand: g('[data-brand]').dataset.brand});
  if (g('[data-flag]')) return listing({flag: g('[data-flag]').dataset.flag});
  if (g('[data-go]')) { $('#' + g('[data-go]').dataset.go).scrollIntoView({behavior: 'smooth'}); return; }
  const pid = g('[data-pid]'); if (pid) { if (view === 'prod') lastFocus = null; return product(pid.dataset.pid); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.pc')) product(e.target.dataset.pid); });
$('#newsF').onsubmit = e => { e.preventDefault(); const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('#nE').value.trim()), o = $('#nOut'); o.className = 'msg ' + (ok ? 'is-ok' : 'is-err'); o.textContent = ok ? 'تمام! كود خصمك: PM100 (خصم 100 ج.م على أول طلب)' : 'اكتب إيميل صحيح'; if (ok) e.target.reset(); };

/* ---------- menu / misc ---------- */
$('#mnav').innerHTML = $('.nav-in').innerHTML + '<button data-open="orders">طلباتي</button>';
const drawer = $('#drawer'), ovl = $('#ovl');
function setMenu(on) { drawer.classList.toggle('is-open', on); ovl.classList.toggle('is-open', on); drawer.setAttribute('aria-hidden', !on); }
$('#burger').onclick = () => setMenu(true); ovl.onclick = () => setMenu(false);
drawer.addEventListener('click', e => { if (e.target.closest('a,[data-close-menu]')) setMenu(false); });
const wa = 'https://wa.me/201000000000?text=' + encodeURIComponent('أهلًا فون ميكر، عندي استفسار');
$$('.waL').forEach(a => { a.href = wa; a.target = '_blank'; a.rel = 'noopener'; });
$('#yr').textContent = new Date().getFullYear();
renderHome(); renderSvc(); sync();
}
