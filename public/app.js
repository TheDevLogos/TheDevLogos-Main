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
  let halo, ring, frame = 0, visible = false, activeCard = null, cardRect = null;
  let x = 0, y = 0, targetX = 0, targetY = 0;
  document.querySelectorAll('.service-card,.catalog-card,.project-card,.stage-card,.quote-option,.module-card').forEach(card => card.classList.add('motion-card'));
  function resetCard() {
    if (activeCard) {
      ['--tilt-x','--tilt-y','--spot-x','--spot-y'].forEach(key => activeCard.style.removeProperty(key));
    }
    activeCard = null; cardRect = null;
  }
  function hide() {
    visible = false;
    cancelAnimationFrame(frame); frame = 0;
    halo?.classList.remove('is-visible');
    ring?.classList.remove('is-visible', 'is-interactive');
    resetCard();
  }
  function draw() {
    if (!visible || !enabled.matches) {hide();return;}
    x += (targetX - x) * .22;
    y += (targetY - y) * .22;
    halo.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
    ring.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
    if (activeCard && cardRect) {
      const px = Math.max(0,Math.min(1,(targetX-cardRect.left)/cardRect.width));
      const py = Math.max(0,Math.min(1,(targetY-cardRect.top)/cardRect.height));
      activeCard.style.setProperty('--spot-x', `${px*100}%`);
      activeCard.style.setProperty('--spot-y', `${py*100}%`);
      activeCard.style.setProperty('--tilt-x', `${(0.5-py)*4}deg`);
      activeCard.style.setProperty('--tilt-y', `${(px-0.5)*4}deg`);
    }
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
    const card = e.target.closest('.motion-card');
    if (card !== activeCard) {
      resetCard(); activeCard = card;
      if (card) cardRect = card.getBoundingClientRect();
    }
    if (!visible) {x = targetX;y = targetY;visible = true;}
    halo.classList.add('is-visible');ring.classList.add('is-visible');
    ring.classList.toggle('is-interactive', Boolean(e.target.closest('a,button,input,select,textarea,summary')));
    if (!frame) frame = requestAnimationFrame(draw);
  }, {passive:true});
  document.documentElement.addEventListener('pointerleave',hide);
  document.addEventListener('pointerdown', e => {if(e.pointerType === 'touch')hide();}, {passive:true});
  document.addEventListener('visibilitychange', () => {if(document.hidden)hide();});
  window.addEventListener('blur',hide);
  window.addEventListener('scroll',resetCard,{passive:true});
  enabled.addEventListener('change',hide);
})();

// Section navigation, reading progress, and animation only while the hero is visible.
(() => {
  const header = document.querySelector('.site-header');
  let progressFrame = 0;
  function updateProgress() {
    const available = document.documentElement.scrollHeight - window.innerHeight;
    header?.style.setProperty('--reading-progress', available > 0 ? String(Math.min(1,Math.max(0,window.scrollY/available))) : '0');
    progressFrame = 0;
  }
  window.addEventListener('scroll', () => {
    if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress);
  }, {passive:true});
  window.addEventListener('resize',updateProgress);
  updateProgress();
  const sections = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll('.nav-links a').forEach(link => {
        if(link.hash === `#${entry.target.id}`) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    });
  }, {rootMargin:'-15% 0px -65% 0px',threshold:0});
  document.querySelectorAll('main section[id]').forEach(section=>sections.observe(section));
  const hero = document.querySelector('.hero-panel');
  if(hero) new IntersectionObserver(entries=>entries.forEach(entry=>hero.classList.toggle('motion-ready',entry.isIntersecting)),{threshold:0.1}).observe(hero);
})();

// Mobile rails preserve the full desktop layout and support touch and keyboard.
(() => {
  const mobile = matchMedia('(max-width: 680px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const rails = [
    ['.services-grid','Capacidades'],
    ['.product-catalog','Servicios y costos'],
    ['.price-list','Servicios digitales y creativos'],
    ['.process','Método']
  ];
  rails.forEach(([selector,label]) => {
    const rail = document.querySelector(selector);
    if (!rail) return;
    rail.classList.add('mobile-rail');
    rail.setAttribute('role','region');rail.setAttribute('aria-label',`${label}: tarjetas deslizables`);
    const controls = document.createElement('div');controls.className = 'rail-controls';
    const hint = document.createElement('span');hint.className='rail-hint';hint.textContent='Desliza para explorar';
    const previous = document.createElement('button');previous.type='button';previous.textContent='Anterior';previous.setAttribute('aria-label',`Tarjeta anterior de ${label}`);
    const count = document.createElement('span');count.className='rail-count';count.setAttribute('aria-live','polite');count.setAttribute('aria-atomic','true');
    const next = document.createElement('button');next.type='button';next.textContent='Siguiente';next.setAttribute('aria-label',`Tarjeta siguiente de ${label}`);
    controls.append(hint,previous,count,next);rail.before(controls);
    function current() {
      const left = rail.getBoundingClientRect().left;
      let closest=0, distance=Infinity;
      [...rail.children].forEach((card,index)=>{const delta=Math.abs(card.getBoundingClientRect().left-left);if(delta<distance){closest=index;distance=delta;}});
      return closest;
    }
    function update() {
      if (mobile.matches) rail.tabIndex=0;else rail.removeAttribute('tabindex');
      if (!rail.clientWidth) return;
      const index=current();count.textContent=`${index+1} / ${rail.children.length}`;
      previous.disabled=rail.scrollLeft<=2;
      next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;
    }
    function move(direction) {
      const first=rail.firstElementChild;
      const gap=parseFloat(getComputedStyle(rail).gap)||14;
      rail.scrollBy({left:direction*((first?.getBoundingClientRect().width||rail.clientWidth)+gap),behavior:reduced.matches?'instant':'smooth'});
    }
    previous.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
    rail.addEventListener('keydown',event=>{
      if(event.target!==rail || !mobile.matches) return;
      if(['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();move(event.key==='ArrowLeft'?-1:1);}
    });
    let frame=0;
    rail.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;update();});},{passive:true});
    new ResizeObserver(update).observe(rail);
    mobile.addEventListener('change',()=>{rail.scrollLeft=0;update();});
    update();
  });
})();
