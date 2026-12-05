export const VIEWPORT_CONFIG = { once: true, amount: 0.06 };

export function scrollToSection(href) {
  if (typeof window === 'undefined') return;
  if (href === '#home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const targetSection = document.querySelector(href);
  if (!targetSection) return;

  const targetAnchor = targetSection.querySelector('.section-header') || targetSection;
  const scrolledNavHeight = window.innerWidth <= 768 ? 66 : 70;
  const breathingRoom = 16;
  const targetTop =
    targetAnchor.getBoundingClientRect().top +
    window.scrollY -
    scrolledNavHeight -
    breathingRoom;

  window.scrollTo({
    top: Math.max(0, targetTop),
    behavior: 'smooth',
  });
}
