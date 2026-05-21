/* ===================================================
   ANIMATIONS — Drawer reveal system via Intersection Observer
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --- Drawer reveals ---
  const drawers = document.querySelectorAll('.drawer');

  const drawerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('open');
        drawerObserver.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.08
  });

  drawers.forEach(el => drawerObserver.observe(el));

  // --- Counter animation for stats ---
  const counters = document.querySelectorAll('[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent;
        const target = parseInt(el.dataset.count);
        const suffix = text.replace(/\d+/, '');
        let current = 0;
        const step = Math.max(1, Math.floor(target / 30));
        const interval = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(interval);
          }
          el.textContent = current + suffix;
        }, 40);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));
});
