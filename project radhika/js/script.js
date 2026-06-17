/* ============================================================
   Radhika Events — script.js
   Replaces: React state, Framer Motion, useEffect hooks
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar: scroll effect ──────────────────────────────────
  const navbar = document.getElementById('navbar');

  function onScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });


  // ── Navbar: mobile menu toggle ─────────────────────────────
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  navToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    // swap icon
    navToggle.innerHTML = isOpen
      ? svgX(22)
      : svgMenu(22);
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu when any link inside it is clicked
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      navToggle.innerHTML = svgMenu(22);
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });


  // ── Intersection Observer: scroll animations ───────────────
  const observerConfig = {
    threshold: 0.12,
    rootMargin: '-50px 0px',
  };

  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('anim-visible');
        animObserver.unobserve(entry.target); // once: true
      }
    });
  }, observerConfig);

  // Observe all animatable elements
  document.querySelectorAll(
    '.anim-fade-up, .anim-fade-left, .anim-fade-right, .anim-scale'
  ).forEach(el => animObserver.observe(el));


  // ── Contact form submission ─────────────────────────────────
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const submitText = document.getElementById('submit-text');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = {
        name:    contactForm.elements['name'].value,
        phone:   contactForm.elements['phone'].value,
        email:   contactForm.elements['email'].value,
        event:   contactForm.elements['event'].value,
        message: contactForm.elements['message'].value,
      };

      submitBtn.disabled = true;
      submitText.textContent = 'Sending…';

      try {
        await fetch(
          'https://script.google.com/macros/s/AKfycbyr7cAkZW8jGvn7UqXt8tqv2KuRc2BGRym3AoptaS0rJjq21FCTAHOoz2bgGr_kRhgD/exec',
          {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
          }
        );
      } catch (err) {
        console.log('Form submission error:', err);
      }

      // Show success regardless (no-cors means we can't read response)
      submitText.textContent = "Thank you! We'll be in touch";
      submitBtn.disabled = false;
      contactForm.reset();

      setTimeout(() => {
        submitText.textContent = 'Send Enquiry';
      }, 4000);
    });
  }


  // ── Footer: dynamic year ───────────────────────────────────
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

}); // end DOMContentLoaded



// ── SVG helpers (Lucide icons as inline SVG) ─────────────────
function svgMenu(size = 24) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>
  </svg>`;
}

function svgX(size = 24) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>`;
}
