// ===== AK JEWELLERS NIRMAL — script.js =====

// ===== PRELOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('done');
  }, 1600);
});

// ===== HEADER SCROLL =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ===== MOBILE NAV =====
function toggleNav() {
  const nav = document.getElementById('mainNav');
  const hbg = document.getElementById('hamburger');
  nav.classList.toggle('open');
  hbg.classList.toggle('open');
}
function closeNav() {
  document.getElementById('mainNav').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

// ===== SEARCH BAR =====
function toggleSearch() {
  const sb = document.getElementById('searchBar');
  sb.classList.toggle('open');
  if (sb.classList.contains('open')) sb.querySelector('input').focus();
}

// ===== PRODUCT FILTER =====
function filterProducts(cat, el) {
  // Update active tab
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');

  const cards = document.querySelectorAll('.product-card');
  cards.forEach((card, i) => {
    const match = cat === 'all' || card.dataset.cat === cat;
    card.classList.toggle('hidden', !match);
    if (match) {
      card.style.animationDelay = `${i * 0.06}s`;
      card.classList.remove('fade-in');
      void card.offsetWidth;
      card.classList.add('fade-in', 'visible');
    }
  });
}

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.section-header, .cat-card, .feat-card, .product-card, .bs-card, .why-card, .review-card').forEach(el => {
  el.classList.add('fade-in');
  revealObserver.observe(el);
});

// ===== COUNTDOWN TIMER =====
function updateCountdown() {
  const target = new Date();
  target.setDate(target.getDate() + 5);
  target.setHours(23, 59, 59, 0);

  function tick() {
    const now = new Date();
    const diff = target - now;
    if (diff <= 0) return;

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    const fmt = n => String(n).padStart(2, '0');
    document.getElementById('cdDays').textContent = fmt(days);
    document.getElementById('cdHours').textContent = fmt(hours);
    document.getElementById('cdMins').textContent = fmt(mins);
    document.getElementById('cdSecs').textContent = fmt(secs);
  }

  tick();
  setInterval(tick, 1000);
}
updateCountdown();

// ===== LIVE RATES SIMULATION =====
const baseRates = {
  gold22: 6580,
  gold24: 7185,
  silver: 86,
  platinum: 2950
};

function formatINR(n) {
  return '₹' + n.toLocaleString('en-IN');
}

function simulateRates() {
  const fluctuate = (base, range = 0.008) => {
    const change = (Math.random() - 0.5) * 2 * range;
    return Math.round(base * (1 + change));
  };

  const g22 = fluctuate(baseRates.gold22);
  const g24 = fluctuate(baseRates.gold24);
  const ag = fluctuate(baseRates.silver);
  const pt = fluctuate(baseRates.platinum);

  const updateRate = (id, val, baseVal, changeId) => {
    const el = document.getElementById(id);
    const chEl = document.getElementById(changeId);
    if (!el || !chEl) return;

    const pct = (((val - baseVal) / baseVal) * 100).toFixed(2);
    const up = val >= baseVal;

    el.innerHTML = formatINR(val) + '<small>/g</small>';
    el.classList.add('rate-flip');
    setTimeout(() => el.classList.remove('rate-flip'), 400);

    chEl.textContent = `${up ? '▲' : '▼'} ${Math.abs(pct)}%`;
    chEl.className = `rate-change ${up ? 'up' : 'down'}`;
  };

  updateRate('gold22Rate', g22, baseRates.gold22, 'gold22Change');
  updateRate('gold24Rate', g24, baseRates.gold24, 'gold24Change');
  updateRate('silverRate', ag, baseRates.silver, 'silverChange');
  updateRate('platRate', pt, baseRates.platinum, 'platChange');
}

setInterval(simulateRates, 6000);

// ===== WISHLIST HEARTS =====
document.querySelectorAll('.pact-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    const active = this.textContent.includes('♥');
    this.textContent = active ? '♡' : '♥';
    this.style.color = active ? '' : '#e53e3e';

    // Badge update
    const badge = document.querySelector('.badge');
    if (badge) {
      const count = parseInt(badge.textContent) || 0;
      badge.textContent = active ? Math.max(0, count - 1) : count + 1;
    }
  });
});

// ===== SMOOTH ACTIVE NAV =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.header-nav a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.id;
    }
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--gold)' : '';
  });
}, { passive: true });

// ===== CLOSE NAV ON OUTSIDE CLICK =====
document.addEventListener('click', (e) => {
  const nav = document.getElementById('mainNav');
  const hbg = document.getElementById('hamburger');
  if (nav.classList.contains('open') && !nav.contains(e.target) && !hbg.contains(e.target)) {
    closeNav();
  }
});

// ===== CATEGORY SCROLL DRAG =====
const catScroll = document.querySelector('.categories-scroll');
if (catScroll) {
  let isDown = false, startX, scrollLeft;
  catScroll.addEventListener('mousedown', e => {
    isDown = true; catScroll.classList.add('dragging');
    startX = e.pageX - catScroll.offsetLeft;
    scrollLeft = catScroll.scrollLeft;
  });
  catScroll.addEventListener('mouseleave', () => { isDown = false; });
  catScroll.addEventListener('mouseup', () => { isDown = false; catScroll.classList.remove('dragging'); });
  catScroll.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - catScroll.offsetLeft;
    const walk = (x - startX) * 1.5;
    catScroll.scrollLeft = scrollLeft - walk;
  });
}

// ===== PARTICLE SPARKLE ON HERO =====
(function createSparkles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  for (let i = 0; i < 12; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position:absolute;
      width:${Math.random()*3+1}px;
      height:${Math.random()*3+1}px;
      border-radius:50%;
      background:rgba(201,161,74,${Math.random()*0.6+0.2});
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      animation: sparkle ${Math.random()*4+3}s ${Math.random()*3}s infinite ease-in-out;
      pointer-events:none;
      z-index:1;
    `;
    hero.appendChild(dot);
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes sparkle {
      0%,100% { opacity:0.2; transform:scale(1) translateY(0); }
      50% { opacity:1; transform:scale(1.5) translateY(-15px); }
    }
  `;
  document.head.appendChild(style);
})();

console.log('%c✦ AK Jewellers Nirmal ✦', 'color:#C9A14A;font-size:16px;font-weight:bold;');
console.log('%cWebsite by iDesign4U • idesign4u.in', 'color:#2E1A47;font-size:12px;');
