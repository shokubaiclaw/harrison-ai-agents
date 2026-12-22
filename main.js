/* ==========================================================================
   GOOGLE ANALYTICS 4 (GA4) — GLOBAL TAG INJECTION (G-JVGKV1KH31)
   ========================================================================== */
const GA4_MEASUREMENT_ID = 'G-JVGKV1KH31';

(function initHarrisonAnalytics() {
  if (!GA4_MEASUREMENT_ID || window.__harrisonGa4Initialized) return;
  window.__harrisonGa4Initialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA4_MEASUREMENT_ID);

  const gaScript = document.createElement('script');
  gaScript.async = true;
  gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_MEASUREMENT_ID)}`;
  document.head.appendChild(gaScript);

  if (!document.querySelector('link[rel="canonical"]') && window.location.protocol.startsWith('http')) {
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = `${window.location.origin}${window.location.pathname}`;
    document.head.appendChild(canonical);
  }
})();

/* ==========================================================================
   HARRISON AI AGENTS — GLOBAL WEB COMPONENTS & THEME MEDIA ENGINE (/main.js)
   Supports: Root (/), Determinism (/determinism/), Unlearning (/unlearning/),
             and Academy (/academy/)
   Sidebar Architecture: Approach C (Compact Executive Sidebar + Publications Drawer)
   ========================================================================== */

/* Preferred file extension for Social_[NAME]_[Dark|Light] assets in root ('jpg' or 'png').
   An automatic fallback switches between .jpg and .png if the first format is not found. */
const SOCIAL_ICON_EXT = 'png';

/* Centralized Harrison AI Agents Social Profiles (renders globally in Sidebar & Footer CTA) */
const HARRISON_SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    label: 'Harrison AI Agents on LinkedIn',
    url: 'https://www.linkedin.com/company/harrison-ai-agents/'
  },
  {
    name: 'Instagram',
    label: 'Harrison AI Agents on Instagram (@harrisonaiagents)',
    url: 'https://www.instagram.com/harrisonaiagents/'
  },
  {
    name: 'Facebook',
    label: 'Harrison AI Agents on Facebook',
    url: 'https://www.facebook.com/profile.php?id=61593269286650'
  },
  {
    name: 'NextDoor',
    label: 'Harrison AI Agents on NextDoor (Glen Burnie, MD)',
    url: 'https://nextdoor.com/pages/harrison-ai-agents-glen-burnie-md/'
  }
  ,{
    name: 'X',
    label: 'Harrison AI Agents on X',
    url: 'https://x.com/harrisonaiagent'
  }
];

function isUnlearningDirectory() {
  const path = window.location.pathname.toLowerCase();
  return path.includes('/unlearning/') || path.endsWith('/unlearning');
}

function isDeterminismDirectory() {
  const path = window.location.pathname.toLowerCase();
  return path.includes('/determinism/') || path.endsWith('/determinism');
}

function isAcademyDirectory() {
  const path = window.location.pathname.toLowerCase();
  return path.includes('/academy/') || path.endsWith('/academy');
}

function getRootPrefix() {
  return (isUnlearningDirectory() || isDeterminismDirectory() || isAcademyDirectory()) ? '../' : '';
}

function getSocialIconSrc(name, isLight, ext = SOCIAL_ICON_EXT) {
  const prefix = getRootPrefix();
  const mode = isLight ? 'Light' : 'Dark';
  return `${prefix}Social_${name}_${mode}.${ext}`;
}

function buildSocialIconsHTML(isLight, extraClass = '') {
  const altExt = SOCIAL_ICON_EXT === 'png' ? 'jpg' : 'png';
  const items = HARRISON_SOCIAL_LINKS.map(item => {
    const primarySrc = getSocialIconSrc(item.name, isLight, SOCIAL_ICON_EXT);
    const fallbackSrc = getSocialIconSrc(item.name, isLight, altExt);
    return `
      <a
        href="${item.url}"
        target="_blank"
        rel="noopener noreferrer"
        class="social-icon-link"
        title="${item.label}"
        aria-label="${item.label}">
        <img
          src="${primarySrc}"
          alt="${item.name}"
          class="theme-social-icon"
          data-social-name="${item.name}"
          data-fallback-ext="${altExt}"
          onerror="if(!this.dataset.triedFallback){this.dataset.triedFallback='1';this.src='${fallbackSrc}';}" />
      </a>
    `;
  }).join('');

  return `<div class="social-icon-row ${extraClass}" aria-label="Harrison AI Agents Social Channels">${items}</div>`;
}

function syncThemeMediaAssets() {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const inUnlearning = isUnlearningDirectory();
  const inDeterminism = isDeterminismDirectory();
  const inBookDir = inUnlearning || inDeterminism;
  const prefix = getRootPrefix();

  /* 1. Sync 1x1 Sidebar & Mobile Brand Logos (Root Assets) */
  const logoSrc = prefix + (isLight ? 'Harrison_Agents_Light.jpg' : 'Harrison_Agents_Dark.jpg');
  document.querySelectorAll('.theme-brand-logo').forEach(img => {
    if (img.getAttribute('src') !== logoSrc) {
      img.setAttribute('src', logoSrc);
    }
  });

  /* 2. Sync 9x16 Animated Crest Videos & Posters
        - Root & Academy pages use: Harrison_Agents_[Dark|Light]_9x16_Animated.mp4
        - /unlearning/ uses: Harrison_Arbitrage_[Dark|Light]_9x16_Animated.mp4
        - /determinism/ uses: Harrison_Arbitrage_Dark_9x16_Animated_Burst.mp4 / Light_9x16_Animated.mp4 */
  const rootVideoSrc = prefix + (isLight ? 'Harrison_Agents_Light_9x16_Animated.mp4' : 'Harrison_Agents_Dark_9x16_Animated.mp4');
  const rootPosterSrc = prefix + (isLight ? 'Harrison_Agents_Light_9x16.jpg' : 'Harrison_Agents_Dark_9x16.jpg');

  const arbitrageDarkVideo = inDeterminism
    ? 'Harrison_Arbitrage_Dark_9x16_Animated_Burst.mp4'
    : 'Harrison_Arbitrage_Dark_9x16_Animated.mp4';
  const arbitrageVideoSrc = isLight ? 'Harrison_Arbitrage_Light_9x16_Animated.mp4' : arbitrageDarkVideo;
  const arbitragePosterSrc = isLight ? 'Harrison_Arbitrage_Light_9x16.jpg' : 'Harrison_Arbitrage_Dark_9x16.jpg';

  document.querySelectorAll('.theme-brand-video').forEach(video => {
    const hasExplicitSrc = video.dataset.darkSrc && video.dataset.lightSrc;
    const useArbitrage = inBookDir || video.dataset.brand === 'arbitrage';

    const targetVideo = hasExplicitSrc
      ? (isLight ? video.dataset.lightSrc : video.dataset.darkSrc)
      : (useArbitrage ? arbitrageVideoSrc : rootVideoSrc);
    const targetPoster = useArbitrage ? arbitragePosterSrc : rootPosterSrc;

    video.setAttribute('poster', targetPoster);
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    video.onerror = () => {
      if (video.getAttribute('src') !== rootVideoSrc) {
        video.setAttribute('poster', rootPosterSrc);
        video.setAttribute('src', rootVideoSrc);
        video.load();
        video.play().catch(() => {});
      }
    };

    if (video.getAttribute('src') !== targetVideo) {
      video.setAttribute('src', targetVideo);
      video.load();
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {});
    }
  });

  /* 3. Sync 9x16 Static Brand Images (.theme-brand-9x16) */
  document.querySelectorAll('.theme-brand-9x16').forEach(img => {
    const useArbitrage = inBookDir || img.dataset.brand === 'arbitrage';
    const targetImg = useArbitrage ? arbitragePosterSrc : rootPosterSrc;
    if (img.getAttribute('src') !== targetImg) {
      img.setAttribute('src', targetImg);
    }
  });

  /* 4. Sync Square Social Media Icons (.theme-social-icon) */
  const altExt = SOCIAL_ICON_EXT === 'png' ? 'jpg' : 'png';
  document.querySelectorAll('.theme-social-icon').forEach(img => {
    const name = img.dataset.socialName;
    if (!name) return;
    const targetSrc = getSocialIconSrc(name, isLight, SOCIAL_ICON_EXT);
    const fallbackSrc = getSocialIconSrc(name, isLight, altExt);
    if (img.getAttribute('src') !== targetSrc) {
      delete img.dataset.triedFallback;
      img.onerror = () => {
        if (!img.dataset.triedFallback) {
          img.dataset.triedFallback = '1';
          img.setAttribute('src', fallbackSrc);
        }
      };
      img.setAttribute('src', targetSrc);
    }
  });
}

function injectCompactSidebarStyles() {
  if (document.getElementById('harrison-compact-sidebar-css')) return;
  const style = document.createElement('style');
  style.id = 'harrison-compact-sidebar-css';
  style.textContent = `
    /* Enforce strict 1:1 crest sizing inside .brand-header */
    .sidebar .brand-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      text-decoration: none;
    }
    .sidebar .brand-logo-img {
      width: 44px !important;
      height: 44px !important;
      min-width: 44px !important;
      max-width: 44px !important;
      max-height: 44px !important;
      border-radius: 8px;
      object-fit: cover;
      border: 1px solid var(--accent-gold, #d4af37);
      flex-shrink: 0;
    }
    /* Expandable Accordions (Publications & Technical Architectures) */
    .nav-accordion-group {
      margin-top: 0.35rem;
    }
    .nav-accordion-trigger {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      background: transparent;
      border: 1px solid transparent;
      border-radius: var(--radius-sm, 8px);
      padding: 0.6rem 0.75rem;
      color: var(--text-secondary, #c2c6cf);
      font-family: inherit;
      font-size: 0.84rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      cursor: pointer;
      text-align: left;
      transition: all 0.2s ease;
    }
    .nav-accordion-trigger:hover,
    .nav-accordion-group.has-active-child .nav-accordion-trigger {
      color: var(--text-primary, #f2f3f5);
      background: rgba(212, 175, 55, 0.08);
      border-color: rgba(212, 175, 55, 0.28);
    }
    .nav-accordion-right {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      flex-shrink: 0;
    }
    .nav-accordion-chevron {
      font-size: 0.75rem;
      color: var(--accent-gold, #d4af37);
      transition: transform 0.25s ease;
    }
    .nav-accordion-drawer {
      max-height: 0;
      opacity: 0;
      overflow: hidden;
      padding-left: 0.55rem;
      margin-left: 0.55rem;
      border-left: 1px solid rgba(212, 175, 55, 0.28);
      transition: max-height 0.28s ease, opacity 0.22s ease, margin-top 0.22s ease;
    }
    .nav-accordion-group.is-open .nav-accordion-drawer {
      max-height: 380px;
      opacity: 1;
      margin-top: 0.3rem;
    }
    .nav-accordion-group.is-open .nav-accordion-chevron {
      transform: rotate(180deg);
    }
    @media (hover: hover) and (min-width: 961px) {
      .nav-accordion-group:hover .nav-accordion-drawer {
        max-height: 380px;
        opacity: 1;
        margin-top: 0.3rem;
      }
      .nav-accordion-group:hover .nav-accordion-chevron {
        transform: rotate(180deg);
      }
    }
    /* Theme-Synced Square Social Media Icon Bar */
    .social-icon-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.55rem;
      flex-wrap: wrap;
    }
    .sidebar-social-row {
      padding-top: 0.5rem;
    }
    .footer-social-wrap {
      margin-top: 1.5rem;
      padding-top: 1.15rem;
      border-top: 1px solid var(--border-color, rgba(212, 175, 55, 0.18));
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.6rem;
    }
    .footer-social-label {
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--accent-gold, #d4af37);
    }
    .social-icon-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      border-radius: 8px;
      border: 1px solid var(--accent-gold-border, rgba(212, 175, 55, 0.38));
      background-color: var(--bg-primary, #101115);
      overflow: hidden;
      transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
    }
    .social-icon-link:hover {
      transform: translateY(-2px);
      border-color: var(--accent-primary, #b8232c);
      box-shadow: 0 4px 14px var(--accent-glow, rgba(184, 35, 44, 0.32));
    }
    .social-icon-link img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .contact-social-row {
      justify-content: flex-start;
      margin-top: 0.85rem;
    }
    .contact-social-row .social-icon-link {
      width: 40px;
      height: 40px;
    }
    /* Single-Line Horizontal Company & Governance Bar */
    .sidebar-gov-inline {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 0.45rem;
      padding-top: 0.65rem;
      margin-top: 0.45rem;
      border-top: 1px solid var(--border-color, rgba(255, 255, 255, 0.09));
      font-size: 0.75rem;
    }
    .sidebar-gov-inline a {
      color: var(--text-muted, #8e94a0);
      text-decoration: none;
      font-weight: 600;
      transition: color 0.18s ease;
    }
    .sidebar-gov-inline a:hover,
    .sidebar-gov-inline a.active {
      color: var(--accent-gold, #d4af37);
    }
    .sidebar-gov-sep {
      color: var(--text-muted, #8e94a0);
      opacity: 0.45;
      user-select: none;
    }
  `;
  document.head.appendChild(style);
}

class HarrisonSidebar extends HTMLElement {
  connectedCallback() {
    injectCompactSidebarStyles();

    const prefix = getRootPrefix();
    const inUnlearning = isUnlearningDirectory();
    const inDeterminism = isDeterminismDirectory();
    const inAcademy = isAcademyDirectory();
    const inSubdir = inUnlearning || inDeterminism || inAcademy;
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';

    /* 1. Always-Visible Primary Platforms */
    const primaryItems = [
      {
        href: `${prefix}solutions.html`,
        id: 'solutions.html',
        label: 'Solutions Hub',
        badge: 'Full Funnel',
        badgeClass: 'gold',
        active: !inSubdir && currentFile === 'solutions.html'
      },
      {
        href: `${prefix}academy/index.html`,
        id: 'academy',
        label: 'AI Agents Academy',
        badge: '3 Tiers',
        badgeClass: 'gold',
        active: inAcademy
      },
      {
        href: `${prefix}apps.html`,
        id: 'apps.html',
        label: 'Mobile Apps',
        badge: 'Live',
        badgeClass: '',
        active: !inSubdir && currentFile === 'apps.html'
      }
    ];

    /* 2. Option 1: Publications Accordion Drawer */
    const pubItems = [
      {
        href: `${prefix}determinism/index.html`,
        id: 'determinism',
        label: 'The Determinism Paradox',
        badge: 'New',
        badgeClass: '',
        active: inDeterminism
      },
      {
        href: `${prefix}unlearning/index.html`,
        id: 'unlearning',
        label: 'The Unlearning Dilemma',
        badge: 'Vol 01',
        badgeClass: 'gold',
        active: inUnlearning
      }
    ];

    const hasActivePub = inDeterminism || inUnlearning;

    /* 3. Consolidated Technical Architectures Drawer (Digital Presence placed first) */
    const archItems = [
      { href: `${prefix}digital-presence.html`, id: 'digital-presence.html', label: '01 // Digital Presence' },
      { href: `${prefix}ad-campaigns.html`, id: 'ad-campaigns.html', label: '02 // AI Ad Campaigns' },      
      { href: `${prefix}autonomous-reception.html`, id: 'autonomous-reception.html', label: '03 // Voice Reception' },
      { href: `${prefix}harrison-relay.html`, id: 'harrison-relay.html', label: '04 // Harrison Relay' },
      { href: `${prefix}services.html`, id: 'services.html', label: '05 // Agent Services' },      
      { href: `${prefix}media-processing.html`, id: 'media-processing.html', label: '06 // Media Pipelines' },      
      { href: `${prefix}ai-tier-comparison-matrix.html`, id: 'ai-tier-comparison-matrix.html', label: 'AI Tier Matrix' }
    ];

    const hasActiveArch = !inSubdir && archItems.some(item => item.id === currentFile);

    /* 4. Single-Line Horizontal Governance Footer Links */
    const govItems = [
      { href: `${prefix}about.html`, id: 'about.html', label: 'About Us' },
      { href: `${prefix}contact.html`, id: 'contact.html', label: 'Contact' },
      { href: `${prefix}privacy.html`, id: 'privacy.html', label: 'Privacy' },
      { href: `${prefix}terms.html`, id: 'terms.html', label: 'Terms' }
    ];

    let primaryListHTML = `<div class="nav-section-label">Primary Platforms</div><ul class="nav-list">`;
    primaryItems.forEach(item => {
      const badgeHTML = item.badge
        ? `<span class="nav-badge ${item.badgeClass || ''}">${item.badge}</span>`
        : '';
      primaryListHTML += `
        <li>
          <a href="${item.href}" class="nav-link ${item.active ? 'active' : ''}">
            <span>${item.label}</span>
            ${badgeHTML}
          </a>
        </li>
      `;
    });
    primaryListHTML += `</ul>`;

    let pubListHTML = `<ul class="nav-list" style="margin-bottom:0;">`;
    pubItems.forEach(item => {
      const badgeHTML = item.badge
        ? `<span class="nav-badge ${item.badgeClass || ''}">${item.badge}</span>`
        : '';
      pubListHTML += `
        <li>
          <a href="${item.href}" class="nav-link ${item.active ? 'active' : ''}" style="font-size:0.78rem; padding:0.46rem 0.65rem;">
            <span>${item.label}</span>
            ${badgeHTML}
          </a>
        </li>
      `;
    });
    pubListHTML += `</ul>`;

    let archListHTML = `<ul class="nav-list" style="margin-bottom:0;">`;
    archItems.forEach(item => {
      const isActive = !inSubdir && currentFile === item.id;
      archListHTML += `
        <li>
          <a href="${item.href}" class="nav-link ${isActive ? 'active' : ''}" style="font-size:0.8rem; padding:0.45rem 0.65rem;">
            <span>${item.label}</span>
          </a>
        </li>
      `;
    });
    archListHTML += `</ul>`;

    const govInlineHTML = govItems
      .map((item, idx) => {
        const isActive = !inSubdir && currentFile === item.id;
        const sep = idx < govItems.length - 1 ? '<span class="sidebar-gov-sep">•</span>' : '';
        return `<a href="${item.href}" class="${isActive ? 'active' : ''}">${item.label}</a>${sep}`;
      })
      .join('');

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const initialLogo = prefix + (isLight ? 'Harrison_Agents_Light.jpg' : 'Harrison_Agents_Dark.jpg');
    const sidebarSocialHTML = buildSocialIconsHTML(isLight, 'sidebar-social-row');

    this.innerHTML = `
      <div class="mobile-topbar">
        <a href="${prefix}index.html" style="display:flex; align-items:center; gap:0.6rem; text-decoration:none;">
          <img src="${initialLogo}" alt="Harrison Agents Crest" class="theme-brand-logo" style="width:36px; height:36px; border-radius:8px; border:1px solid var(--accent-gold); object-fit:cover;" />
          <span class="brand-name">Harrison <span class="ai-crimson">AI Agents</span></span>
        </a>
        <button class="mobile-menu-btn" id="mobile-nav-toggle" aria-label="Toggle Menu">☰ MENU</button>
      </div>
      <aside class="sidebar" id="app-sidebar">
        <a href="${prefix}index.html" class="brand-header" title="Return to Harrison AI Agents Home">
          <img src="${initialLogo}" alt="Harrison Agents Logo" class="brand-logo-img theme-brand-logo" />
          <div class="brand-title-group">
            <span class="brand-name">Harrison <span class="ai-crimson">AI Agents</span></span>
            <span class="brand-sub">Autonomous AI • Home</span>
          </div>
        </a>
        <nav aria-label="Primary Sidebar Navigation" style="display:flex; flex-direction:column; flex:1;">
          ${primaryListHTML}

          <!-- Publications Accordion (Option 1) -->
          <div class="nav-accordion-group ${hasActivePub ? 'is-open has-active-child' : ''}" id="pub-accordion-group">
            <button
              type="button"
              class="nav-accordion-trigger"
              id="pub-accordion-btn"
              aria-expanded="${hasActivePub ? 'true' : 'false'}">
              <span>Publications</span>
              <span class="nav-accordion-right">
                <span class="nav-badge">Books</span>
                <span class="nav-accordion-chevron">▾</span>
              </span>
            </button>
            <div class="nav-accordion-drawer" id="pub-accordion-drawer">
              ${pubListHTML}
            </div>
          </div>

          <!-- Technical Architectures Accordion -->
          <div class="nav-accordion-group ${hasActiveArch ? 'is-open has-active-child' : ''}" id="arch-accordion-group">
            <button
              type="button"
              class="nav-accordion-trigger"
              id="arch-accordion-btn"
              aria-expanded="${hasActiveArch ? 'true' : 'false'}">
              <span>Technical Architectures</span>
              <span class="nav-accordion-chevron">▾</span>
            </button>
            <div class="nav-accordion-drawer" id="arch-accordion-drawer">
              ${archListHTML}
            </div>
          </div>
        </nav>
        <div class="sidebar-footer">
          <button id="theme-toggle" class="theme-toggle-btn" type="button" aria-label="Toggle Light/Dark Theme">
            ☀️ Switch to Light Mode
          </button>
          ${sidebarSocialHTML}
          <div class="sidebar-gov-inline" aria-label="Company and Governance">
            ${govInlineHTML}
          </div>
          <div class="sidebar-legal">© ${new Date().getFullYear()} Harrison AI Agents</div>
        </div>
      </aside>
    `;

    this.initThemeToggle();
    this.initMobileMenu();
    this.initAccordion('#pub-accordion-group', '#pub-accordion-btn');
    this.initAccordion('#arch-accordion-group', '#arch-accordion-btn');
    syncThemeMediaAssets();
  }

  initAccordion(groupSelector, btnSelector) {
    const group = this.querySelector(groupSelector);
    const btn = this.querySelector(btnSelector);
    if (group && btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const isOpen = group.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }
  }

  initThemeToggle() {
    const toggleBtn = this.querySelector('#theme-toggle');
    const rootEl = document.documentElement;

    const syncLabel = () => {
      const isLight = rootEl.getAttribute('data-theme') === 'light';
      toggleBtn.innerHTML = isLight ? '🌙 Switch to Dark Mode' : '☀️ Switch to Light Mode';
      syncThemeMediaAssets();
    };

    syncLabel();

    toggleBtn.addEventListener('click', () => {
      const isLight = rootEl.getAttribute('data-theme') === 'light';
      const nextTheme = isLight ? 'dark' : 'light';
      rootEl.setAttribute('data-theme', nextTheme);
      localStorage.setItem('harrison-theme', nextTheme);
      syncLabel();
    });
  }

  initMobileMenu() {
    const menuBtn = this.querySelector('#mobile-nav-toggle');
    const sidebar = this.querySelector('#app-sidebar');
    if (menuBtn && sidebar) {
      menuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
      });
    }
  }
}

class HarrisonFooterCTA extends HTMLElement {
  connectedCallback() {
    injectCompactSidebarStyles();

    const prefix = getRootPrefix();
    const inDeterminism = isDeterminismDirectory();
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';

    const heading = this.getAttribute('heading') || 'Ready to Deploy Autonomous Growth & Operations?';
    const subtext = this.getAttribute('subtext') || 'Whether you need AI-driven paid ad campaigns, 24/7 multimodal voice reception, or sovereign multi-agent workflows, our engineering team builds production systems that execute.';

    const bookHref = inDeterminism ? `${prefix}unlearning/index.html` : `${prefix}determinism/index.html`;
    const bookLabel = inDeterminism ? '📖 Companion: The Unlearning Dilemma' : '📖 New Book: The Determinism Paradox';
    const footerSocialHTML = buildSocialIconsHTML(isLight);

    this.innerHTML = `
      <section class="cta-banner">
        <span class="eyebrow">Production Deployment</span>
        <h2>${heading}</h2>
        <p>${subtext}</p>
        <div class="btn-group" style="justify-content: center;">
          <a href="${prefix}contact.html" class="btn btn-primary">Schedule an Architecture Call →</a>
          <a href="${prefix}academy/index.html" class="btn btn-secondary">Explore 3-Tier AI Academy →</a>
          <a href="${bookHref}" class="btn btn-secondary">${bookLabel}</a>
        </div>
        <div class="footer-social-wrap">
          <span class="footer-social-label">Connect With Harrison AI Agents</span>
          ${footerSocialHTML}
        </div>
      </section>
    `;

    syncThemeMediaAssets();
  }
}

customElements.define('harrison-sidebar', HarrisonSidebar);
customElements.define('harrison-footer-cta', HarrisonFooterCTA);

/* Interactive Voice Reception Demo Simulator & Optional Social Mount */
document.addEventListener('DOMContentLoaded', () => {
  /* Auto-populate any standalone <div data-harrison-social-bar> container (e.g., contact.html) */
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  document.querySelectorAll('[data-harrison-social-bar]').forEach(container => {
    const extraClass = container.getAttribute('data-social-class') || '';
    container.innerHTML = buildSocialIconsHTML(isLight, extraClass);
  });

  syncThemeMediaAssets();

  const demoBtn = document.getElementById('run-voice-simulation');
  const transcriptBox = document.getElementById('voice-transcript-output');
  const latencyBadge = document.getElementById('voice-latency-badge');

  if (demoBtn && transcriptBox) {
    const steps = [
      { speaker: 'SYSTEM', text: '[Twilio WebSocket Connected → Gemini Multimodal Live Stream Active]', latency: '310ms' },
      { speaker: 'CALLER', text: '"Hi, I saw your Google Ad and need to book an enterprise consultation this Thursday afternoon."', latency: '340ms' },
      { speaker: 'TOOL CALL', text: '→ Executing lookup_guest_by_phone() & get_provider_slots(date="Thursday")', latency: '385ms' },
      { speaker: 'HARRISON VOICE AGENT', text: '"Welcome! I have 2:00 PM and 4:30 PM EST open this Thursday with our Lead Solutions Architect. Which works best for you?"', latency: '320ms' },
      { speaker: 'CALLER', text: '"2:00 PM works great."', latency: '295ms' },
      { speaker: 'TOOL CALL', text: '→ Executing reserve_booking_slot() & confirm_and_send_sms() — Calendar Synced!', latency: '350ms' }
    ];

    let running = false;
    demoBtn.addEventListener('click', () => {
      if (running) return;
      running = true;
      demoBtn.textContent = 'Simulating Live Call...';
      transcriptBox.innerHTML = '';

      steps.forEach((step, idx) => {
        setTimeout(() => {
          if (latencyBadge) latencyBadge.textContent = `RTT Latency: ${step.latency}`;
          const line = document.createElement('div');
          line.style.marginBottom = '0.45rem';
          line.innerHTML = `<strong style="color: var(--accent-gold);">${step.speaker}:</strong> ${step.text}`;
          transcriptBox.appendChild(line);

          if (idx === steps.length - 1) {
            demoBtn.textContent = '↻ Replay Live Call Simulation';
            running = false;
          }
        }, idx * 1100);
      });
    });
  }
});
