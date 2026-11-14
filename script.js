const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');

if (menuButton && navigation) {
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', '메뉴 열기');
    navigation.classList.remove('is-open');
    navigation.querySelectorAll('.submenu-toggle').forEach((toggle) => {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', `${toggle.closest('.nav-item').querySelector('.nav-heading > a').textContent.trim()} 하위 메뉴 열기`);
      toggle.closest('.nav-item').classList.remove('submenu-open');
    });
  };

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? '메뉴 열기' : '메뉴 닫기');
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  navigation.querySelectorAll('.submenu-toggle').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      const item = toggle.closest('.nav-item');
      const label = item.querySelector('.nav-heading > a').textContent.trim();

      navigation.querySelectorAll('.submenu-toggle').forEach((otherToggle) => {
        const otherItem = otherToggle.closest('.nav-item');
        otherToggle.setAttribute('aria-expanded', 'false');
        otherToggle.setAttribute('aria-label', `${otherItem.querySelector('.nav-heading > a').textContent.trim()} 하위 메뉴 열기`);
        otherItem.classList.remove('submenu-open');
      });

      if (!isOpen) {
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', `${label} 하위 메뉴 닫기`);
        item.classList.add('submenu-open');
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });
}

const year = document.querySelector('#current-year');
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const productsSection = document.querySelector('.products-section');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (productsSection && 'IntersectionObserver' in window && !prefersReducedMotion) {
  productsSection.classList.add('is-reveal-ready');

  const productsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        productsSection.classList.add('is-visible');
        observer.unobserve(productsSection);
      }
    });
  }, { threshold: 0.15 });

  productsObserver.observe(productsSection);
}

const businessRevealItems = document.querySelectorAll([
  '.business-page .business-domain',
  '.business-page .business-application-image',
  '.business-page .business-application-copy',
  '.business-page .business-contact-section h2',
  '.business-page .business-contact-section > .corf-contact-inner > div > p:last-child',
  '.business-page .business-contact-section .corf-button'
].join(', '));

if (businessRevealItems.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
  businessRevealItems.forEach((item) => {
    item.classList.add('business-scroll-reveal', 'is-reveal-ready');
  });

  const businessObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });

  businessRevealItems.forEach((item) => businessObserver.observe(item));
}

const greetingRevealItems = document.querySelectorAll('.greeting-page .greeting-reveal');

if (greetingRevealItems.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
  greetingRevealItems.forEach((item) => item.classList.add('is-reveal-ready'));

  const greetingObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });

  greetingRevealItems.forEach((item) => greetingObserver.observe(item));
}
