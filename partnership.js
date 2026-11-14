const partnershipContactValues = document.querySelectorAll('.partnership-contact-value[data-contact-type]');

partnershipContactValues.forEach((contact) => {
  const value = (contact.dataset.contactValue || '').trim();
  const type = contact.dataset.contactType;

  if (!value) {
    return;
  }

  const link = document.createElement('a');
  link.className = contact.className;
  link.textContent = value;

  if (type === 'email' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    link.href = `mailto:${value}`;
    link.setAttribute('aria-label', `이메일 보내기: ${value}`);
  } else if (type === 'phone' && /\d/.test(value)) {
    link.href = `tel:${value.replace(/[^\d+]/g, '')}`;
    link.setAttribute('aria-label', `전화 걸기: ${value}`);
  } else {
    return;
  }

  contact.replaceWith(link);
});

const partnershipRevealItems = document.querySelectorAll('.partnership-page .partnership-reveal');
const partnershipReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (partnershipRevealItems.length && 'IntersectionObserver' in window && !partnershipReducedMotion) {
  partnershipRevealItems.forEach((item) => item.classList.add('is-reveal-ready'));

  const partnershipObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });

  partnershipRevealItems.forEach((item) => partnershipObserver.observe(item));
}
