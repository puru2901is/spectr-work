import { animate, inView, scroll } from 'motion';

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Curved-arc continuous hero carousel (inspired by systrastudios.de's arched project fan).
 * Time-based GPU transform loop with smooth mouse hover pause, directional touch swipe, and inertia.
 */
export function initArcCarousel() {
  const stage = document.querySelector<HTMLElement>('[data-arc-carousel]');
  if (!stage) return;

  const cards = Array.from(stage.querySelectorAll<HTMLElement>('[data-arc-card]'));
  if (!cards.length) return;

  if (reducedMotion()) {
    return;
  }

  let gap = 24;
  let cardWidth = 340;
  let spacing = cardWidth + gap;
  let totalWidth = spacing * cards.length;
  let offset = 0;
  let baseSpeedPxPerSec = 38;
  let targetSpeed = baseSpeedPxPerSec;
  let currentSpeed = baseSpeedPxPerSec;
  let flickVelocity = 0;
  let isMouseDragging = false;
  let touchDirection: 'none' | 'x' | 'y' = 'none';
  let dragMoved = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartOffset = 0;
  let lastTouchX = 0;
  let lastTouchTime = 0;
  let hoveredIndex = -1;
  let rafId = 0;
  let lastFrameTime = 0;

  const measure = () => {
    const vw = stage.clientWidth || window.innerWidth;
    const isMobile = vw < 640;
    gap = isMobile ? 16 : 24;
    cardWidth = isMobile ? Math.min(264, Math.max(220, vw - 72)) : vw < 1024 ? 320 : 370;
    baseSpeedPxPerSec = isMobile ? 44 : 38;
    if (hoveredIndex === -1) {
      targetSpeed = baseSpeedPxPerSec;
    }
    spacing = cardWidth + gap;
    totalWidth = spacing * cards.length;
    cards.forEach((card) => {
      card.style.width = `${cardWidth}px`;
    });
  };

  const layout = () => {
    const stageW = stage.clientWidth || window.innerWidth || 1200;
    const isMobile = stageW < 640;
    const halfStage = stageW / 2;
    const halfTotal = totalWidth / 2;
    const arcBasis = isMobile ? Math.max(halfStage, 195) : Math.max(halfStage, 420);
    const arcStrength = isMobile ? 44 : 88;
    const maxRotate = isMobile ? 8.5 : 11;

    cards.forEach((card, i) => {
      let x = (i * spacing - offset) % totalWidth;
      if (x < -halfTotal) x += totalWidth;
      if (x > halfTotal) x -= totalWidth;

      const norm = x / arcBasis;
      const arcY = norm * norm * arcStrength;
      const rot = norm * maxRotate;
      const isHovered = i === hoveredIndex;
      const liftY = isHovered ? -14 : 0;
      const scale = isHovered ? 1.03 : 1;

      card.style.transform = `translate3d(${x - cardWidth / 2}px, ${arcY + liftY}px, 0) rotate(${rot}deg) scale(${scale})`;
      card.style.zIndex = String(isHovered ? 30 : 20 - Math.min(15, Math.round(Math.abs(norm) * 8)));
    });
  };

  const tick = (now: number) => {
    const dt = lastFrameTime ? Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000)) : 1 / 60;
    lastFrameTime = now;

    if (!isMouseDragging && touchDirection !== 'x') {
      if (Math.abs(flickVelocity) > 4) {
        offset = (offset + flickVelocity * dt + totalWidth * 4) % totalWidth;
        flickVelocity *= Math.pow(0.08, dt);
      } else {
        flickVelocity = 0;
        currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, dt * 4.5);
        offset = (offset + currentSpeed * dt + totalWidth * 4) % totalWidth;
      }
    }
    layout();
    rafId = requestAnimationFrame(tick);
  };

  cards.forEach((card, idx) => {
    card.addEventListener('dragstart', (e) => e.preventDefault());
    card.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      hoveredIndex = idx;
      targetSpeed = 0;
    });
    card.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      hoveredIndex = -1;
      targetSpeed = baseSpeedPxPerSec;
    });
  });

  const endMouseDrag = () => {
    if (!isMouseDragging) return;
    isMouseDragging = false;
    stage.style.cursor = 'grab';
    if (dragMoved) {
      setTimeout(() => {
        dragMoved = false;
      }, 0);
    }
  };

  stage.addEventListener('dragstart', (e) => e.preventDefault());

  // Desktop mouse drag
  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    isMouseDragging = true;
    dragMoved = false;
    flickVelocity = 0;
    dragStartX = e.clientX;
    dragStartOffset = offset;
    stage.style.cursor = 'grabbing';
  });

  window.addEventListener('pointermove', (e) => {
    if (!isMouseDragging || e.pointerType !== 'mouse') return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 6) {
      dragMoved = true;
    }
    offset = (dragStartOffset - dx + totalWidth * 4) % totalWidth;
  });

  window.addEventListener('pointerup', endMouseDrag);
  window.addEventListener('pointercancel', endMouseDrag);

  // Mobile touch swipe with directional lock (keeps vertical scroll native, horizontal swipe smooth)
  stage.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      touchDirection = 'none';
      dragMoved = false;
      flickVelocity = 0;
      dragStartX = t.clientX;
      dragStartY = t.clientY;
      dragStartOffset = offset;
      lastTouchX = t.clientX;
      lastTouchTime = performance.now();
    },
    { passive: true },
  );

  stage.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - dragStartX;
      const dy = t.clientY - dragStartY;

      if (touchDirection === 'none') {
        if (Math.abs(dx) > 6 && Math.abs(dx) >= Math.abs(dy)) {
          touchDirection = 'x';
          dragMoved = true;
        } else if (Math.abs(dy) > 6) {
          touchDirection = 'y';
        }
      }

      if (touchDirection === 'x') {
        e.preventDefault();
        const now = performance.now();
        const elapsed = Math.max(8, now - lastTouchTime);
        flickVelocity = ((lastTouchX - t.clientX) / elapsed) * 1000;
        lastTouchX = t.clientX;
        lastTouchTime = now;
        offset = (dragStartOffset - dx + totalWidth * 4) % totalWidth;
      }
    },
    { passive: false },
  );

  const endTouch = () => {
    if (touchDirection === 'x') {
      flickVelocity = Math.max(-900, Math.min(900, flickVelocity));
      setTimeout(() => {
        dragMoved = false;
      }, 0);
    }
    touchDirection = 'none';
  };

  stage.addEventListener('touchend', endTouch, { passive: true });
  stage.addEventListener('touchcancel', endTouch, { passive: true });

  cards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (dragMoved) {
        e.preventDefault();
      }
    });
  });

  const handleResize = () => {
    measure();
    layout();
  };

  window.addEventListener('resize', handleResize);
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(handleResize);
    ro.observe(stage);
  }

  measure();
  layout();

  rafId = requestAnimationFrame(tick);

  // Pause RAF cleanly if tab is hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
      lastFrameTime = 0;
    } else if (!document.hidden && !rafId) {
      lastFrameTime = 0;
      rafId = requestAnimationFrame(tick);
    }
  });
}

/**
 * Scroll-illuminated editorial manifesto quote:
 * words progressively brighten from soft gray to deep #171717 as you scroll.
 */
export function initScrollQuote() {
  const container = document.querySelector<HTMLElement>('[data-scroll-quote]');
  if (!container) return;

  const words = Array.from(container.querySelectorAll<HTMLElement>('.quote-word'));
  if (!words.length) return;

  if (reducedMotion()) {
    words.forEach((w) => {
      w.style.opacity = '1';
    });
    return;
  }

  scroll(
    (progress: number) => {
      const total = words.length;
      words.forEach((word, i) => {
        const start = (i / total) * 0.72;
        const end = start + 0.22;
        const t = Math.max(0, Math.min(1, (progress - start) / (end - start)));
        word.style.opacity = String(0.24 + t * 0.76);
      });
    },
    {
      target: container,
      offset: ['start 0.85', 'end 0.42'],
    },
  );
}

/**
 * Asymmetric Services Bento:
 * Hovering or clicking any service card crossfades the sticky full-bleed studio visual on the left
 * and expands the card's deliverables cleanly.
 */
export function initServicesShowcase() {
  const root = document.querySelector<HTMLElement>('[data-services-showcase]');
  if (!root) return;

  const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-service-card]'));
  const visuals = Array.from(root.querySelectorAll<HTMLElement>('[data-service-visual]'));
  const captionEl = root.querySelector<HTMLElement>('[data-service-caption]');

  const activate = (id: string) => {
    cards.forEach((c) => {
      const active = c.dataset.serviceCard === id;
      c.dataset.active = String(active);
      c.setAttribute('aria-expanded', String(active));
    });
    visuals.forEach((v) => {
      const active = v.dataset.serviceVisual === id;
      v.dataset.active = String(active);
    });
    const matched = cards.find((c) => c.dataset.serviceCard === id);
    if (captionEl && matched?.dataset.caption) {
      captionEl.textContent = matched.dataset.caption;
    }
  };

  cards.forEach((card) => {
    const id = card.dataset.serviceCard;
    if (!id) return;
    card.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') activate(id);
    });
    card.addEventListener('click', () => activate(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate(id);
      }
    });
  });
}

/**
 * Tabbed FAQ with animated sliding pill indicator + smooth accordions.
 */
export function initFaqTabs() {
  const root = document.querySelector<HTMLElement>('[data-faq-root]');
  if (!root) return;

  const tabBar = root.querySelector<HTMLElement>('[data-faq-tabs]');
  const indicator = root.querySelector<HTMLElement>('[data-tab-indicator]');
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-faq-tab]'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-faq-panel]'));

  const moveIndicator = (activeTab: HTMLElement) => {
    if (!indicator || !tabBar) return;
    indicator.style.width = `${activeTab.offsetWidth}px`;
    indicator.style.transform = `translateX(${activeTab.offsetLeft}px)`;
  };

  const selectTab = (id: string) => {
    let activeBtn: HTMLElement | null = null;
    tabs.forEach((tab) => {
      const active = tab.dataset.faqTab === id;
      tab.dataset.active = String(active);
      tab.setAttribute('aria-selected', String(active));
      if (active) activeBtn = tab;
    });
    panels.forEach((panel) => {
      const active = panel.dataset.faqPanel === id;
      panel.hidden = !active;
      if (active && !reducedMotion()) {
        animate(panel, { opacity: [0, 1], transform: ['translateY(8px)', 'translateY(0px)'] }, { duration: 0.32, ease: [0.22, 1, 0.36, 1] });
      }
    });
    if (activeBtn) moveIndicator(activeBtn);
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.dataset.faqTab) selectTab(tab.dataset.faqTab);
    });
  });

  // Accordion triggers
  const triggers = root.querySelectorAll<HTMLButtonElement>('[data-accordion-trigger]');
  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest<HTMLElement>('[data-accordion-item]');
      if (!item) return;
      const isOpen = item.dataset.open === 'true';
      // Close siblings in same panel for clean single-open rhythm
      const panel = item.closest('[data-faq-panel]');
      panel?.querySelectorAll<HTMLElement>('[data-accordion-item]').forEach((sib) => {
        sib.dataset.open = 'false';
        sib.querySelector('[data-accordion-trigger]')?.setAttribute('aria-expanded', 'false');
      });
      item.dataset.open = String(!isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  const initial = tabs.find((t) => t.dataset.active === 'true') || tabs[0];
  if (initial) {
    requestAnimationFrame(() => moveIndicator(initial));
    window.addEventListener('resize', () => {
      const current = tabs.find((t) => t.dataset.active === 'true');
      if (current) moveIndicator(current);
    });
  }
}

/**
 * Subtle viewport reveal for sections and work cards.
 */
export function initScrollReveals() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!els.length) return;
  if (reducedMotion()) {
    els.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  els.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(22px)';
    inView(
      el,
      () => {
        animate(
          el,
          { opacity: [0, 1], transform: ['translateY(22px)', 'translateY(0px)'] },
          { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
        );
      },
      { amount: 0.14 },
    );
  });
}

/**
 * Copy-to-clipboard button helper (for hello@spectr.work).
 */
export function initCopyButtons() {
  document.querySelectorAll<HTMLElement>('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        const labels = btn.querySelectorAll<HTMLElement>('.roll-btn__label');
        if (labels.length) {
          const original = labels[0]?.textContent ?? val;
          labels.forEach((l) => {
            l.textContent = 'Copied email';
          });
          setTimeout(() => {
            labels.forEach((l) => {
              l.textContent = original;
            });
          }, 1800);
        } else {
          const original = btn.textContent ?? val;
          btn.textContent = `Copied ${val}`;
          setTimeout(() => {
            btn.textContent = original;
          }, 1800);
        }
      } catch {
        window.location.href = `mailto:${val}`;
      }
    });
  });
}

/**
 * Lightweight mobile navigation drawer (< 720px).
 */
export function initMobileMenu() {
  const btn = document.querySelector<HTMLButtonElement>('[data-mobile-menu-btn]');
  const nav = document.querySelector<HTMLElement>('[data-mobile-nav]');
  if (!btn || !nav) return;

  const setOpen = (open: boolean) => {
    btn.setAttribute('aria-expanded', String(open));
    nav.hidden = !open;
  };

  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
}

export function initStudioMotion() {
  initArcCarousel();
  initScrollQuote();
  initServicesShowcase();
  initFaqTabs();
  initScrollReveals();
  initCopyButtons();
  initMobileMenu();
}
