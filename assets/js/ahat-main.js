/**
 * AHAT — shared page script.
 * Kept intentionally small: only progressive enhancements that work on every page.
 */
(function () {
  'use strict';

  // Copy-to-clipboard for BibTeX blocks: <button class="copy-btn" data-copy="element-id">
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = document.getElementById(btn.getAttribute('data-copy'));
      if (!target || !navigator.clipboard) return;
      navigator.clipboard.writeText(target.textContent.trim()).then(function () {
        var original = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(function () {
          btn.textContent = original;
        }, 1600);
      });
    });
  });
})();
