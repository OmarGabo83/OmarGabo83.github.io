'use strict';
const $ = (s, c) => (c || document).querySelector(s);
const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;
let lang = 'en';

/* ---------- Intro: Salesforce cloud draw + particles ---------- */
(function intro() {
  const el = document.getElementById('intro');
  if (!el) return;
  // Plays on EVERY load (~2s). Skippable; reduced-motion and ?nointro skip it.
  // The overlay is visible by default in HTML/CSS; JS only animates/removes it,
  // and a CSS auto-hide fallback guarantees it never traps the page.
  if (location.search.includes('nointro')) { el.remove(); return; } // owner wants intro every load; reduced-motion only disables particles
  document.body.style.overflow = 'hidden';
  let raf = null;
  try {
    const canvas = document.getElementById('introParticles');
    const ctx = !reducedMotion && canvas && canvas.getContext('2d');
    if (ctx) {
      const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
      resize();
      addEventListener('resize', resize);
      const parts = Array.from({ length: Math.min(90, Math.max(24, innerWidth / 14)) }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        r: Math.random() * 2 + .6, vx: (Math.random() - .5) * .35, vy: -Math.random() * .7 - .2,
        a: Math.random() * .7 + .2
      }));
      const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const p of parts) {
          p.x += p.vx; p.y += p.vy;
          if (p.y < -6) { p.y = canvas.height + 6; p.x = Math.random() * canvas.width; }
          if (p.x < -6) p.x = canvas.width + 6;
          if (p.x > canvas.width + 6) p.x = -6;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(56,189,248,' + p.a + ')'; ctx.fill();
        }
        raf = requestAnimationFrame(tick);
      };
      tick();
    }
  } catch (e) { /* particles are decorative; intro continues without them */ }
  let done = false;
  const finish = () => {
    if (done) return; done = true;
    el.classList.add('done');
    document.body.style.overflow = '';
    setTimeout(() => { if (raf) cancelAnimationFrame(raf); el.remove(); }, 650);
  };
  const timer = setTimeout(finish, 2600);
  const skip = () => { clearTimeout(timer); finish(); };
  el.addEventListener('click', skip);
  addEventListener('keydown', skip, { once: true });
})();

/* ---------- Language toggle (EN / Arabic RTL) ---------- */
const roleWords = {
  en: ['Salesforce CRM systems', 'Sales Cloud pipelines', 'Service Cloud journeys', 'Flow automations', 'Customer 360 views'],
  ar: ['أنظمة Salesforce CRM', 'مسارات Sales Cloud', 'رحلات Service Cloud', 'أتمتات Flow', 'رؤى Customer 360']
};
function setLang(next) {
  lang = next;
  document.documentElement.lang = next === 'ar' ? 'ar' : 'en';
  document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
  $$('[data-en]').forEach((el) => { el.textContent = el.dataset[next] || el.dataset.en; });
  $('#langToggle').textContent = next === 'ar' ? 'English' : 'عربي';
  try { localStorage.setItem('og-lang', next); } catch (e) { /* storage unavailable */ }
  renderStage(activeStage);
  roleIndex = 0; typeRole(true);
}
$('#langToggle').addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar'));

/* ---------- Rotating role words (typing) ---------- */
let roleIndex = 0, typeTimer = null;
function typeRole(restart) {
  const el = $('#roleWord');
  if (!el) return;
  clearTimeout(typeTimer);
  const word = roleWords[lang][roleIndex % roleWords[lang].length];
  if (reducedMotion) { el.textContent = word; return; }
  let i = restart ? 0 : el.textContent.length;
  const deleting = !restart && i > 0;
  const step = () => {
    if (deleting) {
      i--; el.textContent = word.slice(0, Math.max(i, 0));
      if (i > 0) { typeTimer = setTimeout(step, 26); return; }
      roleIndex++; typeRole(true); return;
    }
    i++; el.textContent = word.slice(0, i);
    if (i < word.length) { typeTimer = setTimeout(step, 58); return; }
    typeTimer = setTimeout(() => typeRole(false), 2100);
  };
  step();
}

/* ---------- Interactive pipeline dashboard ---------- */
const stages = [
  { en: ['Lead', 'Every journey starts as a signal — a form, a referral, an outbound touch captured cleanly in the CRM.', 'Proof: 45 verified Salesforce companies in Egypt, researched and mapped.'],
    ar: ['عميل محتمل', 'كل رحلة تبدأ بإشارة — نموذج أو إحالة أو تواصل خارجي يُسجَّل بنظافة في الـCRM.', 'الإثبات: 45 شركة Salesforce موثقة في مصر، بحثتها ووثّقتها.'] },
  { en: ['Qualified', 'Data enrichment and scoring separate real intent from noise, so sales time goes where it converts.', 'Proof: Trailhead badge — The Salesforce Ecosystem.'],
    ar: ['مؤهل', 'إثراء البيانات والتقييم يفصلان النية الحقيقية عن الضوضاء، فيذهب وقت المبيعات حيث يتحول لنتائج.', 'الإثبات: شارة Trailhead — منظومة Salesforce.'] },
  { en: ['Proposal', 'Sales Cloud keeps every quote, stage, and next step visible — no deal lives in someone\u2019s head.', 'Proof: 45 verified Salesforce companies in Egypt, researched and mapped.'],
    ar: ['عرض', 'Sales Cloud يُبقي كل عرض ومرحلة وخطوة تالية مرئية — لا صفقة تعيش في رأس أحد.', 'الإثبات: 45 شركة Salesforce موثقة في مصر، بحثتها ووثّقتها.'] },
  { en: ['Negotiation', 'Automation removes the busywork: follow-ups, approvals, and handoffs happen on time, every time.', 'Proof: Flow Builder & process automation focus.'],
    ar: ['تفاوض', 'الأتمتة تزيل العمل المتكرر: المتابعات والاعتمادات والتسليمات تحدث في وقتها دائمًا.', 'الإثبات: تركيز على Flow Builder وأتمتة العمليات.'] },
  { en: ['Won — then Service begins', 'Customer 360 means the relationship continues after the signature: service, success, and growth in one view.', 'Proof: Customer 360 — sales and service in one view.'],
    ar: ['تم الفوز — ثم تبدأ الخدمة', 'Customer 360 يعني العلاقة تستمر بعد التوقيع: خدمة ونجاح ونمو في رؤية واحدة.', 'الإثبات: Customer 360 — المبيعات والخدمة في رؤية واحدة.'] }
];
let activeStage = 4, stageTimer = null;
function renderStage(i) {
  activeStage = i;
  $$('.stage').forEach((s, j) => s.setAttribute('aria-selected', j === i ? 'true' : 'false'));
  const [title, body, proof] = stages[i][lang];
  const box = $('#dashDetail');
  box.innerHTML = '';
  const h = document.createElement('h3'); h.textContent = title;
  const p = document.createElement('p'); p.textContent = body;
  const pr = document.createElement('p'); pr.className = 'proof'; pr.textContent = proof;
  box.append(h, p, pr);
}
$$('.stage').forEach((s) => {
  const go = () => { clearInterval(stageTimer); renderStage(Number(s.dataset.stage)); };
  s.addEventListener('click', go);
  s.addEventListener('mouseenter', () => { if (finePointer) go(); });
  s.addEventListener('focus', go);
});
if (!reducedMotion) {
  let auto = 0;
  stageTimer = setInterval(() => { renderStage(auto % 5); auto++; if (auto > 5) clearInterval(stageTimer); }, 1500);
}

/* ---------- Counters ---------- */
function formatCounter(el, value) {
  return el.dataset.format === 'comma' ? value.toLocaleString('en-US') : String(value);
}
function animateCounter(el) {
  const target = Number(el.dataset.count);
  if (reducedMotion) { el.textContent = formatCounter(el, target); return; }
  const t0 = performance.now(), dur = 1300;
  const step = (t) => {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = formatCounter(el, Math.round(target * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- Scroll reveal + counters + pipeline bars ---------- */
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    e.target.classList.add('in');
    $$('.counter', e.target).forEach(animateCounter);
    if (e.target.classList.contains('counter')) animateCounter(e.target);
    io.unobserve(e.target);
  }
}, { threshold: .16 });
$$('.reveal').forEach((el) => io.observe(el));
$$('.counter').forEach((el) => io.observe(el));
const pipeIO = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('animate'); pipeIO.disconnect(); }
}), { threshold: .3 });
const pipe = $('#pipeline'); if (pipe) pipeIO.observe(pipe);

/* ---------- Nav: mobile menu, active link, shadow ---------- */
const menuBtn = $('#menuBtn'), navLinks = $('#navLinks');
menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
$$('#navLinks a').forEach((a) => a.addEventListener('click', () => {
  navLinks.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false');
}));
const sections = ['about', 'skills', 'trailblazer', 'projects', 'certifications', 'journey', 'contact']
  .map((id) => document.getElementById(id)).filter(Boolean);
const navIO = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  $$('#navLinks a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-38% 0px -55% 0px' });
sections.forEach((s) => navIO.observe(s));

/* ---------- Scroll: progress, timeline draw ---------- */
const progressBar = $('#scrollProgressBar'), timeline = $('#timeline'), topNav = $('#topNav');
let scrollRaf = false;
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progressBar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
  topNav.classList.toggle('scrolled', scrollY > 24);
  if (timeline) {
    const r = timeline.getBoundingClientRect();
    const p = Math.min(Math.max((innerHeight * .75 - r.top) / r.height, 0), 1);
    timeline.style.setProperty('--tl-progress', (p * 100) + '%');
  }
  scrollRaf = false;
}
addEventListener('scroll', () => { if (!scrollRaf) { scrollRaf = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* ---------- Hero parallax (desktop, subtle) ---------- */
if (finePointer && !reducedMotion) {
  const layers = $$('[data-parallax]');
  let px = 0, py = 0, pRaf = false;
  $('#hero').addEventListener('mousemove', (e) => {
    px = (e.clientX / innerWidth - .5); py = (e.clientY / innerHeight - .5);
    if (pRaf) return; pRaf = true;
    requestAnimationFrame(() => {
      for (const el of layers) {
        const d = Number(el.dataset.parallax);
        el.style.transform = 'translate3d(' + (px * d) + 'px,' + (py * d) + 'px,0)';
      }
      pRaf = false;
    });
  });
}

/* ---------- Magnetic buttons + cursor glow + card tilt ---------- */
if (finePointer && !reducedMotion) {
  $$('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .16) + 'px,' +
        ((e.clientY - r.top - r.height / 2) * .28) + 'px)';
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
  const glow = $('.cursor-glow');
  document.body.classList.add('has-cursor');
  let gx = -600, gy = -600, gRaf = false;
  addEventListener('mousemove', (e) => {
    gx = e.clientX; gy = e.clientY;
    if (gRaf) return; gRaf = true;
    requestAnimationFrame(() => { glow.style.left = gx + 'px'; glow.style.top = gy + 'px'; gRaf = false; });
  }, { passive: true });
  $$('[data-tilt]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - .5) * -6;
      const ry = ((e.clientX - r.left) / r.width - .5) * 6;
      card.style.transform = 'perspective(900px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateY(-4px)';
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ---------- Marquee: duplicate for seamless loop ---------- */
const track = $('#marqueeTrack');
if (track && !reducedMotion) track.innerHTML += track.innerHTML;

/* ---------- Init ---------- */
$('#year').textContent = new Date().getFullYear();
renderStage(4);
typeRole(true);
let saved = location.search.includes('lang=ar') ? 'ar' : null;
try { if (!saved) saved = localStorage.getItem('og-lang'); } catch (e) { /* storage unavailable */ }
if (saved === 'ar') setLang('ar');
