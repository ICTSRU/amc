/* الانتقال إلى خطوة محددة في الفيديو */
(function () {
  'use strict';
  var v = document.getElementById('v');
  document.querySelectorAll('.chs button').forEach(function (b) {
    b.addEventListener('click', function () { v.currentTime = +b.dataset.s; var p = v.play(); if (p) p.catch(function () { }); });
  });
})();
