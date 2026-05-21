/**
 * OncoInfo — Main JavaScript
 * Handles: navigation, scroll effects, animations, dark mode,
 *          accordions, search, interactive elements
 */

// ── DOM Ready ─────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initDarkMode();
  initScrollAnimations();
  initAccordions();
  initSearch();
  initCounters();
  markActiveNav();
});

// ── Navigation ─────────────────────────────────────────────────────────────
function initNav() {
  const nav = document.querySelector('.nav');
  const burger = document.querySelector('.nav-burger');
  const links = document.querySelector('.nav-links');

  // Sticky shadow
  const onScroll = () => {
    if (window.scrollY > 20) {
      nav?.classList.add('scrolled');
    } else {
      nav?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  burger?.addEventListener('click', () => {
    links?.classList.toggle('mobile-open');
    burger.textContent = links?.classList.contains('mobile-open') ? '✕' : '☰';
  });

  // Close on link click
  links?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('mobile-open');
      burger && (burger.textContent = '☰');
    });
  });
}

function markActiveNav() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === current || (current === 'index.html' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// ── Dark Mode ──────────────────────────────────────────────────────────────
function initDarkMode() {
  const btn = document.querySelector('.btn-dark-toggle');
  const stored = localStorage.getItem('theme');

  if (stored === 'dark') {
    document.body.classList.add('dark');
    btn && (btn.textContent = '☀️');
  }

  btn?.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    btn.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

// ── Scroll Reveal ──────────────────────────────────────────────────────────
function initScrollAnimations() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children within a group
        const el = entry.target;
        const delay = el.dataset.delay ? parseFloat(el.dataset.delay) : 0;
        setTimeout(() => el.classList.add('visible'), delay * 1000);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));

  // Stagger siblings
  document.querySelectorAll('.grid-3, .grid-4, .grid-2').forEach(grid => {
    grid.querySelectorAll('.reveal').forEach((el, i) => {
      el.dataset.delay = (i * 0.1).toFixed(1);
    });
  });
}

// ── Accordions ─────────────────────────────────────────────────────────────
function initAccordions() {
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const isOpen = item.classList.contains('open');

      // Close siblings in same group
      const parent = item.closest('.accordion-group');
      if (parent) {
        parent.querySelectorAll('.accordion-item.open').forEach(i => {
          if (i !== item) i.classList.remove('open');
        });
      }

      item.classList.toggle('open', !isOpen);
    });
  });
}

// ── Animated Counters ──────────────────────────────────────────────────────
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const duration = 1500;
        const start = performance.now();

        const update = (now) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = eased * target;
          el.textContent = (Number.isInteger(target) ? Math.round(current) : current.toFixed(1)) + suffix;
          if (progress < 1) requestAnimationFrame(update);
        };

        requestAnimationFrame(update);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

// ── Search ─────────────────────────────────────────────────────────────────
const searchIndex = [
  { title: "Cancer du sein", url: "pages/cancer-sein.html", tags: "mammographie biopsie HER2 hormonothérapie chimiothérapie mastectomie" },
  { title: "Cancer de la prostate", url: "pages/cancer-prostate.html", tags: "PSA IRM biopsie Gleason prostatectomie radiothérapie hormonothérapie" },
  { title: "Cancer colorectal", url: "pages/cancer-colorectal.html", tags: "colon rectum coloscopie chirurgie chimiothérapie stomie Lynch" },
  { title: "Cancer du poumon", url: "pages/cancer-poumon.html", tags: "tabac EGFR ALK immunothérapie thérapies ciblées radiothérapie" },
  { title: "Radiothérapie", url: "pages/radiotherapie.html", tags: "rayons accélérateur linéaire dosimétrie contention stéréotaxique" },
  { title: "Chimiothérapie", url: "pages/traitements.html", tags: "perfusion cycles globules blancs alopécie nausées" },
  { title: "Immunothérapie", url: "pages/traitements.html", tags: "checkpoint anti-PD1 immunité thyroïdite colite" },
  { title: "Thérapies ciblées", url: "pages/traitements.html", tags: "biomarqueur mutation moléculaire EGFR BRAF" },
  { title: "Effets secondaires — Fatigue", url: "pages/effets-secondaires.html", tags: "épuisement asthénie repos activité physique" },
  { title: "Effets secondaires — Nausées", url: "pages/effets-secondaires.html", tags: "vomissements antiémétique alimentation" },
  { title: "Effets secondaires — Mucite", url: "pages/effets-secondaires.html", tags: "bouche ulcères bain de bouche" },
  { title: "Qu'est-ce qu'un cancer ?", url: "pages/comprendre-cancer.html", tags: "cellule ADN mutation division tumorale mécanisme" },
  { title: "Facteurs de risque", url: "pages/comprendre-cancer.html", tags: "tabac alcool obésité UV génétique prédisposition" },
  { title: "FAQ — questions fréquentes", url: "pages/faq.html", tags: "héréditaire radioactif travail cheveux dépistage" },
  { title: "À propos", url: "pages/a-propos.html", tags: "oncologue radiothérapeute médecin équipe" },
];

function initSearch() {
  const inputs = document.querySelectorAll('.search-input');
  const resultsBoxes = document.querySelectorAll('.search-results');

  inputs.forEach((input, idx) => {
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      const box = resultsBoxes[idx];
      if (!box) return;

      if (!q || q.length < 2) {
        box.style.display = 'none';
        box.innerHTML = '';
        return;
      }

      const matches = searchIndex.filter(item =>
        item.title.toLowerCase().includes(q) || item.tags.toLowerCase().includes(q)
      );

      if (matches.length) {
        box.innerHTML = matches.slice(0, 6).map(m => `
          <a href="${m.url}" class="search-result-item">
            <span class="search-result-icon">🔍</span>
            <span>${m.title}</span>
          </a>
        `).join('');
        box.style.display = 'block';
      } else {
        box.innerHTML = '<p class="search-no-result">Aucun résultat trouvé</p>';
        box.style.display = 'block';
      }
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!input.closest('.search-wrapper')?.contains(e.target)) {
        const box = resultsBoxes[idx];
        if (box) { box.style.display = 'none'; box.innerHTML = ''; }
        input.value = '';
      }
    });
  });
}

// ── Progress bar animation ─────────────────────────────────────────────────
function animateProgressBars() {
  document.querySelectorAll('.progress-fill[data-width]').forEach(bar => {
    bar.style.width = '0%';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        setTimeout(() => {
          bar.style.width = bar.dataset.width;
        }, 200);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.progress-fill[data-width]').forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', animateProgressBars);

// ── SVG DNA Helix animation ────────────────────────────────────────────────
function drawDNAHelix() {
  const canvas = document.getElementById('dna-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const W = canvas.width = canvas.offsetWidth;
  const H = canvas.height = canvas.offsetHeight;
  let frame = 0;

  const colors = {
    strand1: '#2D7DD2',
    strand2: '#0E9E8B',
    base: 'rgba(200,220,240,0.6)',
    glow: 'rgba(45,125,210,0.15)',
  };

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2;
    const amplitude = W * 0.28;
    const freq = 0.018;
    const speed = 0.02;
    const steps = 120;

    // Glow background
    const grad = ctx.createRadialGradient(cx, H/2, 0, cx, H/2, W*0.5);
    grad.addColorStop(0, 'rgba(45,125,210,0.06)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Draw base pairs
    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      const y = t * H;
      const angle = t * Math.PI * 6 + frame * speed;
      const x1 = cx + Math.cos(angle) * amplitude;
      const x2 = cx + Math.cos(angle + Math.PI) * amplitude;
      const depth = (Math.cos(angle) + 1) / 2;

      if (Math.abs(Math.cos(angle)) < 0.3) {
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.strokeStyle = `rgba(${depth > 0.5 ? '45,125,210' : '14,158,139'}, ${0.15 + depth * 0.25})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Nucleotide dots
        ctx.beginPath();
        ctx.arc(x1, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = depth > 0.5 ? colors.strand1 : colors.strand2;
        ctx.globalAlpha = 0.4 + depth * 0.4;
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.beginPath();
        ctx.arc(x2, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = depth > 0.5 ? colors.strand2 : colors.strand1;
        ctx.globalAlpha = 0.4 + depth * 0.4;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    // Strand 1
    ctx.beginPath();
    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      const y = t * H;
      const angle = t * Math.PI * 6 + frame * speed;
      const x = cx + Math.cos(angle) * amplitude;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = colors.strand1;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Strand 2
    ctx.beginPath();
    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      const y = t * H;
      const angle = t * Math.PI * 6 + frame * speed + Math.PI;
      const x = cx + Math.cos(angle) * amplitude;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = colors.strand2;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    frame++;
    requestAnimationFrame(draw);
  }

  draw();
}

document.addEventListener('DOMContentLoaded', () => {
  drawDNAHelix();

  // Resize canvas on window resize
  window.addEventListener('resize', () => {
    const canvas = document.getElementById('dna-canvas');
    if (canvas) {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
  });
});
