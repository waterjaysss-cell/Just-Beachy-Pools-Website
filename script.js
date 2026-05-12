/* =========================================================================
   Just Beachy Pools — Homepage interactions
   - Sticky nav shadow on scroll
   - Hamburger toggle (mobile)
   - Smooth-scroll for anchor links (with sticky-nav offset)
   - FAQ accordion (force one-open-per-column for the <details> elements)
   - Reviews carousel: auto-advance every 6s + dot navigation + resize-safe
   - Dismissible Google rating widget
   ========================================================================= */
(() => {
  'use strict';

  /* -------- Sticky nav shadow on scroll -------- */
  const nav = document.getElementById('mainNav');
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* -------- Hamburger toggle -------- */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });
    // Close menu on link click
    navMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* -------- Smooth-scroll with sticky-nav offset -------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = (nav?.offsetHeight || 0) + 8;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* -------- Reviews carousel -------- */
  const track = document.getElementById('reviewsTrack');
  const dotsBox = document.getElementById('reviewsDots');

  if (track && dotsBox) {
    const cards = Array.from(track.children);
    const totalCards = cards.length;
    let perView = 3;
    let pages = 0;
    let current = 0;
    let timer = null;
    const AUTO_MS = 6000;

    const calcPerView = () => {
      const w = window.innerWidth;
      if (w < 768) return 1;
      if (w < 980) return 2;
      return 3;
    };

    const buildDots = () => {
      dotsBox.innerHTML = '';
      for (let i = 0; i < pages; i++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', `Show review page ${i + 1}`);
        if (i === current) b.classList.add('active');
        b.addEventListener('click', () => { go(i); restart(); });
        dotsBox.appendChild(b);
      }
    };

    const update = () => {
      const cardWidth = track.clientWidth / perView;
      track.style.transform = `translateX(${-current * cardWidth * perView}px)`;
      Array.from(dotsBox.children).forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
    };

    const go = (i) => {
      current = ((i % pages) + pages) % pages;
      update();
    };

    const next = () => go(current + 1);

    const layout = () => {
      perView = calcPerView();
      pages = Math.max(1, Math.ceil(totalCards / perView));
      if (current >= pages) current = 0;
      buildDots();
      update();
    };

    const start = () => {
      stop();
      timer = setInterval(next, AUTO_MS);
    };
    const stop = () => {
      if (timer) { clearInterval(timer); timer = null; }
    };
    const restart = () => { stop(); start(); };

    track.addEventListener('mouseenter', stop);
    track.addEventListener('mouseleave', start);

    let resizeId = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeId);
      resizeId = setTimeout(layout, 120);
    });

    layout();
    start();
  }

  /* -------- FAQ accordion: enforce one-open-per-column -------- */
  document.querySelectorAll('.faq__col').forEach((col) => {
    const items = col.querySelectorAll('details.faq-item');
    items.forEach((item) => {
      item.addEventListener('toggle', () => {
        if (item.open) {
          items.forEach((other) => {
            if (other !== item) other.open = false;
          });
        }
      });
    });
  });

  /* -------- Dismissible Google rating widget -------- */
  const ratingWidget = document.getElementById('ratingWidget');
  const ratingClose = document.getElementById('ratingClose');
  if (ratingWidget && ratingClose) {
    ratingClose.addEventListener('click', () => {
      ratingWidget.classList.add('hidden');
    });
  }
})();
