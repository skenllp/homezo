/* =========================================================
   HOMEZO, interactions & motion
   Static first: everything works without this file.
   Motion (GSAP + ScrollTrigger + SplitText + Lenis) layers on top
   only when the visitor hasn't asked for reduced motion.
   ========================================================= */
(() => {
  const d = document.documentElement;
  const body = document.body;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  const WA_NUMBER = '917034777665';
  const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  const motionOK = d.classList.contains('motion');
  const fine = d.classList.contains('fine');
  const hasGSAP = !!(window.gsap && window.ScrollTrigger && window.SplitText);
  const animate = motionOK && hasGSAP;

  const header = $('.site-header');
  const fab = $('.fab');
  const actionBar = $('.action-bar');
  const progressBar = $('.progress span');
  const preloader = $('#preloader');
  let lenis = null;

  /* ---------------------------------------------------------
     1. Basics: work with or without animation
     --------------------------------------------------------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  // Header state, progress bar, floating CTAs
  let lastY = window.scrollY;
  let ticking = false;
  let inputFocused = false;
  // Page height is measured on resize only, never inside the scroll handler (that forces layout every frame)
  let maxScroll = 1;
  const measure = () => { maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight); };
  measure();
  window.addEventListener('resize', measure, { passive: true });
  window.addEventListener('load', measure);
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body);

  let lastScrolled = null, lastPast = null;
  const onScroll = () => {
    const y = window.scrollY;
    const max = maxScroll;
    const scrolled = y > 40;
    if (scrolled !== lastScrolled) { header.classList.toggle('scrolled', scrolled); lastScrolled = scrolled; }
    if (!body.classList.contains('menu-open')) {
      const goingDown = y > lastY + 4;
      const goingUp = y < lastY - 4;
      if (goingDown && y > 420) header.classList.add('is-hidden');
      else if (goingUp || y < 420) header.classList.remove('is-hidden');
    }
    const past = y > window.innerHeight * 0.6;
    if (past !== lastPast) { fab.classList.toggle('show', past); lastPast = past; }
    actionBar.classList.toggle('show', past && !inputFocused);
    if (progressBar) progressBar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  // Hide the mobile action bar while typing (keyboard open)
  $$('#enquiry input, #enquiry textarea').forEach((el) => {
    el.addEventListener('focus', () => { inputFocused = true; actionBar.classList.remove('show'); });
    el.addEventListener('blur', () => { inputFocused = false; onScroll(); });
  });

  // Mobile menu
  const toggle = $('#menuToggle');
  const setMenu = (open) => {
    body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    body.style.overflow = open ? 'hidden' : '';
    if (lenis) open ? lenis.stop() : lenis.start();
    if (open) header.classList.remove('is-hidden');
    if (open && animate) {
      gsap.fromTo('.nav-links .roll, .nav-foot, .nav-cta',
        { y: 48, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 1, ease: 'expo.out', stagger: 0.06, delay: 0.22, overwrite: true });
    }
  };
  toggle.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // In-page anchor scrolling (smooth with Lenis on desktop, native elsewhere)
  const scrollToTarget = (hash) => {
    const target = hash === '#top' ? 0 : $(hash);
    if (target === null) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: hash === '#top' ? 0 : -10, duration: 1.6 });
    } else {
      const top = target === 0 ? 0 : target.getBoundingClientRect().top + window.scrollY - 10;
      window.scrollTo({ top, behavior: motionOK ? 'smooth' : 'auto' });
    }
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-enquire')) return;
    const hash = a.getAttribute('href');
    if (hash.length < 2) return;
    e.preventDefault();
    if (body.classList.contains('menu-open')) setMenu(false);
    scrollToTarget(hash);
  });

  // "Enquire" → WhatsApp with item prefilled
  $$('[data-enquire]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      window.open(waLink(`Hi Homezo, I'm interested in: ${el.dataset.enquire}. Could you share details?`), '_blank', 'noopener');
    });
  });

  // Enquiry form → WhatsApp
  const form = $('#enquiry');
  const err = $('#formError');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    if (!name) {
      err.textContent = 'Please add your name so we know who we are talking to.';
      form.querySelector('[name="name"]').focus();
      return;
    }
    err.textContent = '';
    const phone = String(data.get('phone') || '').trim();
    const interests = data.getAll('interest');
    const message = String(data.get('message') || '').trim();
    const lines = [`Hi Homezo, I'm ${name}.`];
    if (interests.length) lines.push(`I'm interested in: ${interests.join(', ')}.`);
    if (message) lines.push(message);
    if (phone) lines.push(`You can reach me on ${phone}.`);
    window.open(waLink(lines.join('\n')), '_blank', 'noopener');
  });

  // Carousel: arrows + progress (native scroll mode)
  const carousel = $('#carousel');
  const carouselBar = $('#carouselBar');
  const updateCarouselBar = () => {
    const max = carousel.scrollWidth - carousel.clientWidth;
    const p = max > 0 ? carousel.scrollLeft / max : 0;
    carouselBar.style.transform = `scaleX(${0.12 + 0.88 * p})`;
  };
  carousel.addEventListener('scroll', updateCarouselBar, { passive: true });
  updateCarouselBar();
  $$('.round-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = $('.card', carousel);
      const step = card ? card.getBoundingClientRect().width + 24 : 360;
      carousel.scrollBy({ left: step * Number(btn.dataset.dir), behavior: 'smooth' });
    });
  });

  // Map: Google Maps only loads when asked for. Loading it mid-scroll caused the biggest stalls.
  const map = $('#map');
  if (map) {
    const frame = $('iframe', map);
    const loadMap = () => {
      if (!frame.getAttribute('src')) frame.setAttribute('src', frame.dataset.src);
      map.classList.add('is-loaded');
    };
    map.classList.add('js-map');
    $('#mapLoad').addEventListener('click', loadMap);
  }

  // 3D / AR sofa viewer. The 3D engine (~1 MB) and the model (~3 MB) only download when someone asks.
  const viewer = $('#viewer');
  if (viewer) {
    const MV_SRC = 'vendor/model-viewer-umd.min.js';
    const MODEL = 'assets/3d/glam-velvet-sofa.glb';
    const SWATCH = { Champagne: '#BFA690', Navy: '#2C4A96', Gray: '#8A8C90', Black: '#1E1E22', 'Pale Pink': '#D9B3AE' };
    const LABEL = { Gray: 'Grey' };
    const stage = $('#viewerStage');
    const status = $('#viewerStatus');
    const msg = $('#viewerMsg');
    const bar = $('#viewerBar');
    const swatches = $('#viewerSwatches');
    const arBtn = $('#viewerAR');
    const arHint = $('#viewerARHint');
    const closeBtn = $('#viewerClose');
    let mvScript = null;
    let mv = null;
    let opener = null;
    let closeTimer = 0;

    const loadEngine = () => {
      if (mvScript) return mvScript;
      mvScript = new Promise((resolve, reject) => {
        if (window.customElements && customElements.get('model-viewer')) return resolve();
        const s = document.createElement('script');
        s.src = MV_SRC;
        s.onload = () => customElements.whenDefined('model-viewer').then(resolve);
        s.onerror = () => { mvScript = null; reject(new Error('engine')); };
        document.head.appendChild(s);
      });
      return mvScript;
    };

    const showError = (text) => {
      status.classList.remove('is-done');
      status.classList.add('is-error');
      msg.textContent = text;
    };

    const setFabric = (name) => {
      if (!mv) return;
      mv.variantName = name;
      $('#viewerFabric').textContent = LABEL[name] || name;
      $$('.swatch', swatches).forEach((b) => b.setAttribute('aria-checked', String(b.dataset.name === name)));
    };

    const onModelLoad = () => {
      status.classList.add('is-done');
      const dim = mv.getDimensions();
      const cm = (v) => Math.round(v * 100);
      const dims = $('#viewerDims');
      dims.textContent = `${cm(dim.x)} × ${cm(dim.z)} × ${cm(dim.y)} cm`;
      dims.title = 'Width × depth × height';
      const names = mv.availableVariants || [];
      swatches.innerHTML = '';
      names.forEach((name) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'swatch';
        b.dataset.name = name;
        b.setAttribute('role', 'radio');
        b.setAttribute('aria-label', LABEL[name] || name);
        b.title = LABEL[name] || name;
        b.innerHTML = `<i style="--c:${SWATCH[name] || '#C7C2BA'}"></i>`;
        b.addEventListener('click', () => setFabric(name));
        swatches.appendChild(b);
      });
      if (names.length) setFabric(names.includes('Champagne') ? 'Champagne' : names[0]);
      const canAR = !!mv.canActivateAR;
      arBtn.hidden = !canAR;
      arHint.textContent = canAR
        ? 'Point your camera at the floor, then place the sofa.'
        : 'Open this page on your phone to place it in your room.';
    };

    const buildViewer = () => {
      mv = document.createElement('model-viewer');
      const attrs = {
        src: MODEL,
        alt: 'A 3D model of a curved velvet sofa you can turn and zoom',
        ar: '', 'ar-modes': 'webxr scene-viewer quick-look', 'ar-scale': 'fixed', 'ar-placement': 'floor',
        'camera-controls': '', 'touch-action': 'none',
        'camera-orbit': '-28deg 76deg auto', 'max-camera-orbit': 'auto 92deg auto',
        'shadow-intensity': '1', 'shadow-softness': '0.9', exposure: '1.05', 'environment-image': 'neutral',
        'interaction-prompt': 'auto', loading: 'eager', reveal: 'auto',
      };
      if (motionOK) { attrs['auto-rotate'] = ''; attrs['auto-rotate-delay'] = '1500'; attrs['rotation-per-second'] = '18deg'; }
      Object.entries(attrs).forEach(([k, v]) => mv.setAttribute(k, v));
      // Our own AR button lives outside; this hides model-viewer's default one.
      const hideDefault = document.createElement('span');
      hideDefault.slot = 'ar-button';
      hideDefault.style.display = 'none';
      mv.appendChild(hideDefault);
      mv.addEventListener('progress', (e) => { bar.style.transform = `scaleX(${e.detail.totalProgress})`; });
      mv.addEventListener('load', onModelLoad);
      mv.addEventListener('error', () => showError('The 3D model could not load. Please check your connection and try again.'));
      mv.addEventListener('ar-status', (e) => {
        if (e.detail.status === 'failed') arHint.textContent = 'Your phone could not start the camera view. Try Chrome on Android or Safari on iPhone.';
      });
      stage.appendChild(mv);
    };

    const focusables = () => $$('button:not([hidden]), a[href]', viewer).filter((el) => el.offsetParent !== null);

    const openViewer = (e) => {
      opener = e && e.currentTarget;
      clearTimeout(closeTimer);
      viewer.hidden = false;
      requestAnimationFrame(() => viewer.classList.add('is-open'));
      body.style.overflow = 'hidden';
      body.classList.add('viewer-open');
      closeBtn.focus({ preventScroll: true });
      if (mv) return;
      if (location.protocol === 'file:') {
        showError('The 3D view works once the site is online (or served from a local web server). Opening the file directly blocks it.');
        return;
      }
      loadEngine().then(buildViewer).catch(() => showError('The 3D viewer could not load. Please check your connection and try again.'));
    };

    const closeViewer = () => {
      if (viewer.hidden) return;
      viewer.classList.remove('is-open');
      body.classList.remove('viewer-open');
      if (!body.classList.contains('menu-open')) body.style.overflow = '';
      closeTimer = setTimeout(() => { viewer.hidden = true; }, 420);
      if (opener) opener.focus({ preventScroll: true });
    };

    $$('[data-viewer]').forEach((el) => {
      el.addEventListener('click', openViewer);
      // Warm up the engine as soon as someone shows intent
      ['pointerenter', 'touchstart', 'focus'].forEach((ev) => el.addEventListener(ev, () => { if (location.protocol !== 'file:') loadEngine().catch(() => {}); }, { once: true, passive: true }));
    });
    closeBtn.addEventListener('click', closeViewer);
    viewer.addEventListener('click', (e) => { if (e.target === viewer) closeViewer(); });
    arBtn.addEventListener('click', () => { if (mv) mv.activateAR(); });
    document.addEventListener('keydown', (e) => {
      if (viewer.hidden) return;
      if (e.key === 'Escape') { e.stopPropagation(); closeViewer(); return; }
      if (e.key === 'Tab') {
        const f = focusables();
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------------------------------------------------------
     2. Static fallback
     --------------------------------------------------------- */
  const killPreloader = () => { if (preloader && preloader.parentNode) preloader.remove(); };
  const skipPre = d.classList.contains('no-pre');
  if (!animate) {
    d.classList.remove('no-pre');
    killPreloader();
    return;
  }

  /* ---------------------------------------------------------
     3. Motion
     --------------------------------------------------------- */
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const isMobile = () => window.matchMedia('(max-width: 900px)').matches;

  // Native scrolling everywhere (a smooth-scroll library doubled the per-frame work and made scrolling feel heavy).
  ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true });

  const fontsReady = (ms) => Promise.race([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise((r) => setTimeout(r, ms)),
  ]);
  const imageReady = (img, ms = 3000) => Promise.race([
    new Promise((r) => {
      if (!img || (img.complete && img.naturalWidth)) return r();
      img.addEventListener('load', r, { once: true });
      img.addEventListener('error', r, { once: true });
    }),
    new Promise((r) => setTimeout(r, ms)),
  ]);

  const init = async () => {
    await fontsReady(skipPre ? 1200 : 2500);
    const seen = d.classList.contains('seen');
    try { sessionStorage.setItem('hz-seen', '1'); } catch (e) { /* private mode */ }

    /* ---------- Hero: initial states (hidden under the preloader) ---------- */
    const heroSplit = new SplitText('#heroTitle', { type: 'lines', mask: 'lines', linesClass: 'split-line' });
    const headerItems = $$('.brand, .nav-links .roll, .nav-cta, .menu-toggle');
    const HOUSE = 'polygon(50% 0%, 100% 28.8%, 100% 100%, 0% 100%, 0% 28.8%)';
    const GROUND = 'polygon(50% 100%, 100% 100%, 100% 100%, 0% 100%, 0% 100%)';

    gsap.set(heroSplit.lines, { yPercent: 135 });
    gsap.set('[data-hero]', { y: 34, autoAlpha: 0 });
    gsap.set('#houseFrame', { clipPath: GROUND });
    gsap.set('#heroImg', { scale: 1.3 });
    gsap.set('.house-outline polygon', { strokeDashoffset: 1 });
    gsap.set('.hero-visual .window-motif i', { scale: 0 });
    gsap.set('.hero-tag', { autoAlpha: 0, y: 24 });
    gsap.set(headerItems, { y: -24, autoAlpha: 0 });
    gsap.set('.scroll-cue', { autoAlpha: 0 });
    if (skipPre) gsap.set('.hero-inner, .header-inner', { opacity: 1 });

    if (skipPre) {
      killPreloader();
      await imageReady($('#heroImg'), 900);
    } else {
      /* ---------- Preloader ---------- */
      const plLines = $$('.pl-line');
      plLines.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set('.pl-win', { scale: 0 });
      gsap.set('.pl-word span', { yPercent: 110 });
      gsap.set('.pl-meta', { autoAlpha: 0 });

      const count = $('#plCount');
      const counter = { v: 0 };
      const pl = gsap.timeline({ paused: true });
      pl.to('.pl-meta', { autoAlpha: 1, duration: 0.5 }, 0)
        .to(plLines, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', stagger: 0.15 }, 0)
        .to(plLines, { fillOpacity: 1, strokeWidth: 0, duration: 0.45, ease: 'power1.out' }, 1.1)
        .to('.pl-win', { scale: 1, duration: 0.6, ease: 'back.out(2.4)', stagger: 0.07 }, 1.15)
        .to('.pl-word span', { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.05 }, 0.75)
        .to(counter, { v: 100, duration: 1.75, ease: 'power2.inOut', onUpdate: () => { count.textContent = Math.round(counter.v); } }, 0);
      // a touch quicker on phones; much quicker on a repeat visit in the same session
      const small = window.matchMedia('(max-width: 900px)').matches;
      pl.timeScale(seen ? 2.4 : small ? 1.2 : 1);

      const plDone = new Promise((r) => pl.eventCallback('onComplete', r));
      pl.play();
      body.style.overflow = 'hidden';
      await Promise.all([plDone, imageReady($('#heroImg'))]);
    }

    /* ---------- Exit preloader → hero intro ---------- */
    const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
    if (!skipPre) {
      intro
        .to('.pl-inner', { y: -40, autoAlpha: 0, duration: 0.55, ease: 'power3.in' })
        .to(preloader, { yPercent: -100, duration: 1.15, ease: 'expo.inOut' }, '-=0.15')
        .add(() => {
          body.style.overflow = '';
          if (lenis) lenis.start();
        }, '-=0.6');
    } else if (lenis) {
      lenis.start();
    }
    intro
      .to('#houseFrame', { clipPath: HOUSE, duration: 1.7, ease: 'expo.inOut' }, skipPre ? 0.05 : '-=0.85')
      .to('#heroImg', { scale: 1, duration: 2.4 }, '<')
      .to(heroSplit.lines, { yPercent: 0, duration: 1.4, stagger: 0.12 }, '<0.25')
      .to('[data-hero]', { y: 0, autoAlpha: 1, duration: 1.2, stagger: 0.08 }, '<0.3')
      .to('.house-outline polygon', { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut' }, '<0.1')
      .to('.hero-visual .window-motif i', { scale: 1, duration: 0.8, stagger: 0.08, ease: 'back.out(2.2)' }, '<0.7')
      .to('.hero-tag', { autoAlpha: 1, y: 0, duration: 1.1 }, '<0.1')
      .to(headerItems, { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.05 }, '<-0.9')
      .to('.scroll-cue', { autoAlpha: 1, duration: 1 }, '<0.4')
      .add(() => {
        killPreloader();
        gsap.set(headerItems, { clearProps: 'transform,opacity,visibility' });
        heroSplit.revert(); // restore natural line-wrapping for resizes
        const floats = [
          gsap.to('.hero-visual .window-motif', { y: -12, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 }),
          gsap.to('.hero-tag', { y: -8, duration: 3.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.5 }),
        ];
        ScrollTrigger.create({
          trigger: '#hero', start: 'top bottom', end: 'bottom top',
          onToggle: (self) => floats.forEach((t) => (self.isActive ? t.resume() : t.pause())),
        });
      });

    /* ---------- Hero scroll-out ---------- */
    ScrollTrigger.create({
      trigger: '#hero', start: 'top bottom', end: 'bottom top',
      onToggle: (self) => $('#hero').classList.toggle('is-off', !self.isActive),
    });
    gsap.to('#heroImg', {
      yPercent: 9, ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
    });
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      gsap.to('.hero-copy', {
        y: -90, opacity: 0.25, ease: 'none',
        scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.house-outline', {
        x: 40, y: -40, ease: 'none',
        scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
      });
    });

    /* ---------- Marquee: endless loop that reacts to scroll speed & direction ---------- */
    const loop = gsap.to('#marqueeTrack', { xPercent: -50, duration: isMobile() ? 26 : 34, ease: 'none', repeat: -1 });
    loop.totalTime(loop.duration() * 400); // headroom so it can run backwards
    let dir = 1, target = 1, speed = 1;
    ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: (self) => {
        dir = self.direction;
        target = dir * (1 + Math.min(Math.abs(self.getVelocity()) / 350, 6));
      },
    });
    let marqueeOn = true;
    ScrollTrigger.create({
      trigger: '.marquee', start: 'top bottom', end: 'bottom top',
      onToggle: (self) => { marqueeOn = self.isActive; marqueeOn ? loop.resume() : loop.pause(); },
    });
    gsap.ticker.add(() => {
      if (!marqueeOn) return;
      speed += (target - speed) * 0.12;
      target += (dir - target) * 0.04; // ease back to cruising speed
      loop.timeScale(speed);
    });

    /* ---------- Section headings: masked line reveals ---------- */
    $$('[data-split]').forEach((el) => {
      SplitText.create(el, {
        type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, {
          yPercent: 135, duration: 1.3, ease: 'expo.out', stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        }),
      });
    });

    /* ---------- Generic fades ---------- */
    gsap.set('[data-fade]', { y: 34, autoAlpha: 0 });
    ScrollTrigger.batch('[data-fade]', {
      start: 'top 90%', once: true,
      onEnter: (batch) => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 1.2, ease: 'expo.out', stagger: 0.1, overwrite: true }),
    });

    /* ---------- Staggered groups ---------- */
    $$('[data-stagger]').forEach((group) => {
      const items = Array.from(group.children);
      const fromY = group.classList.contains('insta-grid') ? 80 : 44;
      gsap.set(items, { y: fromY, autoAlpha: 0 });
      ScrollTrigger.create({
        trigger: group, start: 'top 86%', once: true,
        onEnter: () => {
          gsap.to(items, { y: 0, autoAlpha: 1, duration: 1.2, ease: 'expo.out', stagger: 0.1 });
          const lines = $$('.pillar-line', group);
          if (lines.length) gsap.fromTo(lines, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'expo.inOut', stagger: 0.12 });
        },
      });
    });

    /* ---------- Room tiles: curtain reveal + image settle ---------- */
    const tiles = $$('.tile');
    gsap.set(tiles, { clipPath: 'inset(100% 0% 0% 0% round 18px)' });
    gsap.set($$('.tile .media'), { scale: 1.35 });
    gsap.set($$('.tile-body'), { y: 30, autoAlpha: 0 });
    ScrollTrigger.batch(tiles, {
      start: 'top 88%', once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: 1.5, ease: 'expo.inOut', stagger: 0.12,
          onComplete() { gsap.set(this.targets(), { clearProps: 'clipPath' }); },
        });
        gsap.to(batch.map((t) => $('.media', t)).filter(Boolean), { scale: 1, duration: 2, ease: 'expo.out', stagger: 0.12, delay: 0.2 });
        gsap.to(batch.map((t) => $('.tile-body', t)), { y: 0, autoAlpha: 1, duration: 1.1, ease: 'expo.out', stagger: 0.12, delay: 0.7 });
        const motif = batch.map((t) => $$('.window-motif i', t)).flat();
        if (motif.length) gsap.from(motif, { scale: 0, duration: 0.7, ease: 'back.out(2.4)', stagger: 0.07, delay: 0.9 });
      },
    });

    /* ---------- Parallax on images ---------- */
    $$('[data-parallax]').forEach((el) => {
      const amt = isMobile() ? 5 : 7;
      gsap.fromTo(el, { yPercent: -amt }, {
        yPercent: amt, ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });

    /* ---------- Statement: words light up as you read ---------- */
    const statement = SplitText.create('#statementText', { type: 'words', wordsClass: 'sw' });
    gsap.fromTo(statement.words, { opacity: 0.13 }, {
      opacity: 1, ease: 'none', stagger: 0.06,
      scrollTrigger: { trigger: '#statementText', start: 'top 82%', end: 'bottom 48%', scrub: 0.6 },
    });
    gsap.from('.statement-mark', {
      rotate: -8, scale: 0.7, ease: 'none',
      scrollTrigger: { trigger: '#statement', start: 'top bottom', end: 'center center', scrub: true },
    });

    /* ---------- Featured pieces ---------- */
    const pieces = $('#pieces');
    const track = $('#carouselTrack');
    const cards = $$('.card', track);
    gsap.set(cards, { x: 120, autoAlpha: 0 });
    ScrollTrigger.create({
      trigger: pieces, start: 'top 72%', once: true,
      onEnter: () => gsap.to(cards, { x: 0, autoAlpha: 1, duration: 1.4, ease: 'expo.out', stagger: 0.08 }),
    });

    // Desktop: pin the section and scroll the row sideways
    mm.add('(min-width: 1024px) and (min-height: 640px)', () => {
      pieces.classList.add('is-pinned');
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const tween = gsap.to(track, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: {
          trigger: '#piecesPin', start: 'top top',
          end: () => `+=${distance()}`,
          pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (self) => { carouselBar.style.transform = `scaleX(${0.12 + 0.88 * self.progress})`; },
        },
      });
      // images drift inside their frames as the row moves
      cards.forEach((card) => {
        const img = $('.card-img img', card);
        if (!img) return;
        gsap.fromTo(img, { xPercent: -6, scale: 1.14 }, {
          xPercent: 6, scale: 1.14, ease: 'none',
          scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        });
      });
      return () => {
        pieces.classList.remove('is-pinned');
        gsap.set(track, { clearProps: 'transform' });
        updateCarouselBar();
      };
    });

    /* ---------- Appliances: framed reveals + depth ---------- */
    $$('[data-reveal]').forEach((el, i) => {
      gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut', delay: (i % 2) * 0.15,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        onComplete: () => gsap.set(el, { clearProps: 'clipPath' }),
      });
    });
    $$('[data-float]').forEach((el) => {
      gsap.fromTo(el, { y: 70 }, {
        y: -50, ease: 'none',
        scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });

    /* ---------- Instagram: staggered drift ---------- */
    mm.add('(min-width: 601px)', () => {
      $$('.ig-tile').forEach((t, i) => {
        gsap.to(t, {
          yPercent: i % 2 ? -10 : 6, ease: 'none',
          scrollTrigger: { trigger: '.insta', start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    });

    /* ---------- Desktop-only polish: cursor + magnetic buttons ---------- */
    if (fine) {
      const cursor = $('.cursor');
      const ring = $('.cursor-ring');
      const dot = $('.cursor-dot');
      const label = $('.cursor-label');
      const ringX = gsap.quickTo(ring, 'x', { duration: 0.55, ease: 'power3' });
      const ringY = gsap.quickTo(ring, 'y', { duration: 0.55, ease: 'power3' });
      const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
      const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });
      gsap.set([ring, dot], { x: window.innerWidth / 2, y: window.innerHeight / 2 });
      cursor.classList.add('is-hidden');

      window.addEventListener('mousemove', (e) => {
        cursor.classList.remove('is-hidden');
        ringX(e.clientX); ringY(e.clientY); dotX(e.clientX); dotY(e.clientY);
      }, { passive: true });
      document.addEventListener('mouseleave', () => cursor.classList.add('is-hidden'));
      document.addEventListener('mouseover', (e) => {
        const withLabel = e.target.closest('[data-cursor]');
        const interactive = e.target.closest('a, button, label, input, textarea, iframe');
        if (withLabel && !e.target.closest('.card-btn')) {
          label.textContent = withLabel.dataset.cursor;
          cursor.classList.add('is-label');
          cursor.classList.remove('is-link');
        } else {
          cursor.classList.remove('is-label');
          cursor.classList.toggle('is-link', !!interactive);
        }
      });

      $$('[data-magnetic]').forEach((el) => {
        const strength = 0.32;
        el.addEventListener('mousemove', (e) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - (r.left + r.width / 2)) * strength;
          const y = (e.clientY - (r.top + r.height / 2)) * strength;
          gsap.to(el, { x, y, duration: 0.6, ease: 'power3.out' });
        });
        el.addEventListener('mouseleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' }));
      });
    }

    // Final measure once everything (images, fonts) has settled.
    // sort() puts triggers in page order, so the pinned row's extra scroll length is counted
    // before the sections below it are measured (it is created later, inside matchMedia).
    const remeasure = () => { ScrollTrigger.sort(); ScrollTrigger.refresh(); };
    window.addEventListener('load', remeasure);
    remeasure();
  };

  // Never leave a visitor stuck behind the preloader
  const failSafe = setTimeout(() => {
    if (preloader && preloader.parentNode) {
      gsap.to(preloader, { autoAlpha: 0, duration: 0.5, onComplete: killPreloader });
      gsap.set('[data-hero], #heroTitle .split-line, .hero-tag, .brand, .nav-links .roll, .nav-cta, .menu-toggle, .scroll-cue', { clearProps: 'all' });
      gsap.set('#houseFrame', { clearProps: 'clipPath' });
      gsap.set('.hero-inner, .header-inner', { opacity: 1 });
      gsap.set('.house-outline polygon', { strokeDashoffset: 0 });
      gsap.set('.hero-visual .window-motif i', { scale: 1 });
      body.style.overflow = '';
      if (lenis) lenis.start();
    }
  }, 9000);

  init().then(() => clearTimeout(failSafe)).catch((error) => {
    console.error(error);
    clearTimeout(failSafe);
    killPreloader();
    d.classList.remove('no-pre');
    body.style.overflow = '';
    if (lenis) lenis.start();
    gsap.set('[data-hero], [data-fade], [data-stagger] > *, .tile, .tile .media, .tile-body, .card, #houseFrame, #heroImg, .hero-tag, .brand, .nav-links .roll, .nav-cta, .menu-toggle, .scroll-cue', { clearProps: 'all' });
  });
})();
