// Phase 1 feature module: dark/light theme preference.
(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('[data-theme-toggle]');
  if (!toggle) return;

  const setTheme = (theme) => {
    const normalized = theme === 'light' ? 'light' : 'dark';
    root.dataset.theme = normalized;
    toggle.setAttribute('aria-pressed', String(normalized === 'light'));
    toggle.innerHTML = normalized === 'light'
      ? '<span aria-hidden="true">☾</span> Dark mode'
      : '<span aria-hidden="true">☼</span> Light mode';
  };

  let storedTheme = 'dark';
  try { storedTheme = localStorage.getItem('farhad-theme') || 'dark'; } catch (_) { /* Storage may be disabled. */ }
  setTheme(storedTheme);

  toggle.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    try { localStorage.setItem('farhad-theme', nextTheme); } catch (_) { /* Theme still works for this visit. */ }
  });
})();
