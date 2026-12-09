/* Archive category filters. Navigation and documents also work without JS. */
'use strict';

const filterButtons = document.querySelectorAll('[data-filter]');
const artifactCards = document.querySelectorAll('[data-category]');
const filterStatus = document.getElementById('filter-status');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedCategory = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((otherButton) => {
      otherButton.setAttribute('aria-pressed', String(otherButton === button));
    });

    artifactCards.forEach((card) => {
      const matches = selectedCategory === 'All' ||
        card.dataset.category === selectedCategory;
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    // Screen readers announce the result without moving keyboard focus.
    if (filterStatus) {
      filterStatus.textContent = `${visibleCount} artifacts shown`;
    }
  });
});

/* Scroll reveals progressively enhance the static pages.
   Content remains visible without JavaScript or IntersectionObserver. */
(() => {
  if (!('IntersectionObserver' in window) ||
      !('matchMedia' in window)) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const selectors = [
    '.intro > .eyebrow', '.intro h2', '.intro-bottom',
    '.feature-text', '.polaroid', '.section-head', '.filters', '.story',
    '.closing', '.article-heading', '.article-hero', '.article-copy',
    '.gallery', '.related', '.journey-title', '.journey-map article',
    '.journey-original', '.journey-reflection > *'
  ];
  const elements = document.querySelectorAll(selectors.join(', '));

  const reveal = (element) => {
    element.classList.add('is-visible');
    observer.unobserve(element);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) reveal(entry.target);
    });
  }, {
    threshold: 0.06,
    rootMargin: '0px 0px -24px 0px'
  });

  elements.forEach((element) => {
    element.classList.add('scroll-reveal');
    if (element.matches('.story, .journey-map article')) {
      const siblings = Array.from(element.parentElement.children);
      const delay = (siblings.indexOf(element) % 2) * 85;
      element.style.setProperty('--reveal-delay', `${delay}ms`);
    }
    observer.observe(element);
  });

  // Add this only after setup succeeds. Hidden content is never the default.
  if (!reducedMotion.matches) {
    document.documentElement.classList.add('motion-ready');
  }

  const respectMotionPreference = () => {
    document.documentElement.classList.toggle('motion-ready', !reducedMotion.matches);
    if (reducedMotion.matches) elements.forEach(reveal);
  };
  reducedMotion.addEventListener?.('change', respectMotionPreference);

  // Keyboard navigation must reveal a target immediately, even below the fold.
  document.addEventListener('focusin', (event) => {
    const element = event.target.closest?.('.scroll-reveal');
    if (element) reveal(element);
  });
})();
