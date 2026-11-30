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
      if (active) active.style.color = 'var(--accent)';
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
    "nav.edu": "Formación",
    "nav.contact": "Contacto",

    "hero.tag": "Abierto a nuevas oportunidades",
    "hero.role": "Desarrollador Full Stack",
    "hero.bio": "Desarrollo aplicaciones web de extremo a extremo con <strong>C#/.NET, React, Node.js y SQL</strong>, y automatizo procesos de negocio con CRM, chatbots e IA. Diplomado en Inteligencia Artificial y certificado por Odoo S.A. en Odoo funcional. Vengo de la logística y el servicio al cliente, así que entiendo los procesos que el software tiene que resolver.",
    "hero.cta.contact": "Contactar",
    "hero.cta.cv": "Descargar CV",
    "hero.stats.projects": "Proyectos",
    "hero.stats.tech": "Tecnologías",
    "hero.stats.certs": "Certificaciones",

    "about.label": "Sobre mí",
    "about.title": "Quién soy",
    "about.location": "Medellín, Colombia",
    "about.p1": "Soy desarrollador full stack y tecnólogo en Desarrollo de Software del ITM. Construyo APIs REST con .NET 8 y Node.js, interfaces con React y JavaScript, y bases de datos en SQL Server y PostgreSQL.",
    "about.p2": "Hoy trabajo en Voluntad Abogados automatizando procesos: adapté un CRM de WhatsApp que agenda citas sin intervención del equipo, diseño la clasificación automática de correos y desarrollé el sitio web de la firma. Complemento mi perfil con un Diplomado en Inteligencia Artificial, donde entreno y uso modelos actuales, y el Curso Funcional de Odoo certificado por Odoo S.A.",
    "about.p3": "Antes trabajé en logística y servicio al cliente. Esa experiencia me sirve en cualquier equipo de desarrollo: entiendo cómo opera el negocio y sé comunicarme con usuarios no técnicos.",

    "tech.label": "Tech Stack",
    "tech.title": "Tecnologías",
    "tech.sub": "Las herramientas con las que construyo soluciones completas, del backend a la interfaz.",

    "exp.label": "Experiencia",
    "exp.title": "Experiencia",
    "exp.sub": "Desarrollo de software aplicado a un negocio real, con una base sólida en atención al cliente y procesos.",
    "exp.voluntad.date": "2026 — Actualidad",
    "exp.voluntad.role": "Desarrollador de Software · Automatización de procesos",
    "exp.voluntad.li1": "Implementé y adapté un CRM de WhatsApp (Next.js, TypeScript, Supabase) con un asistente que registra la autorización de datos (Ley 1581), clasifica el caso por área de derecho y agenda la cita sin cruces de horario.",
    "exp.voluntad.li2": "Automaticé los avisos de cada cita: correo al abogado del área con invitación de calendario y recordatorio por WhatsApp al cliente el día anterior.",
    "exp.voluntad.li3": "Diseño la clasificación automática de correos (identifica el expediente, archiva en OneDrive con OCR e IA y deja los casos dudosos en revisión) y la automatización de marketing.",
    "exp.voluntad.li4": "Desarrollé el sitio web corporativo (HTML, SCSS, JavaScript, Node.js + Nodemailer) desplegado en Vercel y automaticé procesos internos en Excel.",
    "exp.ups.date": "Mar 2024 — Feb 2026",
    "exp.ups.role": "Agente de Servicio al Cliente",
    "exp.ups.li1": "Atención y soporte a clientes en la gestión de envíos, brindando soluciones efectivas ante retrasos, pérdidas y procesos aduaneros.",
    "exp.ups.li2": "Análisis y seguimiento de casos para identificar causas de incidencias y garantizar una resolución oportuna.",
    "exp.ups.li3": "Comunicación constante con clientes y equipos internos para asegurar claridad en la información y satisfacción del usuario.",
    "exp.ups.li4": "Gestión de incidencias relacionadas con logística, optimizando tiempos de respuesta y mejorando la experiencia del cliente.",

    "proj.label": "Proyectos",
    "proj.title": "Proyectos",
    "proj.sub": "Código abierto en GitHub. CastroStore y Voluntad Abogados están desplegados en producción.",
    "proj.castrostore.desc": "Plataforma de e-commerce completa con frontend en React y backend en Node.js/Express. Incluye catálogo de productos, carrito de compras, autenticación con JWT y persistencia en PostgreSQL bajo arquitectura limpia.",
    "proj.voluntad.desc": "Sitio web corporativo para un bufete de abogados en Itagüí. Presenta áreas de práctica, servicios legales y un formulario de contacto con envío de correo automatizado vía Nodemailer para agendar consultas.",
    "proj.apimovies.desc": "Plataforma full stack para catálogo de películas. Backend en .NET 8 con Entity Framework Core, autenticación JWT y BCrypt; expone endpoints para películas, categorías, ratings, comentarios y favoritos. Cliente público y panel administrativo construidos con HTML, CSS y JavaScript vanilla, con CRUD y moderación protegidos por roles.",
    "proj.apimovies.public": "Frontend público",
    "proj.link.demo": "Ver demo",
    "proj.link.code": "Ver código",

    "edu.label": "Formación",
    "edu.title": "Formación",
    "edu.sub": "Formación académica y certificaciones que respaldan mi perfil técnico.",
    "edu.itm.school": "ITM — Instituto Tecnológico Metropolitano",
    "edu.itm.degree": "Tecnólogo en Desarrollo de Software",
    "edu.itm.badge": "Graduado 2027",
    "edu.sena.degree": "Tecnólogo en Gestión Logística",
    "edu.sena.badge": "Graduado 2019",
    "edu.ai.school": "Diplomado en Inteligencia Artificial",
    "edu.ai.degree": "Entrenamiento y uso de modelos de IA actuales. Proyecto final: TravellIA, asistente de voz con Whisper, Qwen2.5 y Gradio.",
    "edu.ai.badge": "Certificado 2026",
    "edu.odoo.school": "Curso Funcional de Odoo",
    "edu.odoo.degree": "Certificado por Odoo S.A. · N.º 0001131402. Módulos funcionales del ERP para procesos empresariales.",
    "edu.odoo.badge": "Mayo 2026",
    "edu.skills.title": "Skills destacados",
    "edu.skills.rest": "APIs REST",
    "edu.skills.llm": "Modelos LLM y de voz",
    "edu.skills.excel": "Excel avanzado",

    "contact.label": "Contacto",
    "contact.title": "¿Hablamos?",
    "contact.sub": "Busco oportunidades como desarrollador full stack o backend .NET, en empresa o como freelance. Si tienes una vacante o un proyecto, escríbeme.",
    "contact.send": "Enviar email",
    "contact.cv": "Descargar CV",
    "mail.title": "Escríbeme",
    "mail.sub": "Elige cómo quieres enviarme el correo:",
    "mail.gmail": "Abrir en Gmail",
    "mail.outlook": "Abrir en Outlook",
    "mail.app": "Usar mi app de correo",
    "mail.copy": "Copiar correo",
    "mail.copied": "¡Correo copiado!",

    "footer.text": "© 2026 <span>Alejandro Castro</span> — Diseñado y construido desde Medellín"
  },
  en: {
    "nav.about": "About",
    "nav.stack": "Stack",
    "nav.exp": "Exp.",
    "nav.work": "Work",
    "nav.edu": "Edu.",
    "nav.contact": "Contact",

    "hero.tag": "Open to new opportunities",
    "hero.role": "Full Stack Developer",
    "hero.bio": "I build end-to-end web applications with <strong>C#/.NET, React, Node.js and SQL</strong>, and automate business processes with CRMs, chatbots and AI. AI diploma and Odoo Functional course certified by Odoo S.A. My background in logistics and customer service means I understand the processes software has to solve.",
    "hero.cta.contact": "Contact",
    "hero.cta.cv": "Download CV",
    "hero.stats.projects": "Projects",
    "hero.stats.tech": "Technologies",
    "hero.stats.certs": "Certifications",

    "about.label": "About me",
    "about.title": "Who I am",
    "about.location": "Medellín, Colombia",
    "about.p1": "I'm a full stack developer with a Software Development technology degree from ITM. I build REST APIs with .NET 8 and Node.js, interfaces with React and JavaScript, and databases on SQL Server and PostgreSQL.",
    "about.p2": "I currently work at Voluntad Abogados automating processes: I adapted a WhatsApp CRM that books appointments with no staff involvement, I'm designing automatic email classification, and I built the firm's website. I also hold a Diploma in Artificial Intelligence, where I train and use current models, and the Odoo Functional Course certified by Odoo S.A.",
    "about.p3": "Before that I worked in logistics and customer service. That experience helps on any development team: I understand how the business runs and I communicate well with non-technical users.",

    "tech.label": "Tech Stack",
    "tech.title": "Technologies",
    "tech.sub": "The tools I use to build complete solutions, from the backend to the interface.",

    "exp.label": "Experience",
    "exp.title": "Experience",
    "exp.sub": "Software development applied to a real business, backed by a strong customer-service and process background.",
    "exp.voluntad.date": "2026 — Present",
    "exp.voluntad.role": "Software Developer · Process Automation",
    "exp.voluntad.li1": "Implemented and customized a WhatsApp CRM (Next.js, TypeScript, Supabase) with an assistant that records data-processing consent (Colombian Law 1581), classifies each case by legal area and books appointments with no schedule conflicts.",
    "exp.voluntad.li2": "Automated appointment notifications: an email with a calendar invite to the lawyer in charge and a WhatsApp reminder to the client the day before.",
    "exp.voluntad.li3": "Designing automatic email classification (identifies the case file, archives to OneDrive using OCR and AI, sends uncertain cases to a review queue) and marketing automation.",
    "exp.voluntad.li4": "Built the corporate website (HTML, SCSS, JavaScript, Node.js + Nodemailer) deployed on Vercel and automated internal processes in Excel.",
    "exp.ups.date": "Mar 2024 — Feb 2026",
    "exp.ups.role": "Customer Service Agent",
    "exp.ups.li1": "Customer support for shipment management, providing effective solutions for delays, lost packages and customs processes.",
    "exp.ups.li2": "Case analysis and follow-up to identify root causes of incidents and ensure timely resolution.",
    "exp.ups.li3": "Constant communication with customers and internal teams to ensure clarity of information and user satisfaction.",
    "exp.ups.li4": "Logistics incident management, optimizing response times and improving customer experience.",

    "proj.label": "Projects",
    "proj.title": "Projects",
    "proj.sub": "Open source on GitHub. CastroStore and Voluntad Abogados are live in production.",
    "proj.castrostore.desc": "Full e-commerce platform with a React frontend and a Node.js/Express backend. Includes product catalog, shopping cart, JWT authentication and PostgreSQL persistence under clean architecture.",
    "proj.voluntad.desc": "Corporate website for a law firm in Itagüí. Features practice areas, legal services and a contact form with automated email delivery via Nodemailer for scheduling consultations.",
    "proj.apimovies.desc": "Full stack movie catalog platform. .NET 8 backend with Entity Framework Core, JWT authentication and BCrypt; exposes endpoints for movies, categories, ratings, comments and favorites. Public client and admin panel built with vanilla HTML, CSS and JavaScript, featuring CRUD and content moderation gated by roles.",
    "proj.apimovies.public": "Public frontend",
    "proj.link.demo": "Live demo",
    "proj.link.code": "View code",

    "edu.label": "Education",
    "edu.title": "Education",
    "edu.sub": "Academic background and certifications that back my technical profile.",
    "edu.itm.school": "ITM — Metropolitan Institute of Technology",
    "edu.itm.degree": "Software Development Technologist",
    "edu.itm.badge": "Graduated 2027",
    "edu.sena.degree": "Logistics Management Technologist",
    "edu.sena.badge": "Graduated 2019",
    "edu.ai.school": "Diploma in Artificial Intelligence",
    "edu.ai.degree": "Training and using current AI models. Final project: TravellIA, a voice assistant built with Whisper, Qwen2.5 and Gradio.",
    "edu.ai.badge": "Certified 2026",
    "edu.odoo.school": "Odoo Functional Course",
    "edu.odoo.degree": "Certified by Odoo S.A. · No. 0001131402. Functional ERP modules for business processes.",
    "edu.odoo.badge": "May 2026",
    "edu.skills.title": "Key skills",
    "edu.skills.rest": "REST APIs",
    "edu.skills.llm": "LLM and speech models",
    "edu.skills.excel": "Advanced Excel",

    "contact.label": "Contact",
    "contact.title": "Let's talk",
    "contact.sub": "I'm looking for full stack or .NET backend developer roles, in-house or freelance. If you have an opening or a project, get in touch.",
    "contact.send": "Send email",
    "contact.cv": "Download CV",
    "mail.title": "Get in touch",
    "mail.sub": "Choose how you want to send me an email:",
    "mail.gmail": "Open in Gmail",
    "mail.outlook": "Open in Outlook",
    "mail.app": "Use my email app",
    "mail.copy": "Copy email",
    "mail.copied": "Email copied!",

    "footer.text": "© 2026 <span>Alejandro Castro</span> — Designed and built in Medellín"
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

/* ============================
   CONTACT DIALOG
   A bare mailto: link does nothing when the visitor has no mail app
   configured (common with webmail users), so the contact buttons open
   a dialog with webmail, app and copy options. Without JS (or without
   <dialog> support) the buttons fall back to their plain mailto: href.
============================ */
const CONTACT_EMAIL = 'alejandrocastrovelasquez.dev@outlook.com';
const mailDialog = document.getElementById('mail-dialog');
const mailCopyBtn = document.getElementById('mail-copy');

if (mailDialog && typeof mailDialog.showModal === 'function') {
  document.querySelectorAll('[data-mail]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      mailDialog.showModal();
    });
  });

  // Close when clicking the backdrop (the dialog itself has no padding,
  // so a click whose target is the dialog element is outside the content).
  mailDialog.addEventListener('click', e => {
    if (e.target === mailDialog) mailDialog.close();
  });
}

function legacyCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  (mailDialog || document.body).appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
  ta.remove();
  if (!ok) throw new Error('copy failed');
}

// The async Clipboard API can reject or stay pending (no permission, no
// focus), so it gets one second before falling back to execCommand.
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await Promise.race([
        navigator.clipboard.writeText(text),
        new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 1000)),
      ]);
      return;
    } catch (_) { /* fall through to the legacy method */ }
  }
  legacyCopy(text);
}

if (mailCopyBtn) {
  const label = mailCopyBtn.querySelector('span');
  const icon = mailCopyBtn.querySelector('i');
  let resetTimer;

  mailCopyBtn.addEventListener('click', () => {
    const dict = translations[document.documentElement.lang] || translations.es;
    copyText(CONTACT_EMAIL)
      .then(() => {
        mailCopyBtn.classList.add('copied');
        icon.className = 'fa-solid fa-check';
        label.textContent = dict['mail.copied'];
      })
      .catch(() => {
        label.textContent = CONTACT_EMAIL;
      })
      .finally(() => {
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          const d = translations[document.documentElement.lang] || translations.es;
          mailCopyBtn.classList.remove('copied');
          icon.className = 'fa-regular fa-copy';
          label.textContent = d['mail.copy'];
        }, 2200);
      });
  });
}
