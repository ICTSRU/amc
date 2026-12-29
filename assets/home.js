/* مركز التقييم والقياس — الصفحة العامة.
   إذا وُضع AMC_CONTENT_URL في config.js تُقرأ آخر نسخة نشرها المركز من المنصة؛ وإلا يبقى النص الثابت في الصفحة.
   النصوص تُدرج بـ textContent فقط، فلا يُنفَّذ أي وسم داخلها. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var last = null;
  /** النص الإنجليزي الذي كتبه المركز إن وُجد، وإلا النص العربي (ويترجمه القاموس إن عرفه). */
  function tx(o, k) { return (window.AMC_UI && AMC_UI.lang === 'en' && o[k + '_en']) || o[k]; }
  function el(tag, text, cls) { var x = document.createElement(tag); if (cls) x.className = cls; if (text) x.textContent = text; return x; }
  function fmt(d, o) { return new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', Object.assign({ timeZone: 'UTC' }, o)).format(new Date(d + 'T12:00:00Z')); }
  function event(e, open) {
    var a = el('article'), d = el('div', '', 'dt'), b = el('div');
    d.append(el('b', String(+e.date.slice(8))), fmt(e.date, { month: 'long' }) + ' ' + e.date.slice(0, 4));
    b.append(el('h3', tx(e, 'title')));
    var meta = [open ? fmt(e.date, { weekday: 'long' }) : '', e.time, e.mode, tx(e, 'place')].filter(Boolean);
    if (meta.length) { var p = el('p'); meta.forEach(function (t, i) { var x = el('bdi', t); x.dir = 'auto'; if (i) p.append(' · '); p.append(x); }); b.append(p); } if (e.text) b.append(el('p', tx(e, 'text')));
    a.append(d, b);
    if (open && /^https:\/\//.test(e.link || '')) { var l = el('a', 'التسجيل', 'btn s'); l.href = e.link; l.target = '_blank'; l.rel = 'noopener'; a.append(l); }
    return a;
  }
  function fill(box, list, open, none) { box.replaceChildren.apply(box, list.length ? list.map(function (e) { return event(e, open); }) : [el('p', none, 'none')]); }
  function draw(c) {
    if (!c || !Array.isArray(c.events)) return;
    last = c;
    if (c.intro) $('intro').textContent = tx(c, 'intro');
    if (c.about) $('aboutText').textContent = tx(c, 'about');
    if (c.tasks && c.tasks.length) {
      var icons = [].slice.call($('taskList').querySelectorAll('i')).map(function (i) { return i.cloneNode(true); });
      $('taskList').replaceChildren.apply($('taskList'), c.tasks.map(function (t, n) { var a = el('article'); a.append(icons[n % icons.length].cloneNode(true), el('h3', tx(t, 'title')), el('p', tx(t, 'text'))); return a; }));
    }
    var today = new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10), by = function (a, b) { return a.date < b.date ? -1 : 1; };
    fill($('next'), c.events.filter(function (e) { return e.date >= today; }).sort(by), true, 'لا توجد فعاليات قادمة معلنة حالياً. تُعلن الفعاليات الجديدة هنا أولاً.');
    fill($('past'), c.events.filter(function (e) { return e.date < today; }).sort(by).reverse(), false, 'لا توجد فعاليات سابقة.');
    if (c.contact && c.contact.email) { $('mail').href = 'mailto:' + c.contact.email; $('mail').firstChild.textContent = c.contact.email; }
    var at = /^\d{4}-\d\d-\d\d/.exec(c.updatedAt || '');
    if (at) { $('upd').textContent = 'آخر تحديث للمحتوى: ' + fmt(at[0], { day: 'numeric', month: 'long', year: 'numeric' }); $('upd').hidden = false; }
    if (c.contact && c.contact.place) $('place').textContent = tx(c.contact, 'place');
  }
  addEventListener('amc-ui', function () { if (last) draw(last); });
  var url = String(window.AMC_CONTENT_URL || '').trim();
  if (/^https:\/\/script\.google\.com\/[\w\/.-]+\/exec$/.test(url)) fetch(url).then(function (r) { return r.json(); }).then(draw).catch(function () { });
})();
