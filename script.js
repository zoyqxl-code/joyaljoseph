/* ========================================
   JOYAL JOSEPH — PORTFOLIO SCRIPTS
   Scroll animations, filters, interactions
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ===== LOADER =====
  // Hide quickly after DOM is ready so slow external scripts/embeds never block opening
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 250);
  }

  // ===== NAVBAR SCROLL EFFECT =====
  const navbar = document.getElementById('navbar');
  const hireMeBtn = document.getElementById('hireMeBtn');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Navbar background
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Hire Me button
    if (currentScroll > 500) {
      hireMeBtn.classList.add('visible');
    } else {
      hireMeBtn.classList.remove('visible');
    }

    lastScroll = currentScroll;
  }, { passive: true });

  // ===== MOBILE MENU =====
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ===== FILTER TABS =====
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectCards = document.querySelectorAll('.project-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;

      projectCards.forEach(card => {
        const categories = card.dataset.category || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ===== SCROLL-TRIGGERED ANIMATIONS (Custom AOS) =====
  const animatedElements = document.querySelectorAll('[data-aos]');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  };

  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.aosDelay || 0;
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, parseInt(delay));
        animationObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => animationObserver.observe(el));

  // ===== SKILL BAR ANIMATION =====
  const skillChips = document.querySelectorAll('.skill-chip');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  skillChips.forEach(chip => skillObserver.observe(chip));

  // ===== COUNTER ANIMATION =====
  const statNumbers = document.querySelectorAll('.stat-number');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const countTo = parseInt(target.dataset.count);
        let current = 0;
        const increment = countTo / 40;
        const duration = 1500;
        const stepTime = duration / 40;

        const counter = setInterval(() => {
          current += increment;
          if (current >= countTo) {
            target.textContent = countTo;
            clearInterval(counter);
          } else {
            target.textContent = Math.floor(current);
          }
        }, stepTime);

        counterObserver.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(num => counterObserver.observe(num));

  // ===== HERO VIDEO UNMUTE =====
  const heroVideoUnmute = document.getElementById('heroVideoUnmute');
  const heroVideoWrapper = document.getElementById('heroVideoWrapper');

  if (heroVideoUnmute && heroVideoWrapper) {
    heroVideoUnmute.addEventListener('click', () => {
      const iframe = heroVideoWrapper.querySelector('iframe');
      if (iframe) {
        // Open video in new tab for full experience with sound
        window.open('https://youtube.com/shorts/eTeef27jm9w', '_blank');
      }
    });
  }

  // ===== CONTACT FORM =====
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.innerHTML = `
        <span>Sending...</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v6l4 2"/>
        </svg>
      `;
      submitBtn.disabled = true;

      // Simulate sending (replace with actual form handling)
      setTimeout(() => {
        submitBtn.innerHTML = `
          <span>Message Sent! ✓</span>
        `;
        submitBtn.style.background = 'var(--success)';

        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
          submitBtn.style.background = '';
          contactForm.reset();
        }, 2500);
      }, 1500);
    });
  }

  // ===== DEFERRED HERO VIDEO =====
  const heroIframe = document.querySelector('#heroVideoFrame iframe[data-src]');
  if (heroIframe) {
    setTimeout(() => {
      if (!heroIframe.src) {
        heroIframe.addEventListener('load', () => {
          heroIframe.classList.add('loaded');
        }, { once: true });
        heroIframe.src = heroIframe.dataset.src;
      }
    }, 50);
  }

  // ===== YOUTUBE FACADES (AUTOPLAY MUTED + CLICK TO UNMUTE & PAUSE OTHERS) =====
  let ytPreconnected = false;
  const warmYouTube = () => {
    if (ytPreconnected) return;
    ytPreconnected = true;
    ['https://www.youtube.com', 'https://s.ytimg.com', 'https://www.google.com'].forEach(origin => {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = origin;
      document.head.appendChild(link);
    });
  };

  // Load official YouTube IFrame API once
  let ytApiReady = Boolean(window.YT && window.YT.Player);
  const ytApiCallbacks = [];
  if (!ytApiReady) {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      ytApiReady = true;
      while (ytApiCallbacks.length) {
        const cb = ytApiCallbacks.shift();
        cb();
      }
    };
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    document.head.appendChild(tag);
  }

  const whenYTApiReady = (cb) => {
    if (ytApiReady || (window.YT && window.YT.Player)) {
      ytApiReady = true;
      cb();
    } else {
      ytApiCallbacks.push(cb);
    }
  };

  const activePlayers = new Set();
  const pauseOtherPlayers = (exceptPlayer) => {
    activePlayers.forEach(player => {
      if (player !== exceptPlayer && typeof player.pauseVideo === 'function') {
        try {
          player.pauseVideo();
        } catch (_) {}
      }
    });
  };

  const isMobile = window.innerWidth <= 768 || navigator.maxTouchPoints > 0;
  const facades = document.querySelectorAll('.yt-facade[data-video-id]');
  const loadQueue = [];
  let isLoadingVideo = false;

  const processQueue = () => {
    if (isLoadingVideo || loadQueue.length === 0) return;
    const { facade, muted } = loadQueue.shift();
    if (facade.dataset.loaded === '1') {
      processQueue();
      return;
    }

    isLoadingVideo = true;
    facade.dataset.loaded = '1';
    warmYouTube();
    facade.classList.add('loading');

    const videoId = facade.dataset.videoId;
    const start = facade.dataset.start ? parseInt(facade.dataset.start, 10) : undefined;

    whenYTApiReady(() => {
      const playerMount = document.createElement('div');
      facade.appendChild(playerMount);

      const unmutePill = document.createElement('button');
      unmutePill.type = 'button';
      unmutePill.className = 'yt-unmute-pill hidden';
      unmutePill.innerHTML = '🔇 <span>Tap for sound</span>';
      facade.appendChild(unmutePill);

      let settled = false;
      const settleQueue = () => {
        if (settled) return;
        settled = true;
        isLoadingVideo = false;
        processQueue();
      };

      // Safety fallback so queue never jams if YouTube API fails to respond
      const queueTimer = setTimeout(settleQueue, 4000);

      const playerVars = {
        autoplay: 1,
        mute: muted ? 1 : 0,
        controls: 1,
        rel: 0,
        playsinline: 1,
        origin: window.location.origin
      };
      if (isMobile && muted) playerVars.vq = 'small';
      if (start) playerVars.start = start;

      const player = new window.YT.Player(playerMount, {
        videoId,
        playerVars,
        events: {
          onReady: (event) => {
            clearTimeout(queueTimer);
            const iframe = event.target.getIframe();
            if (iframe) {
              iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
              iframe.referrerPolicy = 'strict-origin-when-cross-origin';
              iframe.classList.add('loaded');
            }
            facade.classList.remove('loading');
            facade.querySelectorAll('.yt-play-btn').forEach(el => el.remove());

            if (muted) {
              if (isMobile && typeof event.target.setPlaybackQuality === 'function') {
                try { event.target.setPlaybackQuality('small'); } catch (_) {}
              }
              event.target.mute();
              event.target.playVideo();
              unmutePill.classList.remove('hidden');
            } else {
              pauseOtherPlayers(event.target);
              if (typeof event.target.setPlaybackQuality === 'function') {
                try { event.target.setPlaybackQuality('default'); } catch (_) {}
              }
              event.target.unMute();
              event.target.setVolume(100);
              event.target.playVideo();
            }

            settleQueue();
          },
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              if (!event.target.isMuted()) {
                unmutePill.classList.add('hidden');
                pauseOtherPlayers(event.target);
                if (typeof event.target.setPlaybackQuality === 'function') {
                  try { event.target.setPlaybackQuality('default'); } catch (_) {}
                }
              }
            }
          },
          onError: () => {
            clearTimeout(queueTimer);
            facade.classList.remove('loading');
            settleQueue();
          }
        }
      });

      activePlayers.add(player);

      unmutePill.addEventListener('click', (e) => {
        e.stopPropagation();
        pauseOtherPlayers(player);
        try {
          if (typeof player.setPlaybackQuality === 'function') {
            player.setPlaybackQuality('default');
          }
          player.unMute();
          player.setVolume(100);
          player.playVideo();
        } catch (_) {}
        unmutePill.classList.add('hidden');
      });
    });
  };

  const enqueueFacade = (facade, muted = true, prioritize = false) => {
    if (facade.dataset.loaded === '1' || facade.dataset.queued === '1') return;
    facade.dataset.queued = '1';
    if (prioritize) {
      loadQueue.unshift({ facade, muted });
    } else {
      loadQueue.push({ facade, muted });
    }
    processQueue();
  };

  const facadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        enqueueFacade(entry.target, true, false);
        facadeObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px', threshold: 0.55 });

  facades.forEach(facade => {
    const videoId = facade.dataset.videoId;
    const title = facade.dataset.title || 'YouTube video';
    const start = facade.dataset.start;

    const thumb = document.createElement('img');
    thumb.className = 'yt-facade-thumb';
    thumb.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
    thumb.alt = title;
    thumb.loading = 'lazy';

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'yt-play-btn';
    playBtn.setAttribute('aria-label', `Play ${title}`);
    playBtn.innerHTML = `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;

    const extLink = document.createElement('a');
    extLink.className = 'yt-external-link';
    extLink.href = `https://www.youtube.com/watch?v=${videoId}${start ? `&t=${start}s` : ''}`;
    extLink.target = '_blank';
    extLink.rel = 'noopener noreferrer';
    extLink.textContent = 'YouTube ↗';
    extLink.setAttribute('aria-label', `Watch ${title} on YouTube`);
    extLink.addEventListener('click', (e) => e.stopPropagation());

    facade.appendChild(thumb);
    facade.appendChild(playBtn);
    facade.appendChild(extLink);

    facade.addEventListener('pointerenter', warmYouTube, { once: true, passive: true });
    facade.addEventListener('touchstart', warmYouTube, { once: true, passive: true });

    facade.addEventListener('click', () => {
      facadeObserver.unobserve(facade);
      enqueueFacade(facade, false, true);
    }, { once: true });

    facadeObserver.observe(facade);
  });

  // ===== PARALLAX SUBTLE EFFECT ON HERO =====
  const heroSection = document.getElementById('hero');

  if (window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      if (scrolled < window.innerHeight) {
        const heroContent = document.querySelector('.hero-content');
        const heroVideo = document.querySelector('.hero-video-area');
        if (heroContent) {
          heroContent.style.transform = `translateY(${scrolled * 0.15}px)`;
          heroContent.style.opacity = 1 - (scrolled / (window.innerHeight * 0.8));
        }
        if (heroVideo) {
          heroVideo.style.transform = `translateY(${scrolled * 0.1}px)`;
          heroVideo.style.opacity = 1 - (scrolled / (window.innerHeight * 0.9));
        }
      }
    }, { passive: true });
  }

  // ===== ACTIVE NAV LINK BASED ON SCROLL =====
  const sections = document.querySelectorAll('.section[id]');
  const navLinks = document.querySelectorAll('.nav-link:not(.nav-link-cta)');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { rootMargin: '-50% 0px -50% 0px' });

  sections.forEach(section => sectionObserver.observe(section));

  // ===== CURSOR GLOW EFFECT (DESKTOP ONLY) =====
  if (window.innerWidth > 1024) {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed;
      width: 400px;
      height: 400px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(139, 92, 246, 0.06) 0%, transparent 70%);
      pointer-events: none;
      z-index: 0;
      transform: translate(-50%, -50%);
      transition: transform 0.1s ease;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }
});
