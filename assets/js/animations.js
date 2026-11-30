document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Scroll reveal: CSS hides .reveal only under html.js + no-preference, so content stays visible without JS.
  const revealTargets = document.querySelectorAll(
    '.section-header, .about-profile, .credential-card, .philosophy-card, .highlight-item, .gallery-item, .gallery-full-item, .contact-card, .contact-form-wrapper, .tennis-description, .ski-description, .contact-description'
  );
  revealTargets.forEach((el) => {
    el.classList.add('reveal');
    const siblingIndex = Array.prototype.indexOf.call(el.parentElement.children, el);
    el.style.setProperty('--reveal-delay', `${Math.min(siblingIndex, 6) * 70}ms`);
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry) => {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // Hero video: loads only when motion is welcome; a visible button pauses it (WCAG 2.2.2).
  const heroVideo = document.getElementById('heroVideo');
  const heroVideoToggle = document.getElementById('heroVideoToggle');
  if (heroVideo && heroVideoToggle && !prefersReducedMotion.matches) {
    heroVideo.src = heroVideo.dataset.src;
    heroVideoToggle.hidden = false;
    const setLabel = () => { heroVideoToggle.textContent = heroVideo.paused ? 'Play' : 'Pause'; };
    heroVideo.addEventListener('play', setLabel);
    heroVideo.addEventListener('pause', setLabel);
    heroVideoToggle.addEventListener('click', () => (heroVideo.paused ? heroVideo.play() : heroVideo.pause()));
    heroVideo.play().catch(setLabel);
  }
});
