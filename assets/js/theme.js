// Apply the saved palette before the stylesheet paints.
try {
  if (localStorage.getItem('eluvik-theme') === 'light') {
    document.documentElement.dataset.theme = 'light';
  }
} catch {
  // Storage may be unavailable in a private browser session.
}
