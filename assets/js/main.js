(() => {
  const root = document.documentElement;
  const theme = document.querySelector('.theme-button');
  const toggle = document.querySelector('.menu-button');
  const nav = document.getElementById('primary-navigation');
  const mobile = matchMedia('(max-width: 760px)');

  function updateTheme() {
    const light = root.dataset.theme === 'light';
    theme.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    document.querySelector('meta[name="theme-color"]').content = light ? '#f7faff' : '#091323';
  }

  theme.hidden = false;
  updateTheme();
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    updateTheme();
    try {
      localStorage.setItem('eluvik-theme', root.dataset.theme);
    } catch {
      // The switch still works for this page.
    }
  });

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.hidden = mobile.matches && !open;
  }

  function resetMenu() {
    toggle.hidden = !mobile.matches;
    setMenu(false);
  }

  root.classList.add('js');
  resetMenu();
  mobile.addEventListener('change', resetMenu);
  toggle.addEventListener('click', () => setMenu(nav.hidden));
  nav.addEventListener('click', () => setMenu(false));
  function closeOutside(event) {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
  }
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
      setMenu(false);
      toggle.focus();
    }
  });
  const contents = document.querySelector('.toc');
  if (contents) {
    const compact = matchMedia('(max-width: 940px)');
    const button = contents.querySelector('button');
    const list = contents.querySelector('#policy-links');
    const heading = contents.querySelector('strong');
    function showLinks(show) {
      button.setAttribute('aria-expanded', String(show));
      list.hidden = !show;
    }
    function layoutContents() {
      button.hidden = !compact.matches;
      heading.hidden = compact.matches;
      showLinks(!compact.matches);
    }
    layoutContents();
    compact.addEventListener('change', layoutContents);
    button.addEventListener('click', () => showLinks(list.hidden));
  }

  window.addEventListener('pageshow', () => {
    resetMenu();
    try {
      root.dataset.theme = localStorage.getItem('eluvik-theme') === 'light' ? 'light' : 'dark';
      updateTheme();
    } catch {
      // Keep the current theme when storage is blocked.
    }
  });
})();
