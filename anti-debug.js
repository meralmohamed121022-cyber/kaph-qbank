(function () {
  'use strict';
  const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (isLocal) return;

  // Disable right-click outside editable inputs
  document.addEventListener('contextmenu', function (e) {
    const tag = (e.target && e.target.tagName || '').toLowerCase();
    if (tag !== 'input' && tag !== 'textarea') {
      e.preventDefault();
    }
  });

  // Block common DevTools shortcuts
  document.addEventListener('keydown', function (e) {
    const key = (e.key || '').toUpperCase();
    if (
      key === 'F12' ||
      (e.ctrlKey && e.shiftKey && ['I', 'J', 'C', 'K'].includes(key)) ||
      (e.ctrlKey && key === 'U')
    ) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  });

  // Silence console in production
  if (typeof window.console !== 'undefined') {
    const noop = function () {};
    ['log', 'debug', 'info', 'warn'].forEach(function (m) {
      try { window.console[m] = noop; } catch (_) {}
    });
  }

  // Docked DevTools size heuristic
  let locked = false;
  function lockScreen() {
    if (locked) return;
    locked = true;
    const overlay = document.createElement('div');
    overlay.id = 'mono-lockdown';
    overlay.setAttribute('style', 'position:fixed;inset:0;z-index:999999;background:#f4f8fb;color:#0b1e35;display:flex;align-items:center;justify-content:center;font-family:Cairo,sans-serif;text-align:center;padding:24px;');
    overlay.innerHTML = '<div style="max-width:420px;background:#fff;padding:32px;border-radius:20px;box-shadow:0 20px 50px rgba(15,61,115,0.12);border:1px solid rgba(15,61,115,0.1)"><h2 style="margin-bottom:10px;color:#0f3d73">تنبيه أمني</h2><p style="color:#52657d;line-height:1.7">يرجى إغلاق أدوات المطورين وإعادة تحميل الصفحة للمتابعة.</p></div>';
    document.body ? document.body.appendChild(overlay) : document.documentElement.appendChild(overlay);
  }

  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.maxTouchPoints > 1 && window.innerWidth < 1024);

  setInterval(function () {
    if (isMobile || !window.outerWidth || !window.outerHeight) return;
    const threshold = 220;
    if (
      window.outerWidth - window.innerWidth > threshold ||
      window.outerHeight - window.innerHeight > threshold
    ) {
      lockScreen();
    }
  }, 1500);
})();
