/* ============================================================
   POWER GYM — Shared JavaScript
   ============================================================ */

(function () {
  'use strict';

  /* ── Mobile menu toggle ── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const bar1 = document.getElementById('bar1');
  const bar2 = document.getElementById('bar2');
  const bar3 = document.getElementById('bar3');

  if (hamburger && mobileMenu) {
    function setMenu(open) {
      mobileMenu.classList.toggle('hidden', !open);
      hamburger.setAttribute('aria-expanded', String(open));
      hamburger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      bar1.style.transform = open ? 'translateY(8px) rotate(45deg)' : '';
      bar2.style.opacity = open ? '0' : '';
      bar3.style.transform = open ? 'translateY(-8px) rotate(-45deg)' : '';
    }

    hamburger.addEventListener('click', () => setMenu(mobileMenu.classList.contains('hidden')));
    mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
        setMenu(false);
        hamburger.focus();
      }
    });
  }

  /* ── Mobile "Sedes" sub-dropdown ── */
  const mobileSedesBtn  = document.getElementById('mobile-sedes-btn');
  const mobileSedesMenu = document.getElementById('mobile-sedes');
  const sedesIcon       = document.getElementById('sedes-icon');

  if (mobileSedesBtn && mobileSedesMenu) {
    mobileSedesBtn.addEventListener('click', () => {
      const isOpen = !mobileSedesMenu.classList.contains('hidden');
      mobileSedesMenu.classList.toggle('hidden');
      if (sedesIcon) sedesIcon.style.transform = isOpen ? '' : 'rotate(180deg)';
      mobileSedesBtn.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  /* ── Contact form → WhatsApp ── */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const { nombre, telefono, sede, plan, interes, mensaje } = contactForm.elements;
    const sedeNumbers = new Map([
      ['central', '595974978876'], ['remansito', '595981921538'], ['artes-marciales', '595974978876'],
    ]);
    const requestedPlan = new URLSearchParams(location.search).get('plan');
    if (Array.from(plan.options).some(option => option.value === requestedPlan)) plan.value = requestedPlan;

    contactForm.addEventListener('submit', event => {
      event.preventDefault();
      nombre.setCustomValidity(nombre.value.trim() ? '' : 'Escribí tu nombre.');
      telefono.setCustomValidity(telefono.value.trim() ? '' : 'Escribí tu teléfono.');
      if (!contactForm.reportValidity()) return;

      const message = [
        '*Power Gym — Consulta*', '',
        `*Sede:* ${sede.selectedOptions[0].textContent}`,
        `*Nombre:* ${nombre.value.trim()}`, `*Teléfono:* ${telefono.value.trim()}`,
      ];
      if (plan.value) message.push(`*Plan:* ${plan.selectedOptions[0].textContent}`);
      if (interes.value) message.push(`*Interés:* ${interes.value}`);
      if (mensaje.value.trim()) message.push(`*Mensaje:* ${mensaje.value.trim()}`);
      const url = `https://wa.me/${sedeNumbers.get(sede.value)}?text=${encodeURIComponent(message.join('\n'))}`;
      document.getElementById('contact-status').textContent = 'Revisá el mensaje en WhatsApp y envialo para terminar la consulta.';
      window.open(url, '_blank', 'noopener,noreferrer');
    });
    for (const field of [nombre, telefono]) {
      field.addEventListener('input', () => field.setCustomValidity(''));
    }
    contactForm.hidden = false;
  }

  /* ── Highlight active nav link by current page ── */
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('header a[href]').forEach(link => {
    const href = link.getAttribute('href').split('#')[0];
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('!text-brand');
    }
  });

  /* ── Intersection Observer: fade-up on scroll ── */
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('anim-fade-up');
        observer.unobserve(entry.target);
      }
    }),
    { threshold: 0.12 }
  );
  document.querySelectorAll('[data-observe]').forEach(el => observer.observe(el));

})();
