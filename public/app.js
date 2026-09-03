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
    if (form.action.includes("TU_FORM_ID")) {
      e.preventDefault();
      showToast("Configura el ID de Formspree en index.html para activar el formulario.");
    }
  });
}
