const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const nav = document.querySelector(".nav");
const toggle = document.querySelector(".menu-toggle");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "✕" : "☰";
  });
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    });
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const toast = document.getElementById("toast");
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3600);
}

document.getElementById("privacyLink")?.addEventListener("click", (e) => {
  e.preventDefault();
  showToast("Añade aquí tu Aviso de Privacidad definitivo antes del lanzamiento.");
});

document.getElementById("termsLink")?.addEventListener("click", (e) => {
  e.preventDefault();
  showToast("Añade aquí tus Términos de Servicio definitivos antes del lanzamiento.");
});

const form = document.getElementById("leadForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = ['Hola The Dev Logos, quiero conversar sobre mi proyecto.', `Nombre: ${data.get('name')}`, `Empresa: ${data.get('company') || 'Por definir'}`, `Correo: ${data.get('email')}`, `Servicio: ${data.get('service')}`, `Necesidades: ${data.get('message')}`].join('\n');
    window.open('https://wa.me/526391773234?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  });
}
// Keyboard navigation and clear menu state on mobile.
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav?.classList.contains('open')) {
    nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false');
    toggle.textContent = '☰'; toggle.focus();
  }
});

// Lightweight pointer accent; touch and reduced-motion users keep a static page.
(() => {
  const enabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let halo, ring, frame = 0, visible = false;
  let x = 0, y = 0, targetX = 0, targetY = 0;
  function hide() {
    visible = false;
    cancelAnimationFrame(frame); frame = 0;
    halo?.classList.remove('is-visible');
    ring?.classList.remove('is-visible', 'is-interactive');
  }
  function draw() {
    if (!visible || !enabled.matches) {hide();return;}
    x += (targetX - x) * .22;
    y += (targetY - y) * .22;
    halo.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
    ring.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
    frame = Math.abs(targetX-x) + Math.abs(targetY-y) > .3 ? requestAnimationFrame(draw) : 0;
  }
  document.addEventListener('pointermove', e => {
    if (!enabled.matches || e.pointerType === 'touch') return;
    if (!halo) {
      halo = document.createElement('div');ring = document.createElement('div');
      halo.className = 'pointer-halo';ring.className = 'pointer-ring';
      halo.setAttribute('aria-hidden','true');ring.setAttribute('aria-hidden','true');
      document.body.append(halo,ring);
    }
    targetX = e.clientX;targetY = e.clientY;
    if (!visible) {x = targetX;y = targetY;visible = true;}
    halo.classList.add('is-visible');ring.classList.add('is-visible');
    ring.classList.toggle('is-interactive', Boolean(e.target.closest('a,button,input,select,textarea,summary')));
    if (!frame) frame = requestAnimationFrame(draw);
  }, {passive:true});
  document.documentElement.addEventListener('pointerleave',hide);
  document.addEventListener('pointerdown', e => {if(e.pointerType === 'touch')hide();}, {passive:true});
  document.addEventListener('visibilitychange', () => {if(document.hidden)hide();});
  window.addEventListener('blur',hide);
  enabled.addEventListener('change',hide);
})();
