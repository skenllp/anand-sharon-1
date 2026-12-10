/* ==========================================================================
   ANAND & SHARON — COMBINED INVITATION SCRIPT
   Foundation: Jishnu & Vibha (GSAP, Lenis, Hero, Chapters, Photo Wall, Countdown, Footer)
   Transplanted: Jeffin & Sneha (Gate, Canvas/Parallax, Reveals, Venue, RSVP)
   Reads all editable content from SITE_CONFIG (js/config.js).
   ========================================================================== */
(function () {
  'use strict';

  const C = typeof SITE_CONFIG !== 'undefined' ? SITE_CONFIG : {};
  const hasGSAP = typeof window.gsap !== 'undefined';
  const hasScrollTrigger = hasGSAP && typeof window.ScrollTrigger !== 'undefined';
  const hasLenis = typeof window.Lenis !== 'undefined';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 640 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);

  const $ = (sel, root) => (root || document).querySelector(sel);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  /* ========================================================================
     1. POPULATE STATIC BINDINGS FROM SITE_CONFIG
     ======================================================================== */
  if (C.couple) {
    const g = C.couple.groom || {};
    const b = C.couple.bride || {};
    if ($('#gateEyebrow')) $('#gateEyebrow').textContent = C.couple.eyebrowGate || 'Together With Their Families';
    if ($('#gateNames')) $('#gateNames').innerHTML = `${esc(g.name)} <span class="gate__amp-text">&amp;</span> ${esc(b.name)}`;
    if ($('#gateDate')) $('#gateDate').textContent = C.couple.dateRange || '';
    if ($('#gateTagline')) $('#gateTagline').textContent = C.couple.tagline || '';

    if ($('#hero-eyebrow')) $('#hero-eyebrow').textContent = C.couple.eyebrowHero || 'The Wedding Celebration Of';
    if ($('#hero-names')) {
      $('#hero-names').innerHTML = `<span class="name-part">${esc(g.name)}</span> <span class="amp serif">&amp;</span> <span class="name-part">${esc(b.name)}</span>`;
    }
    if ($('#hero-date')) $('#hero-date').textContent = C.couple.dateDisplayHero || '';
    if ($('#hero-tagline')) $('#hero-tagline').textContent = C.couple.theme || '';

    if ($('#groomRole')) $('#groomRole').textContent = g.role || 'The Groom';
    if ($('#groomName')) $('#groomName').textContent = g.fullName || g.name || 'Anand';
    if ($('#groomRelation')) $('#groomRelation').textContent = g.relation || 'Son of';
    if ($('#groomParents') && Array.isArray(g.parents)) {
      $('#groomParents').innerHTML = `${esc(g.parents[0])}<br><em>&amp;</em> ${esc(g.parents[1])}`;
    }
    if ($('#groomImg') && g.photo) {
      $('#groomImg').src = g.photo;
      $('#groomImg').alt = g.photoAlt || g.name || 'Groom';
    }

    if ($('#brideRole')) $('#brideRole').textContent = b.role || 'The Bride';
    if ($('#brideName')) $('#brideName').textContent = b.fullName || b.name || 'Sharon';
    if ($('#brideRelation')) $('#brideRelation').textContent = b.relation || 'Daughter of';
    if ($('#brideParents') && Array.isArray(b.parents)) {
      $('#brideParents').innerHTML = `${esc(b.parents[0])}<br><em>&amp;</em> ${esc(b.parents[1])}`;
    }
    if ($('#brideImg') && b.photo) {
      $('#brideImg').src = b.photo;
      $('#brideImg').alt = b.photoAlt || b.name || 'Bride';
    }
  }

  if (C.invitation) {
    if ($('#inviteEyebrow')) $('#inviteEyebrow').textContent = C.invitation.eyebrow;
    if ($('#inviteHeading')) $('#inviteHeading').textContent = C.invitation.heading;
    if ($('#invitePara1') && C.invitation.paragraphs?.[0]) $('#invitePara1').textContent = C.invitation.paragraphs[0];
    if ($('#invitePara2') && C.invitation.paragraphs?.[1]) $('#invitePara2').textContent = C.invitation.paragraphs[1];
    if ($('#inviteImg') && C.invitation.photo) {
      $('#inviteImg').src = C.invitation.photo;
      if (C.invitation.photoLarge) $('#inviteImg').srcset = `${C.invitation.photo} 800w, ${C.invitation.photoLarge} 1400w`;
      $('#inviteImg').alt = C.invitation.photoAlt || '';
    }
  }

  if (C.footer) {
    if ($('#footer-bg') && C.footer.background) $('#footer-bg').style.backgroundImage = `url('${C.footer.background}')`;
    if ($('#footer-thank')) $('#footer-thank').textContent = C.footer.thankYou;
    if ($('#footer-heading')) $('#footer-heading').textContent = C.footer.heading;
    if ($('#footer-names')) $('#footer-names').textContent = C.footer.names;
    if ($('#footer-tagline')) $('#footer-tagline').textContent = C.footer.tagline;
    if ($('#footer-credit')) {
      if (C.footer.creditUrl && C.footer.creditLabel) {
        $('#footer-credit').innerHTML = `<a href="${esc(C.footer.creditUrl)}" target="_blank" rel="noopener">${esc(C.footer.creditLabel)}</a>`;
      } else if (C.footer.credit) {
        $('#footer-credit').textContent = C.footer.credit;
      }
    }
  }

  /* ========================================================================
     2. HERO VIDEO SETUP (Anand & Sharon original video)
     ======================================================================== */
  const heroSection = $('#hero');
  const heroVideo = $('#hero-video');
  const heroMedia = $('#hero-media');
  const heroFallback = $('#hero-fallback');
  const smallScreen = window.matchMedia('(max-width: 820px)').matches ||
    (navigator.connection && navigator.connection.saveData);
  const heroSrc = C.hero?.video ? (smallScreen ? C.hero.video.mobile : C.hero.video.desktop) : null;

  if (heroMedia && C.hero?.poster) {
    heroMedia.style.backgroundImage = `url('${C.hero.poster}')`;
    if (heroVideo) heroVideo.poster = C.hero.poster;
  }
  if (heroFallback && C.hero?.fallbackPhoto) {
    heroFallback.src = C.hero.fallbackPhoto;
  }

  if (heroVideo && heroSrc && !reduceMotion) {
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;
    heroVideo.playsInline = true;
    heroVideo.addEventListener('playing', () => heroVideo.classList.add('is-playing'));
    heroVideo.addEventListener('error', () => heroSection && heroSection.classList.add('video-failed'));
    heroVideo.src = heroSrc;
  } else if (heroSection) {
    heroSection.classList.add('video-failed');
  }

  function startHeroVideo() {
    if (!heroVideo || !heroSrc || reduceMotion) return;
    const p = heroVideo.play();
    if (p && p.catch) p.catch(() => {});
    if ('IntersectionObserver' in window && heroSection) {
      new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const pr = heroVideo.play();
            if (pr && pr.catch) pr.catch(() => {});
          } else if (!heroVideo.paused) {
            heroVideo.pause();
          }
        });
      }, { threshold: 0.05 }).observe(heroSection);
    }
  }

  /* ========================================================================
     3. OPENING GATE (Transplanted from Jeffin & Sneha)
     ======================================================================== */
  const gate = $('#gate');
  const gateButton = $('#gateButton');
  const gateParallax = $('#gateParallax');
  const gateCanvas = $('#gateCanvas');
  const site = $('#site');
  let gateOpened = false;
  let parallaxRafId = null;
  let canvasRafId = null;

  // Parallax on gate
  if (gateParallax && gate && !reduceMotion) {
    window.setTimeout(() => gateParallax.classList.add('is-ready'), 300);
    let tX = 0, tY = 0, cX = 0, cY = 0;
    const MAX = 14;
    const tickParallax = () => {
      cX += (tX - cX) * 0.06;
      cY += (tY - cY) * 0.06;
      gateParallax.style.transform = `translate3d(${cX.toFixed(2)}px,${cY.toFixed(2)}px,0)`;
      parallaxRafId = requestAnimationFrame(tickParallax);
    };
    parallaxRafId = requestAnimationFrame(tickParallax);

    const onMouseMove = (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      tX = ((e.clientX - cx) / cx) * -MAX;
      tY = ((e.clientY - cy) / cy) * -MAX;
    };
    const onTouchMove = (e) => {
      if (!e.touches.length) return;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      tX = ((e.touches[0].clientX - cx) / cx) * -(MAX * 0.5);
      tY = ((e.touches[0].clientY - cy) / cy) * -(MAX * 0.5);
    };
    gate.addEventListener('mousemove', onMouseMove, { passive: true });
    gate.addEventListener('touchmove', onTouchMove, { passive: true });
  }

  // Gold particle canvas on gate
  if (gateCanvas && !reduceMotion) {
    const gctx = gateCanvas.getContext('2d');
    const COLORS = ['rgba(200,164,77,', 'rgba(241,223,156,', 'rgba(112,70,47,'];
    const particles = [];
    const resizeGateCanvas = () => {
      gateCanvas.width = window.innerWidth;
      gateCanvas.height = window.innerHeight;
    };
    resizeGateCanvas();
    window.addEventListener('resize', resizeGateCanvas, { passive: true });

    const COUNT = window.innerWidth < 640 ? 48 : window.innerWidth < 1024 ? 80 : 120;
    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * gateCanvas.width,
        y: Math.random() * gateCanvas.height,
        r: 0.6 + Math.random() * 1.7,
        maxAlpha: 0.22 + Math.random() * 0.5,
        speed: 0.004 + Math.random() * 0.008,
        phase: Math.random() * Math.PI * 2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)]
      });
    }
    const drawGateParticles = (time) => {
      gctx.clearRect(0, 0, gateCanvas.width, gateCanvas.height);
      const t = time * 0.001;
      for (let j = 0; j < particles.length; j++) {
        const pt = particles[j];
        const alpha = pt.maxAlpha * (0.5 + 0.5 * Math.sin(t * pt.speed * 60 + pt.phase));
        gctx.beginPath();
        gctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        gctx.fillStyle = `${pt.color}${alpha.toFixed(3)})`;
        gctx.fill();
      }
      canvasRafId = requestAnimationFrame(drawGateParticles);
    };
    canvasRafId = requestAnimationFrame(drawGateParticles);
  }

  // Button ripple + openGate transition
  function openGate(e) {
    if (gateOpened) return;
    gateOpened = true;
    tryStartMusicOnOpen();

    if (e && gateButton && !reduceMotion) {
      const rect = gateButton.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = (e.clientX || rect.left + rect.width / 2) - rect.left - size / 2;
      const y = (e.clientY || rect.top + rect.height / 2) - rect.top - size / 2;
      const ripple = document.createElement('span');
      ripple.className = 'gate__ripple';
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px;`;
      gateButton.appendChild(ripple);
      setTimeout(() => ripple.remove(), 750);
    }

    if (gate) gate.classList.add('is-open');
    const revealAt = reduceMotion ? 60 : 520;

    window.setTimeout(() => {
      if (site) {
        site.classList.add('is-visible');
        site.setAttribute('aria-hidden', 'false');
      }
      document.body.classList.remove('locked');
      startHeroVideo();
      initScrollAnimations();

      if (parallaxRafId) cancelAnimationFrame(parallaxRafId);
      window.setTimeout(() => {
        if (canvasRafId) cancelAnimationFrame(canvasRafId);
        if (gate) gate.style.display = 'none';
      }, 900);
    }, revealAt);
  }

  if (gateButton) {
    gateButton.addEventListener('click', openGate);
    gateButton.addEventListener('keyup', (e) => {
      if (e.key === 'Enter' || e.key === ' ') openGate(e);
    });
  } else {
    document.body.classList.remove('locked');
    if (site) site.classList.add('is-visible');
    startHeroVideo();
  }

  // Scroll cue in Hero
  const scrollCue = $('#scroll-cue');
  if (scrollCue) {
    scrollCue.addEventListener('click', () => {
      const target = $('#ayah');
      if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  }

  /* ========================================================================
     4. SCROLL PROGRESS BAR & REVEAL OBSERVERS (Jeffin & Sneha)
     ======================================================================== */
  const progressBar = $('#scrollProgressBar');
  function updateProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${pct}%`;
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  const revealEls = document.querySelectorAll('.reveal');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => revealIO.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ========================================================================
     5. CELEBRATION CHAPTERS — Reusing Jishnu & Vibha Component + Media Fallback
     ======================================================================== */
  const eventGrid = $('#event-grid');
  function renderChapters() {
    if (!eventGrid || !Array.isArray(C.events)) return;

    eventGrid.innerHTML = C.events.map((ev, idx) => {
      const reverseCls = idx % 2 === 1 ? ' reverse' : '';
      const themeCls = ` theme-${esc(ev.theme || 'hindu')}`;
      const hasVideo = Boolean(ev.video);
      const wrapCls = `event-video-wrap${hasVideo ? ' has-video' : ''}`;

      const mediaHTML = `
        <div class="${wrapCls}" ${hasVideo ? 'data-fullscreen-video="1"' : ''}>
          <div class="video-inner">
            <img class="event-photo" src="${esc(ev.image)}" alt="${esc(ev.imageAlt || ev.ceremonyName)}" loading="lazy" decoding="async">
            ${hasVideo ? `<video class="event-video" data-src="${esc(ev.video)}" poster="${esc(ev.poster || ev.image)}" muted loop playsinline webkit-playsinline preload="none"></video>` : ''}
            <div class="vignette"></div>
          </div>
          ${hasVideo ? '<div class="play-badge" aria-hidden="true">▶</div><span class="expand-hint">⤢ Expand</span>' : ''}
        </div>
      `;

      let metaHTML = '';
      if (ev.pendingText && !ev.date && !ev.venue) {
        metaHTML = `<p class="event-pending">${esc(ev.pendingText)}</p>`;
      } else {
        const metaParts = [];
        if (ev.date?.label) metaParts.push(`<span>📅 ${esc(ev.date.label)}</span>`);
        if (ev.time?.display) metaParts.push(`<span>🕒 ${esc(ev.time.display)}</span>`);
        else if (ev.timePendingText) metaParts.push(`<span>🕒 ${esc(ev.timePendingText)}</span>`);
        metaHTML = `<div class="event-meta">${metaParts.join('')}</div>`;
      }

      const venueHTML = ev.venue
        ? `<div class="event-venue"><b>${esc(ev.venue.name)}</b>${ev.venue.area ? `, ${esc(ev.venue.area)}` : ''}</div>`
        : (ev.venuePendingText ? `<div class="event-venue event-venue--pending">${esc(ev.venuePendingText)}</div>` : '');

      const actions = [];
      if (ev.directionsUrl || ev.mapUrl) {
        actions.push(`<a class="btn" target="_blank" rel="noopener" href="${esc(ev.directionsUrl || ev.mapUrl)}">Get Directions →</a>`);
      }
      if (ev.date?.iso && ev.time?.start) {
        actions.push(`<button type="button" class="btn solid" data-ics="${esc(ev.id)}">Add To Calendar ⬇</button>`);
      }

      return `
        <article class="event-chapter${reverseCls}${themeCls}" id="chapter-${esc(ev.id)}">
          ${mediaHTML}
          <div class="event-body">
            <div class="event-num">${esc(ev.chapterLabel)}</div>
            <h3 class="event-title serif">${esc(ev.title)}</h3>
            <p class="event-ceremony">${esc(ev.ceremonyName)}</p>
            ${metaHTML}
            ${venueHTML}
            ${actions.length ? `<div class="event-actions">${actions.join('')}</div>` : ''}
          </div>
        </article>
      `;
    }).join('');
  }
  renderChapters();

  // Celebration Video Controller (only activates when a video src is supplied)
  function initChapterVideos() {
    const wraps = document.querySelectorAll('.event-video-wrap.has-video');
    if (!wraps.length) return;

    const eventVideos = document.querySelectorAll('.event-video');
    const isMobileConn = navigator.connection &&
      (navigator.connection.saveData || /2g|slow-2g/.test(navigator.connection.effectiveType));
    const loadMargin = isMobileConn ? '100px' : (isMobile ? '200px' : '400px');

    const loadObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const v = entry.target;
        const src = v.getAttribute('data-src');
        if (src) {
          v.src = src;
          v.removeAttribute('data-src');
          v.load();
          v.addEventListener('playing', () => v.classList.add('is-playing'));
          v.addEventListener('error', () => {
            const wrap = v.closest('.event-video-wrap');
            if (wrap) {
              wrap.classList.remove('has-video');
              wrap.querySelectorAll('.play-badge, .expand-hint').forEach((el) => el.remove());
            }
            v.remove();
          });
          v.addEventListener('canplay', () => {
            const rect = v.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1,
              (Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0)) / (rect.height || 1)
            ));
            if (ratio >= 0.4 && v.paused) v.play().catch(() => {});
          }, { once: true });
        }
        loadObserver.unobserve(v);
      });
    }, { rootMargin: loadMargin });

    const playObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const v = entry.target;
        if (!v.src) return;
        const shouldPlay = entry.isIntersecting && entry.intersectionRatio >= 0.4;
        if (shouldPlay && v.paused) {
          eventVideos.forEach((other) => { if (other !== v && !other.paused) other.pause(); });
          v.play().catch(() => {});
        } else if (!shouldPlay && !v.paused) {
          v.pause();
        }
      });
    }, { threshold: [0.4] });

    eventVideos.forEach((v) => {
      loadObserver.observe(v);
      playObserver.observe(v);
    });

    wraps.forEach((wrap) => {
      wrap.addEventListener('click', () => {
        const video = wrap.querySelector('video');
        if (!video) return;
        if (!video.src && video.getAttribute('data-src')) {
          video.src = video.getAttribute('data-src');
          video.removeAttribute('data-src');
          video.load();
        }
        if (video.requestFullscreen) video.requestFullscreen();
        else if (video.webkitRequestFullscreen) video.webkitRequestFullscreen();
        else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
        video.play().catch(() => {});
      });
    });
  }
  initChapterVideos();

  // ICS Calendar Download
  function downloadICS(eventId) {
    const ev = (C.events || []).find((x) => x.id === eventId);
    if (!ev || !ev.date?.iso || !ev.time?.start) return;

    const compact = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const start = new Date(`${ev.date.iso}T${ev.time.start}:00+05:30`);
    let end = new Date(`${ev.date.iso}T${ev.time.end || ev.time.start}:00+05:30`);
    if (end <= start) end = new Date(start.getTime() + 3600000);

    const loc = ev.venue?.full || '';
    const summary = `Anand & Sharon — ${ev.ceremonyName}`;
    const desc = `${ev.time.display || ''} — ${C.couple?.tagline || ''}`;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Anand and Sharon//Wedding Invitation//EN',
      'BEGIN:VEVENT',
      `UID:${ev.id}@anand-sharon-wedding`,
      `DTSTAMP:${compact(new Date())}`,
      `DTSTART:${compact(start)}`,
      `DTEND:${compact(end)}`,
      `SUMMARY:${summary}`,
      loc ? `LOCATION:${loc.replace(/,/g, '\\,')}` : null,
      `DESCRIPTION:${desc}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].filter(Boolean).join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${ev.id}-anand-sharon.ics`;
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      URL.revokeObjectURL(link.href);
      link.remove();
    }, 800);
    showToast('Calendar invite downloaded');
  }

  if (eventGrid) {
    eventGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ics]');
      if (btn) downloadICS(btn.getAttribute('data-ics'));
    });
  }

  /* ========================================================================
     6. COMPACT EDITORIAL PHOTO ALBUM + LIGHTBOX
     ======================================================================== */
  const albumCarousel = $('#albumCarousel');
  const albumTrack = $('#albumTrack');
  const albumDots = $('#albumDots');
  const albumPrev = $('#albumPrev');
  const albumNext = $('#albumNext');
  const albumViewAll = $('#albumViewAll');
  const galleryItems = C.gallery || [];

  function renderEditorialAlbum() {
    if (!albumTrack || !galleryItems.length) return;

    const spreads = [];
    for (let i = 0; i < galleryItems.length; i += 3) {
      spreads.push(galleryItems.slice(i, i + 3).map((item, offset) => ({
        item,
        index: i + offset,
        isFeatured: offset === 0,
      })));
    }

    albumTrack.innerHTML = spreads.map((group, spreadIdx) => `
      <div class="album-spread" data-spread="${spreadIdx}">
        ${group.map(({ item, index, isFeatured }) => `
          <figure class="album-photo ${isFeatured ? 'album-photo--featured' : 'album-photo--support'}" data-index="${index}">
            <img loading="${spreadIdx === 0 ? 'eager' : 'lazy'}" decoding="async" src="${esc(item.src)}" alt="${esc(item.alt || '')}">
          </figure>
        `).join('')}
      </div>
    `).join('');

    if (albumDots) {
      albumDots.innerHTML = spreads.map((_, idx) => `
        <button type="button" class="album-dot${idx === 0 ? ' is-active' : ''}" data-spread-dot="${idx}" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}" aria-label="Album page ${idx + 1}"></button>
      `).join('');
    }
  }
  renderEditorialAlbum();

  function initEditorialAlbum() {
    if (!albumCarousel || !albumTrack) return;
    const spreads = albumTrack.querySelectorAll('.album-spread');
    const totalSpreads = spreads.length;
    if (!totalSpreads) return;

    let currentSpread = 0;

    function updateControls(idx) {
      currentSpread = Math.max(0, Math.min(totalSpreads - 1, idx));
      if (albumDots) {
        albumDots.querySelectorAll('.album-dot').forEach((dot, i) => {
          const active = i === currentSpread;
          dot.classList.toggle('is-active', active);
          dot.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      }
      if (albumPrev) albumPrev.disabled = currentSpread === 0;
      if (albumNext) albumNext.disabled = currentSpread === totalSpreads - 1;
    }

    function goToSpread(idx) {
      const target = Math.max(0, Math.min(totalSpreads - 1, idx));
      const width = albumCarousel.clientWidth || 1;
      albumCarousel.scrollTo({ left: target * width, behavior: 'smooth' });
      updateControls(target);
    }

    let scrollTimer = null;
    albumCarousel.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const width = albumCarousel.clientWidth || 1;
        const idx = Math.round(albumCarousel.scrollLeft / width);
        updateControls(idx);
      }, 60);
    }, { passive: true });

    if (albumPrev) albumPrev.addEventListener('click', () => goToSpread(currentSpread - 1));
    if (albumNext) albumNext.addEventListener('click', () => goToSpread(currentSpread + 1));
    if (albumDots) {
      albumDots.addEventListener('click', (e) => {
        const dot = e.target.closest('[data-spread-dot]');
        if (dot) goToSpread(Number(dot.getAttribute('data-spread-dot')));
      });
    }

    updateControls(0);
  }
  initEditorialAlbum();

  // Lightbox
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightbox-img');
  const lightboxCounter = $('#lightbox-counter');
  let lightboxIndex = 0;

  function updateLightboxImage() {
    const item = galleryItems[lightboxIndex];
    if (!item || !lightboxImg) return;
    lightboxImg.src = item.large || item.src;
    lightboxImg.alt = item.alt || '';
    if (lightboxCounter) {
      lightboxCounter.textContent = `${lightboxIndex + 1} / ${galleryItems.length}`;
    }
  }

  function openLightbox(i) {
    if (!lightbox || !galleryItems.length) return;
    lightboxIndex = (i + galleryItems.length) % galleryItems.length;
    updateLightboxImage();
    lightbox.classList.add('open');
    document.body.classList.add('locked');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.classList.remove('locked');
  }

  if (albumTrack) {
    albumTrack.addEventListener('click', (e) => {
      const card = e.target.closest('.album-photo');
      if (card) openLightbox(Number(card.getAttribute('data-index') || 0));
    });
  }
  if (albumViewAll) {
    albumViewAll.addEventListener('click', () => openLightbox(0));
  }
  if ($('#lightbox-close')) $('#lightbox-close').addEventListener('click', closeLightbox);
  if ($('#lightbox-next')) $('#lightbox-next').addEventListener('click', () => { lightboxIndex = (lightboxIndex + 1) % galleryItems.length; updateLightboxImage(); });
  if ($('#lightbox-prev')) $('#lightbox-prev').addEventListener('click', () => { lightboxIndex = (lightboxIndex - 1 + galleryItems.length) % galleryItems.length; updateLightboxImage(); });
  if (lightbox) {
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    let lbTouchStartX = 0;
    lightbox.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) lbTouchStartX = e.touches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - lbTouchStartX;
      if (Math.abs(dx) > 48) {
        lightboxIndex = dx < 0
          ? (lightboxIndex + 1) % galleryItems.length
          : (lightboxIndex - 1 + galleryItems.length) % galleryItems.length;
        updateLightboxImage();
      }
    }, { passive: true });
  }
  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') { lightboxIndex = (lightboxIndex + 1) % galleryItems.length; updateLightboxImage(); }
    if (e.key === 'ArrowLeft') { lightboxIndex = (lightboxIndex - 1 + galleryItems.length) % galleryItems.length; updateLightboxImage(); }
  });

  /* ========================================================================
     7. COUNTDOWN (Jishnu & Vibha, IST target)
     ======================================================================== */
  const targetTime = new Date(C.countdown?.target || '2027-01-09T11:15:00+05:30').getTime();
  if ($('#cd-eyebrow') && C.countdown?.eyebrow) $('#cd-eyebrow').textContent = C.countdown.eyebrow;
  if ($('#cd-heading') && C.countdown?.heading) $('#cd-heading').textContent = C.countdown.heading;
  if ($('#cd-done') && C.countdown?.endedText) $('#cd-done').textContent = C.countdown.endedText;

  function setFlipNum(el, val) {
    if (!el || el.textContent === val) return;
    el.textContent = val;
    if (reduceMotion) return;
    el.classList.remove('flip-num--pulse');
    void el.offsetWidth;
    el.classList.add('flip-num--pulse');
  }

  function updateCountdown() {
    const diff = Math.max(0, targetTime - Date.now());
    if (diff === 0) {
      if ($('#flip-row')) $('#flip-row').hidden = true;
      if ($('#cd-done')) $('#cd-done').hidden = false;
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    setFlipNum($('#cd-days'), String(d).padStart(2, '0'));
    setFlipNum($('#cd-hours'), String(h).padStart(2, '0'));
    setFlipNum($('#cd-mins'), String(m).padStart(2, '0'));
    setFlipNum($('#cd-secs'), String(s).padStart(2, '0'));
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ========================================================================
     8. VENUE DIRECTIONS (Transplanted from Jeffin & Sneha)
     ======================================================================== */
  const venueGrid = $('#venueGrid');
  function renderVenues() {
    if (!venueGrid || !Array.isArray(C.events)) return;

    const pinSvg = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="var(--gold)" stroke-width="1.6"><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.4"/></svg>';
    const cornersSvg = `
      <div class="venue-card__corners" aria-hidden="true">
        <svg class="venue-card__corner venue-card__corner--tl" viewBox="0 0 40 40"><path d="M38 2 L2 2 L2 38" fill="none" stroke="var(--gold)" stroke-width="1"/></svg>
        <svg class="venue-card__corner venue-card__corner--tr" viewBox="0 0 40 40"><path d="M2 2 L38 2 L38 38" fill="none" stroke="var(--gold)" stroke-width="1"/></svg>
        <svg class="venue-card__corner venue-card__corner--bl" viewBox="0 0 40 40"><path d="M38 38 L2 38 L2 2" fill="none" stroke="var(--gold)" stroke-width="1"/></svg>
        <svg class="venue-card__corner venue-card__corner--br" viewBox="0 0 40 40"><path d="M2 38 L38 38 L38 2" fill="none" stroke="var(--gold)" stroke-width="1"/></svg>
      </div>
    `;

    venueGrid.innerHTML = C.events.map((ev) => {
      const hasVenue = Boolean(ev.venue?.name);
      const title = hasVenue ? ev.venue.name : (ev.venuePendingText || 'Venue To Be Announced');
      const area = ev.venue?.area ? `<div class="venue__pin">${pinSvg}<p class="venue__address">${esc(ev.venue.area)}</p></div>` : '';
      const when = ev.date?.label
        ? `<p class="venue-card__when">${esc(ev.date.label)}${ev.time?.display ? ` · ${esc(ev.time.display)}` : (ev.timePendingText ? ` · ${esc(ev.timePendingText)}` : '')}</p>`
        : `<p class="venue-card__when">${esc(ev.pendingText || 'Details to be announced.')}</p>`;

      const btns = [];
      if (ev.directionsUrl || ev.mapUrl) {
        btns.push(`<a class="button button--outline" href="${esc(ev.directionsUrl || ev.mapUrl)}" target="_blank" rel="noopener">Get Directions</a>`);
      }

      const venuePhotoHTML = ev.venueImage
        ? `<div class="venue-card__photo"><img src="${esc(ev.venueImage)}" alt="${esc(ev.venueImageAlt || title)}" loading="lazy" decoding="async"></div>`
        : '';

      return `
        <article class="venue-card">
          ${cornersSvg}
          ${venuePhotoHTML}
          <div>
            <p class="venue-card__label">${esc(ev.ceremonyName)}</p>
            <h3 class="venue-card__title">${esc(title)}</h3>
          </div>
          ${area}
          <div class="divider-diamond" style="width:90px;margin:.2em auto;"><span></span><i></i><span></span></div>
          ${when}
          ${btns.length ? `<div class="venue__actions">${btns.join('')}</div>` : ''}
        </article>
      `;
    }).join('');

    // Show embedded map only when at least one valid embedMapUrl is configured
    const firstEmbed = C.events.find((ev) => ev.embedMapUrl);
    if (firstEmbed && $('#venueMapFrame') && $('#venueMapIframe')) {
      $('#venueMapIframe').src = firstEmbed.embedMapUrl;
      $('#venueMapFrame').hidden = false;
    }
  }
  renderVenues();

  /* ========================================================================
     9. RSVP (Transplanted from Jeffin & Sneha — Honest Endpoint Handling)
     ======================================================================== */
  (function initRSVP() {
    const form = $('#rsvpForm');
    const fieldset = $('#rsvpFieldset');
    const closedBanner = $('#rsvpClosed');
    const statusEl = $('#rsvpStatus');
    const togglesWrap = $('#rsvpEventToggles');
    const minusBtn = $('#rsvpMinus');
    const plusBtn = $('#rsvpPlus');
    const countEl = $('#rsvpCount');
    const nameEl = $('#rsvpName');
    const phoneEl = $('#rsvpPhone');
    const msgEl = $('#rsvpMessage');
    if (!form || !togglesWrap) return;

    const checkIcon = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 6 9 17l-5-5"/></svg>';
    const crossIcon = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 6 6 18M6 6l12 12"/></svg>';

    togglesWrap.innerHTML = (C.events || []).map((ev) => `
      <fieldset class="rsvp__attendance" data-event-rsvp="${esc(ev.id)}" style="margin-bottom:0.3rem;">
        <legend class="rsvp__attendance-legend">${esc(ev.ceremonyName)}</legend>
        <label class="rsvp__attend-btn is-selected">
          <input type="radio" name="att_${esc(ev.id)}" value="Joyfully Accepts" checked>
          <span class="rsvp__attend-icon">${checkIcon}</span>
          <span>Joyfully Accepts</span>
        </label>
        <label class="rsvp__attend-btn">
          <input type="radio" name="att_${esc(ev.id)}" value="Regretfully Declines">
          <span class="rsvp__attend-icon">${crossIcon}</span>
          <span>Regretfully Declines</span>
        </label>
      </fieldset>
    `).join('');

    togglesWrap.addEventListener('change', (e) => {
      const radio = e.target;
      if (radio.type !== 'radio') return;
      const group = radio.closest('.rsvp__attendance');
      if (!group) return;
      group.querySelectorAll('.rsvp__attend-btn').forEach((lbl) => {
        lbl.classList.toggle('is-selected', lbl.querySelector('input').checked);
      });
    });

    if (minusBtn && countEl) {
      minusBtn.addEventListener('click', () => {
        const v = parseInt(countEl.value, 10) || 1;
        if (v > 1) countEl.value = String(v - 1);
      });
    }
    if (plusBtn && countEl) {
      plusBtn.addEventListener('click', () => {
        const v = parseInt(countEl.value, 10) || 1;
        if (v < 10) countEl.value = String(v + 1);
      });
    }

    const endpoint = C.rsvpEndpoint;
    if (!endpoint) {
      if (fieldset) fieldset.disabled = true;
      if ($('#rsvpSubmit')) $('#rsvpSubmit').disabled = true;
      if (closedBanner) closedBanner.hidden = false;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!endpoint) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.className = 'rsvp__status bad';
          statusEl.textContent = 'RSVP submissions are currently disabled until the endpoint is configured.';
        }
        return;
      }

      const name = nameEl ? nameEl.value.trim() : '';
      const phone = phoneEl ? phoneEl.value.trim() : '';
      const digits = phone.replace(/\D/g, '');
      let valid = true;

      if (name.length < 2) {
        nameEl?.classList.add('is-error');
        valid = false;
      } else {
        nameEl?.classList.remove('is-error');
      }

      if (!/^[+\d][\d\s\-()+]*$/.test(phone) || digits.length < 7 || digits.length > 15) {
        phoneEl?.classList.add('is-error');
        valid = false;
      } else {
        phoneEl?.classList.remove('is-error');
      }

      if (!valid) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.className = 'rsvp__status bad';
          statusEl.textContent = 'Please provide your full name and a valid phone number.';
        }
        return;
      }

      const payload = {
        name,
        phone,
        guests: countEl ? countEl.value : '1',
        message: msgEl ? msgEl.value.trim() : '',
        submittedAt: new Date().toISOString(),
      };
      (C.events || []).forEach((ev) => {
        const checked = form.querySelector(`input[name="att_${ev.id}"]:checked`);
        payload[ev.id] = checked ? checked.value : 'Joyfully Accepts';
      });

      const submitBtn = $('#rsvpSubmit');
      const submitLabel = $('#rsvpSubmitLabel');
      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = 'Submitting…';

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      })
        .then((r) => r.json())
        .then((res) => {
          if (res && res.result === 'success') {
            form.reset();
            togglesWrap.querySelectorAll('.rsvp__attendance').forEach((grp) => {
              const btns = grp.querySelectorAll('.rsvp__attend-btn');
              btns.forEach((b, idx) => {
                b.classList.toggle('is-selected', idx === 0);
                b.querySelector('input').checked = idx === 0;
              });
            });
            if (countEl) countEl.value = '1';
            if (statusEl) {
              statusEl.hidden = false;
              statusEl.className = 'rsvp__status ok';
              statusEl.textContent = `Thank you, ${name.split(' ')[0]}! Your RSVP has been received.`;
            }
          } else {
            throw new Error('Invalid response');
          }
        })
        .catch(() => {
          if (statusEl) {
            statusEl.hidden = false;
            statusEl.className = 'rsvp__status bad';
            statusEl.textContent = 'Unable to send your RSVP right now. Please try again shortly.';
          }
        })
        .finally(() => {
          if (submitBtn) submitBtn.disabled = false;
          if (submitLabel) submitLabel.textContent = 'Submit RSVP';
        });
    });

    [nameEl, phoneEl].forEach((el) => {
      if (el) el.addEventListener('input', () => el.classList.remove('is-error'));
    });
  })();

  /* ========================================================================
     10. WISHES & BLESSINGS GUESTBOOK (Cloud Firestore)
     ======================================================================== */
  (function initGuestbook() {
    const gb = C.guestbook || {};
    const projectId = (gb.firestoreProjectId || '').trim();
    const collection = (gb.firestoreCollection || 'wishes').trim() || 'wishes';
    const wishesUrl = projectId
      ? `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/${encodeURIComponent(collection)}`
      : '';
    const initialCount = Number(gb.initialCount) || 6;
    const maxChars = Number(gb.maxChars) || 500;

    const bgEl = $('#guestbookBg');
    const eyebrowEl = $('#guestbookEyebrow');
    const subEl = $('#guestbookSub');
    const badgeEl = $('#guestbookCountBadge');
    const gridEl = $('#guestbookGrid');
    const emptyEl = $('#guestbookEmpty');
    const noticeEl = $('#guestbookNotice');
    const openWishBtn = $('#openWishModalBtn');
    const openAllBtn = $('#openAllWishesBtn');

    const wishModal = $('#wishFormModal');
    const allModal = $('#allWishesModal');
    const allListEl = $('#allWishesList');
    const wishForm = $('#wishForm');
    const wishNameEl = $('#wishName');
    const wishTextEl = $('#wishText');
    const wishCountEl = $('#wishCharCount');
    const wishSubmitBtn = $('#wishSubmitBtn');
    const wishSubmitLabel = $('#wishSubmitLabel');
    const wishStatusEl = $('#wishFormStatus');

    if (!gridEl || !badgeEl) return;

    if (bgEl && gb.background) bgEl.style.backgroundImage = `url('${gb.background}')`;
    if (eyebrowEl && gb.eyebrow) eyebrowEl.textContent = gb.eyebrow;
    if (subEl && gb.subtitle) subEl.textContent = gb.subtitle;
    if (wishNameEl) wishNameEl.maxLength = 60;
    if (wishTextEl) wishTextEl.maxLength = maxChars;

    let publishedWishes = [];
    let isSubmitting = false;
    let lastSubmittedKey = '';

    function sanitizeInput(str, limit) {
      return String(str || '')
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
        .replace(/[<>]/g, '')
        .trim()
        .slice(0, limit);
    }

    function createWishCardHTML(item) {
      return `
        <article class="guestbook__card">
          <span class="guestbook__quote-mark" aria-hidden="true">“</span>
          <p class="guestbook__text">${esc(item.wish)}</p>
          <p class="guestbook__author">${esc(item.name || 'Anonymous')}</p>
        </article>
      `;
    }

    function renderWishes(list) {
      publishedWishes = Array.isArray(list) ? list.filter((w) => w && w.wish) : [];
      const count = publishedWishes.length;
      badgeEl.textContent = `${count} ${count === 1 ? 'WISH' : 'WISHES'}`;

      if (!count) {
        gridEl.innerHTML = '';
        gridEl.hidden = true;
        if (emptyEl) emptyEl.hidden = false;
        if (openAllBtn) openAllBtn.hidden = true;
        return;
      }

      gridEl.hidden = false;
      if (emptyEl) emptyEl.hidden = true;
      gridEl.innerHTML = publishedWishes.slice(0, initialCount).map(createWishCardHTML).join('');

      if (openAllBtn) {
        openAllBtn.hidden = count <= initialCount;
      }
      if (allListEl) {
        allListEl.innerHTML = publishedWishes.map(createWishCardHTML).join('');
      }
    }

    async function loadWishes() {
      if (!wishesUrl) {
        renderWishes([]);
        if (noticeEl) {
          noticeEl.hidden = false;
          noticeEl.textContent = 'Firebase guestbook URL is pending configuration in js/config.js.';
        }
        return;
      }

      try {
        const res = await fetch(`${wishesUrl}?pageSize=200`, { method: 'GET' });
        if (!res.ok) throw new Error('Failed to load wishes');
        const raw = await res.json();
        const docs = raw && Array.isArray(raw.documents) ? raw.documents : [];
        const items = docs
          .map((doc) => {
            const f = doc.fields || {};
            const wish = f.wish && typeof f.wish.stringValue === 'string' ? f.wish.stringValue.trim() : '';
            const name = f.name && typeof f.name.stringValue === 'string' ? f.name.stringValue.trim() : '';
            const approved = f.approved && typeof f.approved.booleanValue === 'boolean' ? f.approved.booleanValue : true;
            const createdAt = f.createdAt ? Number(f.createdAt.integerValue || f.createdAt.doubleValue || 0) : 0;
            return { name: name || 'Anonymous', wish, approved, createdAt };
          })
          .filter((item) => item.wish && item.approved !== false)
          .sort((a, b) => b.createdAt - a.createdAt);
        renderWishes(items);
        if (noticeEl) noticeEl.hidden = true;
      } catch (_) {
        renderWishes([]);
        if (noticeEl) {
          noticeEl.hidden = false;
          noticeEl.textContent = 'Unable to load wishes right now. Please check back shortly.';
        }
      }
    }

    function openModal(modal) {
      if (!modal) return;
      modal.hidden = false;
      document.body.classList.add('locked');
    }

    function closeModal(modal) {
      if (!modal) return;
      modal.hidden = true;
      const anyOpen = [wishModal, allModal].some((m) => m && !m.hidden);
      if (!anyOpen && !(lightbox && lightbox.classList.contains('open'))) {
        document.body.classList.remove('locked');
      }
    }

    if (openWishBtn) {
      openWishBtn.addEventListener('click', () => {
        if (wishStatusEl) wishStatusEl.hidden = true;
        openModal(wishModal);
        if (wishTextEl) setTimeout(() => wishTextEl.focus(), 40);
      });
    }

    if (openAllBtn) {
      openAllBtn.addEventListener('click', () => openModal(allModal));
    }

    document.querySelectorAll('[data-close-gb-modal]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-close-gb-modal');
        closeModal(document.getElementById(id));
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (wishModal && !wishModal.hidden) closeModal(wishModal);
      if (allModal && !allModal.hidden) closeModal(allModal);
    });

    if (wishTextEl && wishCountEl) {
      wishTextEl.addEventListener('input', () => {
        const len = wishTextEl.value.length;
        wishCountEl.textContent = `${len} / ${maxChars}`;
      });
    }

    if (wishForm) {
      wishForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (isSubmitting) return;

        if (!wishesUrl) {
          if (wishStatusEl) {
            wishStatusEl.hidden = false;
            wishStatusEl.className = 'gb-form__status bad';
            wishStatusEl.textContent = 'Guestbook submissions are pending Firebase configuration.';
          }
          return;
        }

        const rawWish = wishTextEl ? wishTextEl.value : '';
        const rawName = wishNameEl ? wishNameEl.value : '';
        const cleanWish = sanitizeInput(rawWish, maxChars);
        const cleanName = sanitizeInput(rawName, 60);

        if (rawName.trim().length > 60) {
          if (wishNameEl) {
            wishNameEl.setAttribute('aria-invalid', 'true');
            wishNameEl.focus();
          }
          if (wishStatusEl) {
            wishStatusEl.hidden = false;
            wishStatusEl.className = 'gb-form__status bad';
            wishStatusEl.textContent = 'Your name must be 60 characters or fewer.';
          }
          return;
        }

        if (rawWish.length > maxChars) {
          if (wishTextEl) {
            wishTextEl.setAttribute('aria-invalid', 'true');
            wishTextEl.focus();
          }
          if (wishStatusEl) {
            wishStatusEl.hidden = false;
            wishStatusEl.className = 'gb-form__status bad';
            wishStatusEl.textContent = `Your wishes must be ${maxChars} characters or fewer.`;
          }
          return;
        }

        if (!cleanWish) {
          if (wishStatusEl) {
            wishStatusEl.hidden = false;
            wishStatusEl.className = 'gb-form__status bad';
            wishStatusEl.textContent = 'Please write your wishes before submitting.';
          }
          if (wishTextEl) {
            wishTextEl.setAttribute('aria-invalid', 'true');
            wishTextEl.focus();
          }
          return;
        }

        if (wishNameEl) wishNameEl.removeAttribute('aria-invalid');
        if (wishTextEl) wishTextEl.removeAttribute('aria-invalid');
        const dedupKey = `${cleanName}::${cleanWish}`;
        if (dedupKey === lastSubmittedKey) {
          if (wishStatusEl) {
            wishStatusEl.hidden = false;
            wishStatusEl.className = 'gb-form__status ok';
            wishStatusEl.textContent = 'Thank you for your beautiful wishes and blessings.';
          }
          return;
        }

        isSubmitting = true;
        if (wishSubmitBtn) wishSubmitBtn.disabled = true;
        if (wishSubmitLabel) wishSubmitLabel.textContent = 'Submitting…';
        if (wishStatusEl) wishStatusEl.hidden = true;

        try {
          const res = await fetch(wishesUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fields: {
                name: { stringValue: cleanName || 'Anonymous' },
                wish: { stringValue: cleanWish },
                approved: { booleanValue: true },
                createdAt: { integerValue: String(Date.now()) },
              },
            }),
          });
          if (!res.ok) throw new Error('Submission failed');
          const data = await res.json();
          if (data && data.name) {
            lastSubmittedKey = dedupKey;
            wishForm.reset();
            if (wishCountEl) wishCountEl.textContent = `0 / ${maxChars}`;
            if (wishStatusEl) {
              wishStatusEl.hidden = false;
              wishStatusEl.className = 'gb-form__status ok';
              wishStatusEl.textContent = 'Thank you for your beautiful wishes and blessings.';
            }
            loadWishes();
          } else {
            throw new Error('Submission failed');
          }
        } catch (_) {
          if (wishStatusEl) {
            wishStatusEl.hidden = false;
            wishStatusEl.className = 'gb-form__status bad';
            wishStatusEl.textContent = 'Unable to send your wishes right now. Please try again shortly.';
          }
        } finally {
          isSubmitting = false;
          if (wishSubmitBtn) wishSubmitBtn.disabled = false;
          if (wishSubmitLabel) wishSubmitLabel.textContent = 'Submit Wishes';
        }
      });
    }

    [wishNameEl, wishTextEl].forEach((input) => {
      if (input) {
        input.addEventListener('input', () => input.removeAttribute('aria-invalid'));
      }
    });

    loadWishes();
  })();

  /* ========================================================================
     10. AMBIENT DECOR & GSAP / LENIS SCROLL ANIMATIONS (Jishnu & Vibha)
     ======================================================================== */
  // Hero name character splitting
  function splitHeroNames() {
    document.querySelectorAll('#hero-names .name-part').forEach((part) => {
      const text = part.textContent;
      part.innerHTML = text.split('').map((ch) => `<span class="char">${ch === ' ' ? '&nbsp;' : esc(ch)}</span>`).join('');
    });
  }
  splitHeroNames();

  // Ambient cursor glow + parallax (fine pointers only)
  const glow = $('#cursor-glow');
  const parallaxLayers = document.querySelectorAll('.bg-layer');
  const hasFinePointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (hasFinePointer && hasGSAP && glow && !reduceMotion) {
    let rafPending = false;
    let mouseX = 0, mouseY = 0;
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        gsap.to(glow, { x: mouseX, y: mouseY, duration: 0.8, ease: 'power2.out', overwrite: 'auto' });
        const dx = (mouseX / window.innerWidth - 0.5) * 18;
        const dy = (mouseY / window.innerHeight - 0.5) * 18;
        parallaxLayers.forEach((l) => gsap.to(l, { x: dx, y: dy, duration: 1.4, ease: 'power2.out', overwrite: 'auto' }));
      });
    }, { passive: true });
  }

  // Petals, sparkles & footer lanterns
  if (!reduceMotion) {
    const petalField = $('#petal-field');
    if (petalField) {
      const petalChars = ['✿', '❀', '✦'];
      const petalCount = isMobile ? 3 : 6;
      for (let i = 0; i < petalCount; i++) {
        const p = document.createElement('div');
        p.className = 'petal';
        p.textContent = petalChars[i % petalChars.length];
        p.style.left = `${Math.random() * 100}vw`;
        p.style.setProperty('--drift', `${Math.random() * 120 - 60}px`);
        p.style.animationDuration = `${20 + Math.random() * 14}s`;
        p.style.animationDelay = `${Math.random() * 18}s`;
        p.style.fontSize = `${10 + Math.random() * 6}px`;
        petalField.appendChild(p);
      }
    }

    const particleField = $('#particles');
    if (particleField) {
      const sparkCount = isMobile ? 5 : 10;
      for (let i = 0; i < sparkCount; i++) {
        const s = document.createElement('div');
        s.className = 'spark';
        s.style.left = `${Math.random() * 100}vw`;
        s.style.top = `${Math.random() * 100}vh`;
        s.style.animationDelay = `${Math.random() * 4}s`;
        particleField.appendChild(s);
      }
    }

    const lanternField = $('#lantern-field');
    if (lanternField) {
      const lanternIcons = ['🏮', '✨'];
      const lanternCount = isMobile ? 5 : 8;
      for (let i = 0; i < lanternCount; i++) {
        const l = document.createElement('div');
        l.className = 'lantern';
        l.textContent = lanternIcons[i % 2];
        l.style.left = `${8 + Math.random() * 84}%`;
        l.style.top = `${10 + Math.random() * 70}%`;
        l.style.animationDelay = `${Math.random() * 6}s`;
        l.style.animationDuration = `${7 + Math.random() * 4}s`;
        lanternField.appendChild(l);
      }
    }
  }

  // Lenis + GSAP ScrollTrigger
  let lenisInstance = null;
  if (hasGSAP && hasScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    if (hasLenis && !reduceMotion) {
      lenisInstance = new Lenis({ lerp: 0.14, smoothWheel: true, syncTouch: false });
      lenisInstance.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenisInstance.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
  }

  // Footer Back-to-Top & Share actions
  const footerTopBtn = $('#footer-top-btn');
  if (footerTopBtn) {
    footerTopBtn.addEventListener('click', () => {
      if (lenisInstance) lenisInstance.scrollTo(0, { duration: 1.5 });
      else window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }
  const footerShareBtn = $('#footer-share-btn');
  if (footerShareBtn) {
    footerShareBtn.addEventListener('click', () => {
      const shareData = {
        title: C.title || 'Anand & Sharon | Wedding Invitation',
        text: C.couple?.tagline || 'Two hearts. Two traditions. One forever.',
        url: window.location.href
      };
      if (navigator.share) {
        navigator.share(shareData).catch(() => {});
      } else if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(window.location.href)
          .then(() => showToast('Invitation link copied'))
          .catch(() => showToast('Copy the URL from your browser bar'));
      } else {
        showToast('Copy the URL from your browser bar');
      }
    });
  }

  function initScrollAnimations() {
    if (!hasGSAP || reduceMotion) {
      document.querySelectorAll('#hero .char').forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    gsap.to('#hero .char', {
      opacity: 1,
      y: 0,
      rotate: 0,
      duration: 1,
      ease: 'back.out(1.7)',
      stagger: 0.045,
      delay: 0.15
    });
    gsap.from('.monogram, .hero-sub, .hero-tagline', {
      opacity: 0,
      y: 20,
      duration: 1,
      stagger: 0.15,
      delay: 0.1
    });

    if (hasScrollTrigger) {
      gsap.from('.event-chapter', {
        opacity: 0,
        y: 60,
        duration: 0.9,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#event-grid', start: 'top 85%', once: true }
      });

      gsap.to('#hero .bg-content, #hero .scroll-cue', {
        opacity: 0.18,
        filter: 'blur(3px)',
        scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 }
      });

      ScrollTrigger.refresh();
    }
  }

  /* ========================================================================
     11. MUSIC PLAYER (Enabled only when SITE_CONFIG.music is configured)
     ======================================================================== */
  const playerBtn = $('#player');
  const bgMusic = $('#bg-music');
  const iconPlay = $('#icon-play');
  const iconPause = $('#icon-pause');
  let playing = false;
  let userInteracted = false;

  if (C.music?.src && playerBtn && bgMusic) {
    console.log('Initializing music player with:', C.music.src);
    
    // Set iOS-specific attributes for better mobile compatibility
    bgMusic.setAttribute('playsinline', '');
    bgMusic.setAttribute('webkit-playsinline', '');
    
    // Set the configured audio/video-container source directly
    bgMusic.src = C.music.src;
    bgMusic.volume = C.music.volume != null ? C.music.volume : 0.45;
    bgMusic.preload = 'auto'; // Load full audio for immediate playback
    playerBtn.hidden = false;

    // Start loading audio immediately
    bgMusic.load();
    
    // Try to auto-play as soon as possible (will be blocked on mobile until interaction)
    setTimeout(() => {
      if (!playing) {
        const playPromise = bgMusic.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            playing = true;
            playerBtn.classList.add('playing');
            if (iconPlay) iconPlay.style.display = 'none';
            if (iconPause) iconPause.style.display = 'block';
            console.log('Music auto-started on page load');
          }).catch(() => {
            // Expected to fail on mobile - will try again when gate opens
            console.log('Auto-play blocked, will retry when gate opens');
          });
        }
      }
    }, 500);

    // Detect user interaction to unlock audio on mobile
    const unlockAudio = () => {
      if (userInteracted) return;
      userInteracted = true;
      // Try to play music on first interaction if not already playing
      if (!playing) {
        const playPromise = bgMusic.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            playing = true;
            playerBtn.classList.add('playing');
            if (iconPlay) iconPlay.style.display = 'none';
            if (iconPause) iconPause.style.display = 'block';
          }).catch(() => {});
        }
      }
    };
    
    document.addEventListener('touchstart', unlockAudio, { once: true, passive: true });
    document.addEventListener('click', unlockAudio, { once: true, passive: true });

    playerBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      if (!playing) {
        // Ensure audio is loaded
        if (bgMusic.readyState < 2) {
          console.log('Audio not ready, loading...');
          bgMusic.load();
        }
        
        // Reset and try to play
        const playPromise = bgMusic.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            playing = true;
            playerBtn.classList.add('playing');
            playerBtn.style.animation = 'pulseplayer 2.4s ease-in-out infinite';
            if (iconPlay) iconPlay.style.display = 'none';
            if (iconPause) iconPause.style.display = 'block';
            console.log('Music playing successfully');
          }).catch((error) => {
            console.error('Failed to play music:', error);
            // Try reloading and playing again
            bgMusic.load();
            setTimeout(() => {
              bgMusic.play().then(() => {
                playing = true;
                playerBtn.classList.add('playing');
                if (iconPlay) iconPlay.style.display = 'none';
                if (iconPause) iconPause.style.display = 'block';
              }).catch(err => {
                alert('Unable to play music: ' + err.message);
              });
            }, 500);
          });
        }
      } else {
        bgMusic.pause();
        playing = false;
        playerBtn.classList.remove('playing');
        playerBtn.style.animation = '';
        if (iconPlay) iconPlay.style.display = 'block';
        if (iconPause) iconPause.style.display = 'none';
      }
    });

    bgMusic.addEventListener('play', () => {
      playing = true;
      playerBtn.classList.add('playing');
      if (iconPlay) iconPlay.style.display = 'none';
      if (iconPause) iconPause.style.display = 'block';
    });
    
    bgMusic.addEventListener('pause', () => {
      playing = false;
      playerBtn.classList.remove('playing');
      if (iconPlay) iconPlay.style.display = 'block';
      if (iconPause) iconPause.style.display = 'none';
    });
    
    bgMusic.addEventListener('ended', () => {
      playing = false;
      playerBtn.classList.remove('playing');
      if (iconPlay) iconPlay.style.display = 'block';
      if (iconPause) iconPause.style.display = 'none';
    });
    
    bgMusic.addEventListener('error', (e) => {
      const source = bgMusic.currentSrc || bgMusic.src;
      const errorCode = bgMusic.error ? bgMusic.error.code : 'unknown';
      const errorMsg = bgMusic.error ? bgMusic.error.message : 'unknown error';
      console.error('Background music error:', {
        source,
        errorCode,
        errorMsg,
        readyState: bgMusic.readyState,
        networkState: bgMusic.networkState
      });
      // Try loading on next interaction
      userInteracted = false;
    });
    
    // Initial load attempt
    bgMusic.load();
  }

  function tryStartMusicOnOpen() {
    if (!C.music?.src || !bgMusic) return;
    
    // Force play attempt when gate opens (user interaction)
    // Reset if it was playing before
    if (playing) return;
    
    console.log('Attempting to start music from gate opening...');
    
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        playing = true;
        if (playerBtn) playerBtn.classList.add('playing');
        if (iconPlay) iconPlay.style.display = 'none';
        if (iconPause) iconPause.style.display = 'block';
        console.log('Music started successfully!');
      }).catch((error) => {
        // Silent fail - user can still click the button to play
        console.log('Music autoplay blocked:', error.message);
        // Show the player button more prominently if autoplay failed
        if (playerBtn) {
          playerBtn.style.animation = 'pulseplayer 2s ease-in-out infinite';
        }
      });
    }
  }

  /* ========================================================================
     12. TOAST HELPER
     ======================================================================== */
  const toastEl = $('#copy-toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }
})();
