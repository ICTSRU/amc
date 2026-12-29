/* مركز التقييم والقياس — صفحة البداية: توجيه فقط. لا تجمع بيانات ولا تطلب كلمة مرور. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); }, KEY = 'amc-as', timer = 0;
  var url = String(window.AMC_WEB_APP_URL || '').trim();
  // لا يوجَّه الزائر إلا إلى تطبيق Google Apps Script منشور
  var ready = /^https:\/\/script\.google\.com\/(a\/macros\/sr\.edu\.sa|macros)\/s\/[\w-]{20,}\/exec$/.test(url);
  if (!ready) { $('soon').hidden = false; $('choices').hidden = true; $('foot').hidden = true; return; }
  // يفرض حساب الجامعة عند وجود أكثر من حساب Google في المتصفح
  url = url.replace('.com/macros/s/', '.com/a/macros/sr.edu.sa/s/');

  var qs = new URLSearchParams(location.search), req = /^[A-Z0-9-]{5,30}$/.test(qs.get('r') || '') ? qs.get('r') : '';
  var ok = function (v) { return v === 'center' || v === 'faculty' ? v : ''; };
  var target = function (as) { var u = window.AMC_UI || {}; return url + '?as=' + as + (req ? '&r=' + encodeURIComponent(req) : '') + '&lang=' + (u.lang || 'ar') + '&theme=' + (u.theme || 'light'); };
  var saved = ''; try { saved = ok(localStorage.getItem(KEY)); } catch (e) { }

  // تنتقل اللغة والمظهر المختاران إلى المنصة
  var links = function () { document.querySelectorAll('[data-as]').forEach(function (a) { a.href = target(a.dataset.as); }); $('other').href = 'https://accounts.google.com/AccountChooser?hd=sr.edu.sa&continue=' + encodeURIComponent(target(saved || 'faculty')); };
  links(); addEventListener('amc-ui', links);
  document.querySelectorAll('[data-as]').forEach(function (a) {
    a.addEventListener('click', function () { clearTimeout(timer); try { localStorage.setItem(KEY, a.dataset.as); } catch (e) { } });
  });

  // من اختار مرة يُنقل تلقائياً في المرات التالية
  var as = ok(qs.get('as')) || saved;
  if (as && qs.get('stay') !== '1') {
    $('auto').hidden = false;
    $('autoText').textContent = as === 'center' ? 'جارٍ نقلك إلى إدارة المركز…' : 'جارٍ نقلك إلى خدمات عضو هيئة التدريس…';
    timer = setTimeout(function () { location.replace(target(as)); }, 2500);
    $('stop').addEventListener('click', function () { clearTimeout(timer); $('auto').hidden = true; try { localStorage.removeItem(KEY); } catch (e) { } });
  }
})();
