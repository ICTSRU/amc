/* فيديو الدليل بلغة الصفحة، والانتقال إلى خطوة محددة فيه */
(function () {
  'use strict';
  var GUIDE = /*CHAPTERS*/{"ar": {"len": "دقيقة و23 ثانية", "ch": [["ابدأ من صفحة المركز", 3.0], ["اختر «عضو هيئة التدريس»", 8.1], ["أربع خدمات في مكان واحد", 13.0], ["املأ بيانات الاختبار", 17.9], ["ارفع الملف وأكّد أنه النهائي", 24.3], ["احتفظ برقم الطلب", 29.7], ["تابع من «طلباتي»", 34.1], ["أرسلت ملفاً خاطئاً؟ استبدله", 38.6], ["أعاد المركز طلبك؟ أرسل التصحيح", 42.8], ["احجز من التقويم", 49.7], ["تصلك رسالة عند الجاهزية", 56.9], ["وقّع عند الاستلام من حسابك", 61.6], ["اختر اللغة والمظهر", 67.0], ["تحتاج مساعدة؟", 74.4]]}, "en": {"len": "1 min 23 s", "ch": [["Start from the center page", 3.0], ["Choose “Faculty member”", 8.1], ["Four services in one place", 13.0], ["Fill in the exam details", 17.9], ["Upload the file and confirm it is final", 24.2], ["Keep the request number", 29.6], ["Track it in “My requests”", 34.0], ["Sent the wrong file? Replace it", 38.4], ["Request returned? Send a correction", 42.6], ["Book from the calendar", 49.5], ["You get an email when it is ready", 56.8], ["Sign for pickup from your account", 61.4], ["Choose language and appearance", 66.9], ["Need help?", 74.3]]}}/*END*/, V = '?v=2.7', v = document.getElementById('v'), box = document.getElementById('chs'), now = 'ar';
  box.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; v.currentTime = +b.dataset.s; var p = v.play(); if (p) p.catch(function () { }); });
  addEventListener('amc-ui', function () {
    var l = window.AMC_UI.lang, g = GUIDE[l]; if (l === now || !g) return; now = l;
    v.src = 'help/faculty-guide' + (l === 'en' ? '-en' : '') + '.mp4' + V; v.poster = v.src.replace('.mp4', '.jpg'); document.getElementById('len').textContent = g.len + '.';
    box.replaceChildren.apply(box, g.ch.map(function (c) { var li = document.createElement('li'), b = document.createElement('button'), t = document.createElement('bdi'); b.type = 'button'; b.dataset.s = c[1]; t.dir = 'ltr'; t.textContent = Math.floor(c[1] / 60) + ':' + ('0' + Math.floor(c[1] % 60)).slice(-2); b.append(t, c[0]); li.append(b); return li; }));
  });
})();
