export async function loadComponent(selector) {
  const containers = document.querySelectorAll(selector);
  for (const container of containers) {
    const source = container.dataset.source;
    if (!source) continue;
    try {
      const response = await fetch('/api/components/' + source);
      if (response.ok) {
        const html = await response.text();
        container.innerHTML = html;
        initializeComponentFeatures(container);
      }
    } catch (err) {
      console.warn('Could not load component:', source, err);
    }
  }
}

function initializeComponentFeatures(container) {
  const mobileToggle = container.querySelector('[data-id="mobile-menu-toggle"]');
  const mobileNav = container.querySelector('[data-id="mobile-nav"]');
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      mobileNav.classList.toggle('hidden');
      const icon = mobileToggle.querySelector('i[data-lucide]');
      if (icon) {
        icon.setAttribute('data-lucide', mobileNav.classList.contains('hidden') ? 'menu' : 'x');
        if (window.lucide) window.lucide.createIcons();
      }
    });
  }
  const links = container.querySelectorAll('a[href^=\"#\"]');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href'); if (href === '#') return;
      const target = document.querySelector(href);
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });
}
