// Resolve the palette before the page is painted.
(() => {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const key = 'tao-shi-theme';
  let override;
  let button;

  function apply() {
    const dark = override ? override === 'dark' : system.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    if (!button) return;
    const label = root.lang === 'en'
      ? (dark ? 'Switch to light mode' : 'Switch to dark mode')
      : (dark ? '切换至浅色模式' : '切换至深色模式');
    button.title = label;
    button.setAttribute('aria-label', label);
  }

  function restore() {
    try { override = localStorage.getItem(key); } catch {}
    apply();
  }
  restore();
  window.addEventListener('pageshow', restore);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restore();
  });
  system.addEventListener('change', apply);

  document.addEventListener('DOMContentLoaded', () => {
    button = document.querySelector('.theme-switch');
    if (!button) return;
    button.innerHTML = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path class="moon" d="M20.6 13.7A9 9 0 0 1 10.3 3.4 9 9 0 1 0 20.6 13.7Z"/>' +
      '<g class="sun"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/></g></svg>';
    apply();
    button.hidden = false;
    button.addEventListener('click', () => {
      override = root.dataset.theme === 'dark' ? 'light' : 'dark';
      apply();
      try { localStorage.setItem(key, override); } catch {}
    });
  });
})();
