// Script commun aux deux pages (index.html et accidents.html).
// Chaque bloc vérifie que ses éléments existent avant d'agir.

// Active les animations seulement si JavaScript fonctionne
document.documentElement.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const formatNumber = (n) => n.toLocaleString('fr-FR');

// ---------- Année du footer ----------
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// ---------- Header : fond au scroll ----------
const header = document.querySelector('.site-header');
if (header) {
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ---------- Menu mobile ----------
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('#nav-menu');

if (toggle && menu) {
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.visually-hidden').textContent = open ? 'Fermer le menu' : 'Ouvrir le menu';
    menu.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  // ---------- Lien actif dans le menu (ancres de la page uniquement) ----------
  const navLinks = [...menu.querySelectorAll('a[href^="#"]')];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach((section) => sectionObserver.observe(section));
}

// ---------- Compteurs animés ----------
const animateCount = (el) => {
  const target = Number(el.dataset.count);
  if (reduceMotion) {
    el.textContent = formatNumber(target);
    return;
  }
  const duration = 1600;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = formatNumber(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

// ---------- Graphiques : barres horizontales et verticales ----------
const fillCharts = (container) => {
  container.querySelectorAll('.bar-fill').forEach((bar) => {
    const ratio = Number(bar.dataset.value) / Number(bar.dataset.max);
    bar.style.width = `${(ratio * 100).toFixed(1)}%`;
  });
  container.querySelectorAll('.col-bar').forEach((bar) => {
    const ratio = Number(bar.dataset.value) / Number(bar.dataset.max);
    bar.style.height = `${(ratio * 100).toFixed(1)}%`;
  });
};

// ---------- Apparition au scroll ----------
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add('is-visible');
    el.querySelectorAll('[data-count]').forEach(animateCount);
    fillCharts(el);
    observer.unobserve(el);
    // On retire le décalage une fois apparu, pour garder des survols réactifs
    setTimeout(() => { el.style.transitionDelay = ''; }, 1200);
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  revealObserver.observe(el);
});

// ---------- Frise chronologique ----------
// La couleur monte de 2016 (en bas) jusqu'à aujourd'hui (en haut),
// allume chaque période au passage, puis s'arrête en brillant sur le Bachelor.
const timeline = document.querySelector('.tl');

if (timeline) {
  const items = [...timeline.querySelectorAll('.tl-item')];
  const line = timeline.querySelector('.tl-line');
  const DURATION = reduceMotion ? 0 : 3200;

  // Hauteur des périodes : un peu plus haute quand la période est longue
  const toMonths = (value) => {
    const date = value === 'now' ? new Date() : new Date(`${value.length === 4 ? `${value}-01` : value}-01`);
    return date.getFullYear() * 12 + date.getMonth();
  };
  items.forEach((item) => {
    const months = Math.max(0, toMonths(item.dataset.end) - toMonths(item.dataset.start));
    item.style.minHeight = `${Math.round(64 + months * 1.2)}px`;
  });

  timeline.style.setProperty('--tl-duration', `${DURATION}ms`);

  // Courbe identique à la transition CSS (ease-in-out), pour synchroniser l'allumage
  const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const timeToReach = (fraction) => {
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 20; i += 1) {
      const mid = (lo + hi) / 2;
      if (easeInOut(mid) < fraction) lo = mid; else hi = mid;
    }
    return hi * DURATION;
  };

  const start = () => {
    const lineBox = line.getBoundingClientRect();
    timeline.classList.add('is-running');

    items.forEach((item) => {
      const box = item.getBoundingClientRect();
      // Moment où le remplissage atteint le bas de la période (son début)
      const fraction = Math.min(Math.max((lineBox.bottom - box.bottom + 6) / lineBox.height, 0), 1);
      setTimeout(() => item.classList.add('is-lit'), timeToReach(fraction));
    });

    setTimeout(() => timeline.classList.add('is-complete'), DURATION);
  };

  const tlObserver = new IntersectionObserver((entries, observer) => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    start();
  }, { threshold: 0.25 });

  tlObserver.observe(timeline);
}

// ---------- Infobulles des graphiques ----------
const tipTargets = document.querySelectorAll('[data-tip]');

if (tipTargets.length) {
  const tip = document.createElement('div');
  tip.className = 'chart-tip';
  tip.setAttribute('role', 'tooltip');
  document.body.append(tip);

  const show = (target) => {
    tip.innerHTML = target.dataset.tip;
    const box = target.getBoundingClientRect();
    tip.style.left = `${box.left + box.width / 2}px`;
    tip.style.top = `${box.top}px`;
    tip.classList.add('is-visible');
  };
  const hide = () => tip.classList.remove('is-visible');

  tipTargets.forEach((target) => {
    target.addEventListener('mouseenter', () => show(target));
    target.addEventListener('mouseleave', hide);
    target.addEventListener('focus', () => show(target));
    target.addEventListener('blur', hide);
  });
  window.addEventListener('scroll', hide, { passive: true });
}

// ---------- Copier l'adresse e-mail ----------
const copyBtn = document.querySelector('.copy-btn');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const label = copyBtn.textContent;
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.copy);
      copyBtn.textContent = 'Adresse copiée ✓';
    } catch {
      copyBtn.textContent = copyBtn.dataset.copy;
    }
    copyBtn.classList.add('is-copied');
    setTimeout(() => {
      copyBtn.textContent = label;
      copyBtn.classList.remove('is-copied');
    }, 2000);
  });
}
