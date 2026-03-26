(function initThemeToggle() {
  const saved = window.localStorage?.getItem('ecommerce:theme');
  if (saved === 'dark' || saved === 'light') {
    document.documentElement.style.colorScheme = saved;
  }
})();
