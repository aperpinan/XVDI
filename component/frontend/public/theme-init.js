// Apply the saved RockyXvdi theme before the app loads, so there is no light flash.
// Must match src/lib/theme.ts (storage key and values).
;(function () {
  try {
    var choice = localStorage.getItem('rockyxvdi-theme') || 'auto'
    var dark =
      choice === 'dark' ||
      (choice === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)
    if (dark) document.documentElement.classList.add('dark')
  } catch (e) {
    /* storage blocked: stay light */
  }
})()
