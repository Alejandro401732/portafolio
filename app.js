/* ============================
   CURSOR PERSONALIZADO
============================ */
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  dot.style.left = mx + 'px';
  dot.style.top = my + 'px';
});

(function lerp() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(lerp);
})();

/* ============================
   PROGRESS BAR
============================ */
const bar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  bar.style.width = pct + '%';
});

/* ============================
   NAV SCROLL
============================ */
const nav = document.getElementById('navbar');
const backTop = document.getElementById('back-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
    backTop.classList.add('show');
  } else {
    nav.classList.remove('scrolled');
    backTop.classList.remove('show');
  }
});

/* ============================
   SCROLL REVEAL (con carga progresiva)
============================ */
const reveals = document.querySelectorAll('.reveal, .stagger-children');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 50);
      revealObserver.unobserve(entry.target);
    }
  });
}, { 
  threshold: 0.12, 
  rootMargin: '0px 0px -60px 0px' 
});

reveals.forEach(el => revealObserver.observe(el));

/* ============================
   SMOOTH ANCHOR SCROLL
============================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ============================
   TECH CARDS — TILT EFFECT
============================ */
document.querySelectorAll('.tech-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-4px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ============================
   NAV ACTIVE LINK (highlight)
============================ */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.style.color = 'var(--sky)';
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => activeObserver.observe(s));

/* ============================
   IMAGE LOAD ERROR HANDLER
============================ */
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', function() {
    this.style.display = 'none';
    const placeholder = this.nextElementSibling;
    if (placeholder && placeholder.classList.contains('photo-placeholder')) {
      placeholder.style.display = 'flex';
    }
  });
});

/* ============================
   I18N — ES / EN
============================ */
const translations = {
  es: {
    "nav.about": "Sobre mí",
    "nav.stack": "Tecnologías",
    "nav.exp": "Experiencia",
    "nav.work": "Proyectos",
    "nav.edu": "Educación",
    "nav.contact": "Contacto",

    "hero.tag": "Disponible para proyectos",
    "hero.role": "Desarrollador Full Stack",
    "hero.bio": "Desarrollador de software en formación, enfocado en crear soluciones tecnológicas que <strong>resuelvan problemas reales</strong>. Comprometido con el desarrollo de aplicaciones eficientes, escalables y basadas en buenas prácticas.",
    "hero.cta.contact": "Contactar",
    "hero.cta.cv": "Descargar CV",
    "hero.stats.projects": "Proyectos",
    "hero.stats.tech": "Tecnologías",
    "hero.stats.location": "Colombia",

    "about.label": "Sobre mí",
    "about.title": "Quién soy",
    "about.location": "Medellín, Colombia",
    "about.p1": "Soy desarrollador de software en formación, enfocado en crear soluciones tecnológicas para problemas reales, con bases sólidas en lógica y programación orientada a objetos.",
    "about.p2": "Tengo experiencia en desarrollo de aplicaciones web y consumo de APIs, trabajando con tecnologías como C#, JavaScript, SQL, HTML y CSS.",
    "about.p3": "Me encuentro en constante aprendizaje, enfocado en construir aplicaciones eficientes, escalables y alineadas con buenas prácticas.",

    "tech.label": "Tech Stack",
    "tech.title": "Tecnologías",
    "tech.sub": "Las herramientas que uso para construir soluciones robustas de extremo a extremo.",

    "exp.label": "Experiencia",
    "exp.title": "Experiencia",
    "exp.sub": "Mi trayectoria profesional construyendo habilidades técnicas y blandas.",
    "exp.ups.date": "Servicio al Cliente",
    "exp.ups.role": "Agente de Servicio al Cliente",
    "exp.ups.li1": "Atención y soporte a clientes en la gestión de envíos, brindando soluciones efectivas ante retrasos, pérdidas y procesos aduaneros.",
    "exp.ups.li2": "Análisis y seguimiento de casos para identificar causas de incidencias y garantizar una resolución oportuna.",
    "exp.ups.li3": "Comunicación constante con clientes y equipos internos para asegurar claridad en la información y satisfacción del usuario.",
    "exp.ups.li4": "Gestión de incidencias relacionadas con logística, optimizando tiempos de respuesta y mejorando la experiencia del cliente.",
    "exp.voluntad.date": "Desarrollo web",
    "exp.voluntad.role": "Automatización de procesos y desarrollo web",
    "exp.voluntad.li1": "Automatización de procesos en Excel según las necesidades del cliente, optimizando tiempos y reduciendo tareas manuales.",
    "exp.voluntad.li2": "Diseño y desarrollo de una página web funcional, orientada a la experiencia del usuario y presentación profesional de servicios legales.",
    "exp.voluntad.li3": "Análisis de requerimientos para proponer soluciones tecnológicas alineadas con los procesos del negocio.",
    "exp.voluntad.li4": "Mejora continua de procesos mediante herramientas digitales, incrementando la eficiencia operativa.",

    "proj.label": "Proyectos",
    "proj.title": "Proyectos",
    "proj.sub": "Proyectos reales en producción — desplegados y disponibles para explorar.",
    "proj.castrostore.desc": "Plataforma de e-commerce completa con frontend en React y backend en Node.js/Express. Incluye catálogo de productos, carrito de compras, autenticación con JWT y persistencia en PostgreSQL bajo arquitectura limpia.",
    "proj.voluntad.desc": "Sitio web corporativo para un bufete de abogados en Itagüí. Presenta áreas de práctica, servicios legales y un formulario de contacto con envío de correo automatizado vía Nodemailer para agendar consultas.",
    "proj.apimovies.desc": "Plataforma full stack para catálogo de películas. Backend en .NET 8 con Entity Framework Core, autenticación JWT y BCrypt; expone endpoints para películas, categorías, ratings, comentarios y favoritos. Cliente público y panel administrativo construidos con HTML, CSS y JavaScript vanilla, con CRUD y moderación protegidos por roles.",
    "proj.apimovies.public": "Frontend público",
    "proj.link.demo": "Ver demo",
    "proj.link.code": "Ver código",

    "edu.label": "Formación",
    "edu.title": "Formación",
    "edu.sub": "Base académica que respalda mi crecimiento técnico y profesional.",
    "edu.sena.degree": "Tecnólogo en Gestión Logística",
    "edu.sena.badge": "Graduado 2019",
    "edu.itm.school": "ITM — Instituto Tecnológico Metropolitano",
    "edu.itm.degree": "Tecnología en Desarrollo de Software",
    "edu.itm.badge": "En curso",
    "edu.skills.title": "Skills destacados",
    "edu.skills.excel": "Excel Avanzado",
    "edu.skills.service": "Servicio al Cliente",
    "edu.skills.logistics": "Gestión Logística",

    "contact.label": "Contacto",
    "contact.title": "¿Hablamos?",
    "contact.sub": "Estoy abierto a oportunidades en desarrollo full stack, proyectos freelance, trabajar en empresas y contrato de prácticas con la universidad.",
    "contact.send": "Enviar email",
    "contact.cv": "Descargar CV",

    "footer.text": "© 2026 <span>Alejandro Castro</span> — Diseñado y construido desde Medellín"
  },
  en: {
    "nav.about": "About",
    "nav.stack": "Stack",
    "nav.exp": "Exp.",
    "nav.work": "Work",
    "nav.edu": "Edu.",
    "nav.contact": "Contact",

    "hero.tag": "Open to opportunities",
    "hero.role": "Full Stack Developer",
    "hero.bio": "Software developer in training, focused on building tech solutions that <strong>solve real problems</strong>. Committed to efficient, scalable applications built on solid best practices.",
    "hero.cta.contact": "Contact",
    "hero.cta.cv": "Download CV",
    "hero.stats.projects": "Projects",
    "hero.stats.tech": "Technologies",
    "hero.stats.location": "Colombia",

    "about.label": "About me",
    "about.title": "Who I am",
    "about.location": "Medellín, Colombia",
    "about.p1": "I'm a software developer in training, focused on building tech solutions for real problems, with a strong foundation in logic and object-oriented programming.",
    "about.p2": "I have experience in web development and API integration, working with technologies like C#, JavaScript, SQL, HTML and CSS.",
    "about.p3": "I'm in constant learning mode, focused on building efficient, scalable applications aligned with best practices.",

    "tech.label": "Tech Stack",
    "tech.title": "Technologies",
    "tech.sub": "Tools I use to build robust end-to-end solutions.",

    "exp.label": "Experience",
    "exp.title": "Experience",
    "exp.sub": "My professional journey building technical and soft skills.",
    "exp.ups.date": "Customer Service",
    "exp.ups.role": "Customer Service Agent",
    "exp.ups.li1": "Customer support for shipment management, providing effective solutions for delays, lost packages and customs processes.",
    "exp.ups.li2": "Case analysis and follow-up to identify root causes of incidents and ensure timely resolution.",
    "exp.ups.li3": "Constant communication with customers and internal teams to ensure clarity of information and user satisfaction.",
    "exp.ups.li4": "Logistics incident management, optimizing response times and improving customer experience.",
    "exp.voluntad.date": "Web development",
    "exp.voluntad.role": "Process automation and web development",
    "exp.voluntad.li1": "Excel process automation tailored to client needs, optimizing time and reducing manual tasks.",
    "exp.voluntad.li2": "Design and development of a functional website focused on user experience and professional presentation of legal services.",
    "exp.voluntad.li3": "Requirement analysis to propose tech solutions aligned with business processes.",
    "exp.voluntad.li4": "Continuous process improvement through digital tools, increasing operational efficiency.",

    "proj.label": "Projects",
    "proj.title": "Projects",
    "proj.sub": "Real projects in production — deployed and ready to explore.",
    "proj.castrostore.desc": "Full e-commerce platform with a React frontend and a Node.js/Express backend. Includes product catalog, shopping cart, JWT authentication and PostgreSQL persistence under clean architecture.",
    "proj.voluntad.desc": "Corporate website for a law firm in Itagüí. Features practice areas, legal services and a contact form with automated email delivery via Nodemailer for scheduling consultations.",
    "proj.apimovies.desc": "Full stack movie catalog platform. .NET 8 backend with Entity Framework Core, JWT authentication and BCrypt; exposes endpoints for movies, categories, ratings, comments and favorites. Public client and admin panel built with vanilla HTML, CSS and JavaScript, featuring CRUD and content moderation gated by roles.",
    "proj.apimovies.public": "Public frontend",
    "proj.link.demo": "Live demo",
    "proj.link.code": "View code",

    "edu.label": "Education",
    "edu.title": "Education",
    "edu.sub": "Academic foundation supporting my technical and professional growth.",
    "edu.sena.degree": "Technologist in Logistics Management",
    "edu.sena.badge": "Graduated 2019",
    "edu.itm.school": "ITM — Metropolitan Institute of Technology",
    "edu.itm.degree": "Software Development Technology",
    "edu.itm.badge": "In progress",
    "edu.skills.title": "Key skills",
    "edu.skills.excel": "Advanced Excel",
    "edu.skills.service": "Customer Service",
    "edu.skills.logistics": "Logistics Management",

    "contact.label": "Contact",
    "contact.title": "Let's talk?",
    "contact.sub": "I'm open to full stack opportunities, freelance projects, company roles and university internship contracts.",
    "contact.send": "Send email",
    "contact.cv": "Download CV",

    "footer.text": "© 2026 <span>Alejandro Castro</span> — Designed and built from Medellín"
  }
};

function applyLang(lang) {
  const dict = translations[lang];
  if (!dict) return;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
    btn.setAttribute('aria-pressed', btn.dataset.lang === lang);
  });

  try { localStorage.setItem('lang', lang); } catch (_) {}
}

document.querySelectorAll('.lang-switch button').forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

const savedLang = (() => {
  try { return localStorage.getItem('lang'); } catch (_) { return null; }
})();
const browserLang = (navigator.language || 'es').slice(0, 2);
const initialLang = savedLang || (browserLang === 'en' ? 'en' : 'es');
applyLang(initialLang);