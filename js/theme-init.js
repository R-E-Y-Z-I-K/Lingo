(function () {
  try {
    var saved = window.localStorage.getItem('lexi_theme_v1');
    if (saved !== 'light' && saved !== 'dark') {
      saved = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.dataset.theme = saved;
  } catch (err) {
    document.documentElement.dataset.theme = 'light';
  }
})();
