'use strict';
const $ = (s, c) => (c || document).querySelector(s);
const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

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

/* ---------- Rotating role words (typing) ---------- */
const roleWords = ['Salesforce CRM systems', 'Sales Cloud pipelines', 'Service Cloud journeys', 'Flow automations', 'Customer 360 views'];
let roleIndex = 0, typeTimer = null;
function typeRole(restart) {
  const el = $('#roleWord');
  if (!el) return;
  clearTimeout(typeTimer);
  const word = roleWords[roleIndex % roleWords.length];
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
  ['Lead', 'Every journey starts as a signal — a form, a referral, an outbound touch captured cleanly in the CRM.', 'Proof: 45 verified Salesforce companies in Egypt, researched and mapped.'],
  ['Qualified', 'Data enrichment and scoring separate real intent from noise, so sales time goes where it converts.', 'Proof: Trailhead badge — The Salesforce Ecosystem.'],
  ['Proposal', 'Sales Cloud keeps every quote, stage, and next step visible — no deal lives in someone\u2019s head.', 'Proof: 45 verified Salesforce companies in Egypt, researched and mapped.'],
  ['Negotiation', 'Automation removes the busywork: follow-ups, approvals, and handoffs happen on time, every time.', 'Proof: Flow Builder & process automation focus.'],
  ['Won — then Service begins', 'Customer 360 means the relationship continues after the signature: service, success, and growth in one view.', 'Proof: Customer 360 — sales and service in one view.']
];
let activeStage = 4, stageTimer = null;
function renderStage(i) {
  activeStage = i;
  $$('.stage').forEach((s, j) => s.setAttribute('aria-selected', j === i ? 'true' : 'false'));
  const [title, body, proof] = stages[i];
  const box = $('#dashDetail');
  if (!box || !stages[i]) return;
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
}, { threshold: .05, rootMargin: '0px 0px -4% 0px' });
$$('.reveal').forEach((el) => io.observe(el));
/* Safety: reveal in-viewport content on scroll too, never leave it invisible */
let revealRaf = false;
function revealCheck() {
  revealRaf = false;
  $$('.reveal:not(.in)').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * 0.96 && r.bottom > 0) {
      el.classList.add('in'); $$('.counter', el).forEach(animateCounter); io.unobserve(el);
    }
  });
}
addEventListener('scroll', () => {
  if (!revealRaf) { revealRaf = true; requestAnimationFrame(revealCheck); }
}, { passive: true });
setTimeout(revealCheck, 400);
const revealPoll = setInterval(() => {
  revealCheck();
  if (!$$('.reveal:not(.in)').length) clearInterval(revealPoll);
}, 700);
setTimeout(() => clearInterval(revealPoll), 60000);
$$('.counter').forEach((el) => io.observe(el));
const pipeIO = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('animate'); pipeIO.disconnect(); }
}), { threshold: .3 });
const pipe = $('#pipeline'); if (pipe) pipeIO.observe(pipe);

/* ---------- Nav: mobile menu, active link, shadow ---------- */
const menuBtn = $('#menuBtn'), navLinks = $('#navLinks');
if (menuBtn && navLinks) menuBtn.addEventListener('click', () => {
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
  if (progressBar) progressBar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
  if (topNav) topNav.classList.toggle('scrolled', scrollY > 24);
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
  const heroSection = $('#hero'); if (heroSection) heroSection.addEventListener('mousemove', (e) => {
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
const yearEl = $('#year'); if (yearEl) yearEl.textContent = new Date().getFullYear();
renderStage(4);
typeRole(true);

/* ---------- Cloud companion mascot (original character) ---------- */
(function mascot() {
  const dock = $('#mascotDock'), bubble = $('#mascotBubble');
  const mascots = $$('.mascot');
  if (!dock || !bubble || !mascots.length) return;
  const sectionLines = {
    hero: "Hi, I'm Omar's cloud companion ☁",
    about: 'One focus: Salesforce CRM.',
    skills: 'Sales Cloud, Service Cloud, Customer 360.',
    trailblazer: 'Trailhead Explorer — 14 badges, 3,050 points.',
    projects: '45 Salesforce companies verified in Egypt.',
    certifications: 'Clay Certified in Outbound Automation.',
    journey: 'From media buying to Salesforce CRM.',
    contact: "Let's build customer relationships that convert."
  };
  const facts = [
    '45 Salesforce companies verified in Egypt.',
    'Trailhead Explorer — 14 badges, 3,050 points.',
    'Clay Certified in Outbound Automation.',
    '4 live products, built and launched.',
    'New article: Who Uses Salesforce in Egypt?',
    'Sales Cloud + Service Cloud = Customer 360.'
  ];
  let bubbleTimer = null, factIndex = 0, currentSection = 'hero';
  function say(text, holdMs) {
    bubble.textContent = text;
    bubble.classList.add('show');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove('show'), holdMs || 4600);
  }
  const heroEl = $('#hero');
  let dockRaf = false;
  function updateDock() {
    const past = heroEl ? scrollY > heroEl.offsetHeight * 0.72 : scrollY > 600;
    dock.classList.toggle('show', past);
    dockRaf = false;
  }
  addEventListener('scroll', () => {
    if (!dockRaf) { dockRaf = true; requestAnimationFrame(updateDock); }
  }, { passive: true });
  updateDock();

  const mascotIO = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting || e.target.id === currentSection) continue;
      currentSection = e.target.id;
      if (sectionLines[currentSection] && dock.classList.contains('show')) say(sectionLines[currentSection]);
    }
  }, { rootMargin: '-38% 0px -52% 0px' });
  Object.keys(sectionLines).forEach((id) => {
    const el = document.getElementById(id);
    if (el) mascotIO.observe(el);
  });

  mascots.forEach((m) => m.addEventListener('click', () => {
    if (!reducedMotion) {
      m.classList.remove('happy'); void m.offsetWidth; m.classList.add('happy');
      setTimeout(() => m.classList.remove('happy'), 720);
    }
    if (!dock.classList.contains('show')) dock.classList.add('show');
    say(facts[factIndex % facts.length], 5200);
    factIndex++;
  }));

  if (finePointer && !reducedMotion) {
    const pupils = $$('.mascot-pupil');
    let mx = innerWidth / 2, my = innerHeight / 3, eyeRaf = false;
    addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      if (eyeRaf) return; eyeRaf = true;
      requestAnimationFrame(() => {
        for (const m of mascots) {
          const r = m.getBoundingClientRect();
          if (!r.width) continue;
          const dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2);
          const d = Math.hypot(dx, dy) || 1, move = Math.min(d / 90, 1) * 3.2;
          const tx = (dx / d) * move, ty = (dy / d) * move;
          $$('.mascot-pupil', m).forEach((pupil) => {
            pupil.style.transform = 'translate(' + tx + 'px,' + ty + 'px)';
          });
        }
        eyeRaf = false;
      });
    }, { passive: true });
  }
})();
