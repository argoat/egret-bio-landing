/**
 * 鹭白生信 · Egret Bioinformatics Studio
 * Minimal UI Interactions (Mobile Drawer + 1-Click Copy Utilities)
 */
(function () {
  'use strict';

  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.classList.toggle('open');
    });
  }

  document.querySelectorAll('[data-copy-text], [data-copy-target]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const directText = btn.getAttribute('data-copy-text');
      const targetId = btn.getAttribute('data-copy-target');
      let textToCopy = directText || '';

      if (!textToCopy && targetId) {
        const el = document.getElementById(targetId);
        if (el) textToCopy = el.textContent.trim();
      }

      if (!textToCopy || !navigator.clipboard) return;

      const originalLabel = btn.getAttribute('data-original-label') || btn.textContent;
      btn.setAttribute('data-original-label', originalLabel);

      navigator.clipboard.writeText(textToCopy).then(function () {
        btn.textContent = '已复制 ✓';
        setTimeout(function () {
          btn.textContent = originalLabel;
        }, 1800);
      });
    });
  });
})();
