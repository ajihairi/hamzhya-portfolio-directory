(() => {
  const doc = document;
  const header = doc.getElementById('site-header');
  const progressBar = doc.getElementById('scroll-progress-bar');
  const toggle = doc.querySelector('.menu-toggle');
  const mobileNav = doc.getElementById('mobile-nav');
  const revealItems = doc.querySelectorAll('.reveal');
  const navLinks = Array.from(doc.querySelectorAll('.primary-nav a'));
  const hashLinks = navLinks.filter((link) => (link.getAttribute('href') || '').startsWith('#'));
  const sections = hashLinks
    .map((link) => doc.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  const copyButtons = doc.querySelectorAll('[data-copy]');
  const themeToggle = doc.querySelector('.theme-toggle');
  const themeMeta = doc.querySelector('meta[name="theme-color"]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Theme switcher (dark is default; light preference is remembered)
  const applyTheme = (theme, persist = true) => {
    const next = theme === 'light' ? 'light' : 'dark';
    doc.documentElement.dataset.theme = next;
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      themeToggle.setAttribute('title', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
    if (themeMeta) themeMeta.setAttribute('content', next === 'dark' ? '#0b1020' : '#f4f4f6');
    if (persist) {
      try {
        localStorage.setItem('hsh-theme', next);
      } catch (error) {}
    }
  };

  applyTheme(doc.documentElement.dataset.theme === 'light' ? 'light' : 'dark', false);
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      applyTheme(doc.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    });
  }

  // Header elevation + scroll progress
  let scrollQueued = false;
  let parallaxItems = Array.from(doc.querySelectorAll('.parallax'));

  const updateParallax = () => {
    if (reducedMotion || !parallaxItems.length) return;
    const viewportCenter = window.innerHeight / 2;
    parallaxItems.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -240 || rect.top > window.innerHeight + 240) return;
      const speed = parseFloat(el.dataset.speed || '0');
      if (!speed) return;
      const centerOffset = rect.top + rect.height / 2 - viewportCenter;
      const y = Math.max(-110, Math.min(110, -centerOffset * speed));
      el.style.setProperty('--parallax-y', `${y.toFixed(2)}px`);
    });
  };

  const updateProgress = () => {
    if (!progressBar) return;
    const max = doc.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  };

  const onScroll = () => {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(() => {
      scrollQueued = false;
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 16);
      updateProgress();
      updateParallax();
    });
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  // Mobile navigation
  const closeNav = () => {
    if (!toggle || !mobileNav) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    mobileNav.hidden = true;
    doc.body.classList.remove('nav-open');
  };

  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeNav();
        return;
      }
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      mobileNav.hidden = false;
      doc.body.classList.add('nav-open');
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeNav();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 920) closeNav();
    });
  }

  // Scroll reveal
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );
    revealItems.forEach((item) => observer.observe(item));
  }

  // Count-up stats
  const counters = Array.from(doc.querySelectorAll('.stat-num[data-count]'));
  const runCounter = (el) => {
    if (reducedMotion) return;
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 1150;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round(target * eased);
      el.textContent = `${prefix}${value}${suffix}`;
      if (t < 1) window.requestAnimationFrame(tick);
      else el.textContent = `${prefix}${target}${suffix}`;
    };
    window.requestAnimationFrame(tick);
  };

  if (!reducedMotion && counters.length && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((el) => counterObserver.observe(el));
  }

  // Active nav link
  if (sections.length && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          hashLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Pointer tilt for the profile card + spotlight for project cards
  if (finePointer && !reducedMotion) {
    const heroCard = doc.querySelector('.hero-card');
    if (heroCard) {
      const onMove = (event) => {
        const rect = heroCard.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;
        heroCard.style.setProperty('--ry', `${(px * 7).toFixed(2)}deg`);
        heroCard.style.setProperty('--rx', `${(-py * 6).toFixed(2)}deg`);
        heroCard.style.setProperty('--mx', `${x.toFixed(1)}px`);
        heroCard.style.setProperty('--my', `${y.toFixed(1)}px`);
      };
      const onLeave = () => {
        heroCard.style.removeProperty('--rx');
        heroCard.style.removeProperty('--ry');
        heroCard.style.removeProperty('--mx');
        heroCard.style.removeProperty('--my');
      };
      heroCard.addEventListener('pointermove', onMove);
      heroCard.addEventListener('pointerleave', onLeave);
    }

    doc.querySelectorAll('.project-card').forEach((card) => {
      const onMove = (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(event.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(event.clientY - rect.top).toFixed(1)}px`);
      };
      const onLeave = () => {
        card.style.removeProperty('--mx');
        card.style.removeProperty('--my');
      };
      card.addEventListener('pointermove', onMove);
      card.addEventListener('pointerleave', onLeave);
    });
  }

  // Copy email
  copyButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.getAttribute('data-copy');
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const original = button.textContent;
        button.textContent = 'Copied';
        button.classList.add('copied');
        window.setTimeout(() => {
          button.textContent = original;
          button.classList.remove('copied');
        }, 1800);
      } catch {
        window.prompt('Copy email address:', value);
      }
    });
  });
})();
