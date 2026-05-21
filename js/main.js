/* ===================================================
   MAIN — Interactions, drawers, parallax
   =================================================== */

// --- Case Study toggle ---
function toggleCase(id) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('expanded');
}

// --- Framework Phase toggle ---
function togglePhase(id) {
  const el = document.getElementById(id);
  if (el) {
    document.querySelectorAll('.phase.open').forEach(p => {
      if (p.id !== id) p.classList.remove('open');
    });
    el.classList.toggle('open');
  }
}

// --- Contact form ---
function handleContactSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.querySelector('#name').value;
  const email = form.querySelector('#email').value;
  const message = form.querySelector('#message').value;

  const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  window.location.href = `mailto:Akinwoleolaopeyemi@gmail.com?subject=${subject}&body=${body}`;

  const btn = form.querySelector('.btn');
  const orig = btn.textContent;
  btn.textContent = 'Opening email client...';
  btn.style.opacity = '0.7';
  setTimeout(() => { btn.textContent = orig; btn.style.opacity = '1'; }, 3000);
}

// --- Hero parallax ---
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero__text');
  const portrait = document.querySelector('.hero__portrait');
  if (hero) {
    const y = window.scrollY;
    const h = document.querySelector('.hero').offsetHeight;
    if (y < h) {
      hero.style.opacity = 1 - (y / h) * 0.8;
      hero.style.transform = `translateY(${y * 0.25}px)`;
      if (portrait) portrait.style.transform = `translateY(${y * 0.15}px)`;
    }
  }
}, { passive: true });

// --- Escape for mobile menu ---
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const h = document.getElementById('hamburger');
    const m = document.getElementById('mobile-nav');
    if (h && m && m.classList.contains('open')) {
      h.classList.remove('open');
      m.classList.remove('open');
      document.body.style.overflow = '';
    }
  }
});

// --- Console easter egg ---
console.log('%c🤖 Opeyemi Akinwoleola', 'font-size:16px;font-weight:bold;color:#3b82f6;');
console.log('%cAkinwoleolaopeyemi@gmail.com', 'font-size:12px;color:#64748b;');
