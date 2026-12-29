/* روابط الدخول القديمة (‎?as= و ?r= و ?stay=) تنتقل إلى صفحة الدخول الجديدة */
if (/[?&](as|r|stay)=/.test(location.search)) location.replace('login.html' + location.search);
