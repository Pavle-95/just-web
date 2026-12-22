// ── GSAP SETUP ──────────────────────────────
gsap.registerPlugin(ScrollTrigger);

// Check if device is mobile
let isMobile = window.innerWidth <= 768;
window.addEventListener('resize', () => {
  isMobile = window.innerWidth <= 768;
  // You might want to reload or reinitialize animations on resize
  // but for simplicity, we'll just update the flag
});

// ── CURSOR ──────────────────────────────────
const dot = document.getElementById('cursorDot');
const circle = document.getElementById('cursorCircle');
let mouseX = 0, mouseY = 0, circleX = 0, circleY = 0;

if (!isMobile) {
  document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
  function animCursor() {
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
    circleX += (mouseX - circleX) * 0.12;
    circleY += (mouseY - circleY) * 0.12;
    circle.style.left = circleX + 'px';
    circle.style.top  = circleY + 'px';
    requestAnimationFrame(animCursor);
  }
  animCursor();
} else {
  // Hide cursor on mobile
  dot.style.display = 'none';
  circle.style.display = 'none';
  document.body.style.cursor = 'auto';
}

// ── PROGRESS BAR ────────────────────────────
const bar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const p = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
  bar.style.width = (p * 100) + '%';
});

// ── NAVBAR ──────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 80);
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
}

// ── HERO ANIMATION ──────────────────────────
const heroTL = gsap.timeline({ defaults: { ease: 'power3.out' } });
heroTL
  .to('.hero-tag', { opacity: 1, y: 0, duration: 1 }, 0.3)
  .to('.hero-title .line-inner', {
    y: '0%', duration: 1.2, stagger: 0.15,
  }, 0.5)
  .to('.hero-desc', { opacity: 1, y: 0, duration: 1 }, 1.0)
  .to('.hero-btns', { opacity: 1, duration: .8 }, 1.2)
  .to('.hero-scroll', { opacity: 1, duration: .8 }, 1.5);

// ── STATS COUNTERS ──────────────────────────
gsap.utils.toArray('.stat-item').forEach((el, i) => {
  gsap.to(el, {
    opacity: 1, y: 0, duration: .8, delay: i * .15,
    scrollTrigger: { trigger: '#stats', start: 'top 80%', once: true,
      onEnter: () => {
        const num = el.querySelector('.count');
        const target = +num.dataset.target;
        let current = 0;
        const step = target / 60;
        const interval = setInterval(() => {
          current = Math.min(current + step, target);
          num.textContent = Math.round(current);
          if (current >= target) clearInterval(interval);
        }, 25);
      }
    }
  });
});

// ── SECTION HEADERS ─────────────────────────
gsap.utils.toArray('.section-tag').forEach(el => {
  gsap.to(el, { opacity: 1, duration: .8,
    scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
});
gsap.utils.toArray('.s-inner').forEach(el => {
  gsap.to(el, { y: '0%', duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
});
gsap.utils.toArray('.section-line').forEach(el => {
  gsap.to(el, { scaleX: 1, duration: .8, ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
});

// ── SERVICES CARDS ──────────────────────────
gsap.utils.toArray('.service-card').forEach((card, i) => {
  gsap.to(card, {
    opacity: 1, y: 0, duration: .8, ease: 'power3.out',
    scrollTrigger: {
      trigger: '#services', start: 'top 70%', once: true,
    },
    delay: i * 0.1
  });
});

// ── LAW PAGES (PINNED SCROLL) ────────────────
const pages = [
  document.getElementById('pg1'),
  document.getElementById('pg2'),
  document.getElementById('pg3'),
  document.getElementById('pg4'),
];
const dots = [
  document.getElementById('dot1'),
  document.getElementById('dot2'),
  document.getElementById('dot3'),
  document.getElementById('dot4'),
];

function setActiveDot(idx) {
  dots.forEach((d, i) => d.classList.toggle('active', i === idx));
}

if (!isMobile) {
  // Build pinned timeline only on desktop
  const pagesTL = gsap.timeline({
    scrollTrigger: {
      trigger: '#law-pages-wrapper',
      start: 'top top',
      end: '+=300%',
      pin: '#law-pages-pin',
      scrub: 1,
      anticipatePin: 1,
      snap: { snapTo: 1 / 3, duration: { min: .2, max: .8 }, delay: .1 }
    }
  });

  // Page 1 → 2
  pagesTL
    .addLabel('page1')
    .to(pages[0], { opacity: 0, x: '-100%', rotateY: 20, duration: 1, ease: 'power2.inOut',
      onUpdate: function() {
        if (this.progress() > .5) setActiveDot(1);
        else setActiveDot(0);
      }
    })
    .fromTo(pages[1],
      { opacity: 0, x: '100%', rotateY: -20 },
      { opacity: 1, x: '0%', rotateY: 0, duration: 1, ease: 'power2.inOut' }, '<')
    .addLabel('page2')

  // Page 2 → 3
  pagesTL
    .to(pages[1], { opacity: 0, x: '-100%', rotateY: 20, duration: 1, ease: 'power2.inOut',
      onUpdate: function() {
        if (this.progress() > .5) setActiveDot(2);
        else setActiveDot(1);
      }
    })
    .fromTo(pages[2],
      { opacity: 0, x: '100%', rotateY: -20 },
      { opacity: 1, x: '0%', rotateY: 0, duration: 1, ease: 'power2.inOut' }, '<')
    .addLabel('page3')

  // Page 3 → 4
  pagesTL
    .to(pages[2], { opacity: 0, x: '-100%', rotateY: 20, duration: 1, ease: 'power2.inOut',
      onUpdate: function() {
        if (this.progress() > .5) setActiveDot(3);
        else setActiveDot(2);
      }
    })
    .fromTo(pages[3],
      { opacity: 0, x: '100%', rotateY: -20 },
      { opacity: 1, x: '0%', rotateY: 0, duration: 1, ease: 'power2.inOut' }, '<')
    .addLabel('page4');
} else {
  // On mobile, just show all pages statically
  pages.forEach((page, i) => {
    gsap.set(page, { opacity: 1, x: 0, rotateY: 0 });
  });
  setActiveDot(0); // Keep first dot active
}

// ── TESTIMONIALS HORIZONTAL SCROLL ──────────
if (!isMobile) {
  const track = document.getElementById('testiTrack');
  const cards = track.querySelectorAll('.testi-card');
  const totalCards = cards.length;
  const cardWidth = 460 + 30; // width + gap

  // Start track off-screen right
  gsap.set(track, { x: window.innerWidth });

  gsap.to(track, {
    x: -((totalCards - 1) * cardWidth - window.innerWidth / 2 + cardWidth / 2),
    ease: 'none',
    scrollTrigger: {
      trigger: '#testimonials-wrapper',
      start: 'top top',
      end: '+=250%',
      pin: '#testimonials-pin',
      scrub: 1,
      anticipatePin: 1,
    }
  });
} else {
  // On mobile, just show cards in vertical stack
  gsap.set('#testiTrack', { x: 0 });
}

// Testi header reveal
gsap.to('#testi-tag', { opacity: 1, duration: .8,
  scrollTrigger: { trigger: '#testimonials-wrapper', start: 'top 80%', once: true } });

// ── PROCESS STEPS ───────────────────────────
gsap.utils.toArray('.process-step').forEach((step, i) => {
  gsap.to(step, {
    opacity: 1, x: 0, duration: .8, ease: 'power3.out',
    scrollTrigger: { trigger: step, start: 'top 80%', once: true }
  });
});

// Process line fill
gsap.to('#processLineFill', {
  height: '100%', ease: 'none',
  scrollTrigger: {
    trigger: '#process',
    start: 'top 60%',
    end: 'bottom 80%',
    scrub: 1
  }
});

// ── TEAM CARDS ──────────────────────────────
gsap.utils.toArray('.team-card').forEach((card) => {
  gsap.to(card, {
    opacity: 1, x: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: card, start: 'top 80%', once: true }
  });
});

// ── CTA SECTION ─────────────────────────────
gsap.to('.cta-title', { opacity: 1, y: 0, duration: 1,
  scrollTrigger: { trigger: '#cta', start: 'top 75%', once: true } });
gsap.to('.cta-desc', { opacity: 1, y: 0, duration: .8, delay: .2,
  scrollTrigger: { trigger: '#cta', start: 'top 75%', once: true } });
gsap.to('.cta-btns', { opacity: 1, duration: .8, delay: .4,
  scrollTrigger: { trigger: '#cta', start: 'top 75%', once: true } });

// ── PARALLAX DOTS ON CTA ────────────────────
gsap.to('.cta-pattern', {
  backgroundPositionY: '100px', ease: 'none',
  scrollTrigger: { trigger: '#cta', start: 'top bottom', end: 'bottom top', scrub: 1 }
});