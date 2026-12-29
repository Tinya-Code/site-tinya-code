// Client-side progressive enhancement wired to Astro View Transitions.

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

let activeController: AbortController | null = null;
let revealObserver: IntersectionObserver | null = null;

export function initTinyacodeMotion(): void {
  if (activeController) activeController.abort();
  if (revealObserver) {
    revealObserver.disconnect();
    revealObserver = null;
  }

  activeController = new AbortController();
  const { signal } = activeController;

  // 1. Scroll header elevation + reading progress bar fallback
  const header = document.querySelector<HTMLElement>('.site-header');
  const progressBar = document.querySelector<HTMLElement>('.scroll-progress-bar');
  const supportsScrollTimeline = CSS.supports('animation-timeline: scroll()');

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (progressBar && !supportsScrollTimeline) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max))})`;
    }
  };
  window.addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true, signal });
  onScroll();

  // 2. Fallback scroll reveal when animation-timeline: view() is unavailable
  const supportsViewTimeline = CSS.supports('animation-timeline: view()');
  if (!supportsViewTimeline && !prefersReducedMotion() && 'IntersectionObserver' in window) {
    const revealNodes = document.querySelectorAll<HTMLElement>('.reveal-up, .reveal-scale, .reveal-clip');
    revealObserver = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    revealNodes.forEach((node) => {
      node.classList.add('reveal-fallback');
      revealObserver!.observe(node);
    });
  }

  // 3. Fine-pointer radial spotlight glow
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll<HTMLElement>('.spotlight-card').forEach((card) => {
      card.addEventListener(
        'pointermove',
        (event) => {
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          card.style.setProperty('--mx', `${x}px`);
          card.style.setProperty('--my', `${y}px`);
        },
        { passive: true, signal },
      );
    });
  }

  // 4. Mobile drawer toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const closeDrawer = () => {
    if (!menuToggle || !mobileDrawer) return;
    mobileDrawer.classList.add('hidden');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');
    document.body.classList.remove('overflow-hidden');
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener(
      'click',
      () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        if (isOpen) {
          closeDrawer();
        } else {
          mobileDrawer.classList.remove('hidden');
          menuToggle.setAttribute('aria-expanded', 'true');
          menuToggle.setAttribute('aria-label', 'Cerrar menú');
          document.body.classList.add('overflow-hidden');
        }
      },
      { signal },
    );
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer, { signal });
    });
    document.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape') closeDrawer();
      },
      { signal },
    );
    window.addEventListener(
      'resize',
      () => {
        if (window.innerWidth >= 1024) closeDrawer();
      },
      { passive: true, signal },
    );
  }

  // 5. Desktop Services dropdown
  const servicesMenuBtn = document.getElementById('servicesMenuBtn');
  const servicesDropdown = document.getElementById('servicesDropdown');
  if (servicesMenuBtn && servicesDropdown) {
    const closeDropdown = () => {
      servicesDropdown.classList.add('hidden');
      servicesMenuBtn.setAttribute('aria-expanded', 'false');
    };
    servicesMenuBtn.addEventListener(
      'click',
      (e) => {
        e.stopPropagation();
        const expanded = servicesMenuBtn.getAttribute('aria-expanded') === 'true';
        servicesDropdown.classList.toggle('hidden', expanded);
        servicesMenuBtn.setAttribute('aria-expanded', String(!expanded));
      },
      { signal },
    );
    document.addEventListener(
      'click',
      (e) => {
        if (!servicesDropdown.contains(e.target as Node) && e.target !== servicesMenuBtn) {
          closeDropdown();
        }
      },
      { signal },
    );
    document.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape') closeDropdown();
      },
      { signal },
    );
  }

  // 6. Pauseable brand marquee
  const marqueeTrack = document.getElementById('brandMarqueeTrack');
  const marqueeToggle = document.getElementById('brandMarqueeToggle');
  if (marqueeTrack && marqueeToggle) {
    marqueeToggle.addEventListener(
      'click',
      () => {
        const paused = marqueeTrack.classList.toggle('is-paused');
        marqueeToggle.setAttribute('aria-pressed', String(paused));
        marqueeToggle.setAttribute('aria-label', paused ? 'Reanudar logotipos' : 'Pausar logotipos');
        const label = marqueeToggle.querySelector<HTMLElement>('[data-marquee-label]');
        const pauseIcon = marqueeToggle.querySelector<HTMLElement>('[data-icon-pause]');
        const playIcon = marqueeToggle.querySelector<HTMLElement>('[data-icon-play]');
        if (label) label.textContent = paused ? 'Reanudar' : 'Pausar';
        if (pauseIcon) pauseIcon.classList.toggle('hidden', paused);
        if (playIcon) playIcon.classList.toggle('hidden', !paused);
      },
      { signal },
    );
  }

  // 7. Interactive category filter (home services section & /servicios/ directory)
  document.querySelectorAll<HTMLElement>('[data-filter-group]').forEach((group) => {
    const targetSelector = group.dataset.filterGroup;
    if (!targetSelector) return;
    const buttons = group.querySelectorAll<HTMLButtonElement>('[data-filter-value]');
    const items = document.querySelectorAll<HTMLElement>(targetSelector);

    buttons.forEach((btn) => {
      btn.addEventListener(
        'click',
        () => {
          const val = btn.dataset.filterValue || 'all';
          buttons.forEach((b) => {
            const active = b === btn;
            b.setAttribute('aria-pressed', String(active));
            b.classList.toggle('bg-primary', active);
            b.classList.toggle('text-white', active);
            b.classList.toggle('border-primary', active);
            b.classList.toggle('bg-white', !active);
            b.classList.toggle('text-dark', !active);
            b.classList.toggle('border-line', !active);
          });
          items.forEach((item) => {
            const cat = item.dataset.category || '';
            item.classList.toggle('hidden', val !== 'all' && cat !== val);
          });
        },
        { signal },
      );
    });
  });

  // 8. Interactive NFC demo switcher
  const nfcKeychain = document.getElementById('nfcKeychain');
  const nfcScreenAlbum = document.getElementById('nfcScreenAlbum');
  const nfcScreenReview = document.getElementById('nfcScreenReview');
  const nfcStatusText = document.getElementById('nfcStatusText');
  let nfcTimer: number | undefined;

  document.querySelectorAll<HTMLButtonElement>('[data-nfc-mode]').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const mode = btn.dataset.nfcMode || 'album';
        document.querySelectorAll<HTMLButtonElement>('[data-nfc-mode]').forEach((other) => {
          const active = other === btn;
          other.setAttribute('aria-pressed', String(active));
          other.classList.toggle('bg-primary', active);
          other.classList.toggle('text-white', active);
          other.classList.toggle('border-primary', active);
          other.classList.toggle('bg-white', !active);
          other.classList.toggle('text-dark', !active);
          other.classList.toggle('border-line', !active);
        });

        if (nfcKeychain) {
          nfcKeychain.classList.remove('is-tapped');
          void nfcKeychain.offsetWidth;
          nfcKeychain.classList.add('is-tapped');
        }
        if (nfcScreenAlbum && nfcScreenReview) {
          nfcScreenAlbum.classList.toggle('hidden', mode !== 'album');
          nfcScreenReview.classList.toggle('hidden', mode !== 'review');
        }
        if (nfcStatusText) {
          window.clearTimeout(nfcTimer);
          nfcStatusText.textContent = 'Detectando etiqueta NFC…';
          nfcTimer = window.setTimeout(() => {
            nfcStatusText.textContent =
              mode === 'album'
                ? 'Álbum digital abierto al instante en tu celular'
                : 'Formulario de reseña listo para calificar';
          }, 550);
        }
      },
      { signal },
    );
  });

  // 9. Contact form pre-selection (?servicio=...) + WhatsApp launch + optional GAS CRM lead capture
  const contactForm = document.getElementById('contactForm') as HTMLFormElement | null;
  if (contactForm) {
    const serviceSelect = contactForm.querySelector<HTMLSelectElement>('select[name="service"]');
    const urlService = new URLSearchParams(window.location.search).get('servicio');
    if (serviceSelect && urlService) {
      const option = Array.from(serviceSelect.options).find(
        (opt) => opt.value.toLowerCase() === urlService.toLowerCase() || opt.dataset.slug === urlService,
      );
      if (option) serviceSelect.value = option.value;
    }

    contactForm.addEventListener(
      'submit',
      (e) => {
        e.preventDefault();
        const formData = new FormData(contactForm);
        const name = String(formData.get('name') || '').trim();
        const service = String(formData.get('service') || '').trim();
        const message = String(formData.get('message') || '').trim();
        const phone = contactForm.dataset.whatsapp || '51924932128';
        const gasApiUrl = contactForm.dataset.gasApi || '';

        if (gasApiUrl && gasApiUrl.startsWith('http')) {
          fetch(gasApiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              method: 'POST',
              path: '/admin/clients',
              payload: {
                name,
                interestedService: service,
                stage: 'lead',
                source: 'web',
                notes: message,
              },
            }),
          }).catch(() => {});
        }

        const text = `Hola Tinyacode, soy ${name}.\nMe interesa: ${service}.\n${message}`;
        window.open(`https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      },
      { signal },
    );
  }
}

document.addEventListener('astro:page-load', initTinyacodeMotion);
