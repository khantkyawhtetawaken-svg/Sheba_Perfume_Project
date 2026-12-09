(() => {
  const archive = window.SHEBA_ARCHIVE;

  // Announcement ticker messages (real storefront copy)
  const announcementEl = document.querySelector('.announcement-text');
  if (announcementEl) {
    const lines = [
      'MAISON SHEBA · HAUTE PARFUMERIE · WHERE EVERY FRAGRANCE HOLDS A SECRET',
      'INTRIGUE · DYNASTY · INTENSE · ENIGMA · THE SIGNATURE COLLECTION',
      'PRIVATE RESTOCK INVITATIONS · JOIN THE MAISON ARCHIVE',
    ];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % lines.length;
      announcementEl.style.opacity = '0';
      setTimeout(() => {
        announcementEl.textContent = lines[idx];
        announcementEl.style.opacity = '1';
      }, 280);
    }, 5200);
  }

  // Mobile menu drawer (Potion Paris-style dropdown combining both nav groups + currency selector)
  const header = document.querySelector('.site-header');
  const mobileBtn = document.querySelector('.mobile-menu');
  let drawerCurrencySlot = null;

  if (header && mobileBtn) {
    let drawer = header.querySelector('.mobile-drawer');
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.className = 'mobile-drawer';
      drawer.id = 'mobile-drawer';
      drawer.setAttribute('aria-label', 'Mobile navigation');

      const leftLinks = Array.from(header.querySelectorAll('.header-nav-left a'));
      const rightLinks = Array.from(header.querySelectorAll('.header-nav-right a'));

      const primaryGroup = document.createElement('nav');
      primaryGroup.className = 'mobile-drawer-group';
      primaryGroup.setAttribute('aria-label', 'Primary sections');
      leftLinks.forEach((link) => {
        const clone = link.cloneNode(true);
        primaryGroup.append(clone);
      });

      const secondaryGroup = document.createElement('nav');
      secondaryGroup.className = 'mobile-drawer-group';
      secondaryGroup.setAttribute('aria-label', 'Maison sections');
      rightLinks.forEach((link) => {
        const clone = link.cloneNode(true);
        secondaryGroup.append(clone);
      });

      const divider1 = document.createElement('div');
      divider1.className = 'mobile-drawer-divider';
      divider1.setAttribute('aria-hidden', 'true');

      const divider2 = document.createElement('div');
      divider2.className = 'mobile-drawer-divider';
      divider2.setAttribute('aria-hidden', 'true');

      const currencyWrap = document.createElement('div');
      currencyWrap.className = 'mobile-drawer-currency';
      const currencyLabel = document.createElement('span');
      currencyLabel.className = 'mobile-drawer-label';
      currencyLabel.textContent = 'CURRENCY & REGION';
      drawerCurrencySlot = document.createElement('div');
      currencyWrap.append(currencyLabel, drawerCurrencySlot);

      drawer.append(primaryGroup, divider1, secondaryGroup, divider2, currencyWrap);
      header.append(drawer);
    }

    mobileBtn.setAttribute('aria-controls', 'mobile-drawer');

    const closeMobileMenu = () => {
      if (!header.classList.contains('menu-open')) return;
      header.classList.remove('menu-open');
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileBtn.setAttribute('aria-label', 'Open navigation');
      mobileBtn.textContent = '☰';
    };

    mobileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = header.classList.toggle('menu-open');
      mobileBtn.setAttribute('aria-expanded', String(open));
      mobileBtn.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      mobileBtn.textContent = open ? '✕' : '☰';
    });

    drawer.addEventListener('click', (e) => e.stopPropagation());
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
    document.addEventListener('click', closeMobileMenu);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileMenu();
    });
  }

  // Crisp offline-safe circular flag / currency badge helper
  function renderFlagBadge(flagCode) {
    const cc = String(flagCode || 'ae').toUpperCase();
    const palettes = {
      AE: ['#00732f', '#ffffff', '#000000', '#ff0000'],
      US: ['#b22234', '#ffffff', '#3c3b6e'],
      GB: ['#012169', '#ffffff', '#c8102e'],
      EU: ['#003399', '#ffcc00'],
      SA: ['#006c35', '#ffffff'],
      QA: ['#8d1b3d', '#ffffff'],
      KW: ['#007a3d', '#ffffff', '#ce1126', '#000000'],
      BH: ['#ce1126', '#ffffff'],
      OM: ['#db161b', '#ffffff', '#008000'],
      CH: ['#d52b1e', '#ffffff'],
      CA: ['#d80621', '#ffffff'],
      AU: ['#012169', '#ffffff', '#e4002b'],
      DE: ['#000000', '#dd0000', '#ffce00'],
      IT: ['#009246', '#ffffff', '#ce2b37'],
      ES: ['#aa151b', '#f1bf00'],
      NL: ['#ae1c28', '#ffffff', '#21468b'],
      JP: ['#ffffff', '#bc002d'],
      SG: ['#ef3340', '#ffffff'],
      IN: ['#ff9933', '#ffffff', '#138808'],
      TR: ['#e30a17', '#ffffff'],
      EG: ['#ce1126', '#ffffff', '#000000'],
      PK: ['#01411c', '#ffffff'],
      MY: ['#cc0001', '#ffffff', '#010066'],
      PL: ['#ffffff', '#dc143c'],
      SE: ['#006aa7', '#fecc00'],
      NO: ['#ba0c2f', '#ffffff', '#00205b'],
      DK: ['#c60c30', '#ffffff'],
      ZA: ['#007749', '#ffb81c', '#e03c31', '#001489'],
      CN: ['#de2910', '#ffde00'],
      HK: ['#de2910', '#ffffff'],
      JO: ['#000000', '#ffffff', '#007a3d', '#ce1126'],
      NZ: ['#00247d', '#ffffff', '#cc142b'],
    };
    const p = palettes[cc];
    if (cc === 'AE') {
      return `<svg class="loc-flag" viewBox="0 0 24 24" aria-hidden="true"><clipPath id="c-ae"><circle cx="12" cy="12" r="12"/></clipPath><g clip-path="url(#c-ae)"><rect width="24" height="8" y="0" fill="#00732f"/><rect width="24" height="8" y="8" fill="#ffffff"/><rect width="24" height="8" y="16" fill="#111111"/><rect width="7" height="24" x="0" fill="#d71920"/></g></svg>`;
    }
    if (cc === 'US') {
      return `<svg class="loc-flag" viewBox="0 0 24 24" aria-hidden="true"><clipPath id="c-us"><circle cx="12" cy="12" r="12"/></clipPath><g clip-path="url(#c-us)"><rect width="24" height="24" fill="#ffffff"/><rect width="24" height="3.5" y="0" fill="#b22234"/><rect width="24" height="3.5" y="7" fill="#b22234"/><rect width="24" height="3.5" y="14" fill="#b22234"/><rect width="24" height="3.5" y="21" fill="#b22234"/><rect width="12" height="12" fill="#3c3b6e"/></g></svg>`;
    }
    if (cc === 'GB') {
      return `<svg class="loc-flag" viewBox="0 0 24 24" aria-hidden="true"><clipPath id="c-gb"><circle cx="12" cy="12" r="12"/></clipPath><g clip-path="url(#c-gb)"><rect width="24" height="24" fill="#012169"/><path d="M0 0L24 24M24 0L0 24" stroke="#ffffff" stroke-width="4.5"/><path d="M0 0L24 24M24 0L0 24" stroke="#c8102e" stroke-width="2"/><path d="M12 0V24M0 12H24" stroke="#ffffff" stroke-width="6"/><path d="M12 0V24M0 12H24" stroke="#c8102e" stroke-width="3.2"/></g></svg>`;
    }
    if (cc === 'EU') {
      return `<svg class="loc-flag" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#003399"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="#ffcc00" stroke-width="1.8" stroke-dasharray="1.5 2.6"/></svg>`;
    }
    if (cc === 'SA') {
      return `<svg class="loc-flag" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#006c35"/><rect x="6" y="10" width="12" height="2" rx="1" fill="#ffffff"/><rect x="8" y="14" width="8" height="1.4" rx="0.7" fill="#ffffff"/></svg>`;
    }
    if (cc === 'QA') {
      return `<svg class="loc-flag" viewBox="0 0 24 24" aria-hidden="true"><clipPath id="c-qa"><circle cx="12" cy="12" r="12"/></clipPath><g clip-path="url(#c-qa)"><rect width="24" height="24" fill="#8d1b3d"/><polygon points="0,0 8,0 10,3 8,6 10,9 8,12 10,15 8,18 10,21 8,24 0,24" fill="#ffffff"/></g></svg>`;
    }
    if (p && p.length >= 3) {
      return `<svg class="loc-flag" viewBox="0 0 24 24" aria-hidden="true"><clipPath id="c-${cc}"><circle cx="12" cy="12" r="12"/></clipPath><g clip-path="url(#c-${cc})"><rect width="24" height="8" y="0" fill="${p[0]}"/><rect width="24" height="8" y="8" fill="${p[1]}"/><rect width="24" height="8" y="16" fill="${p[2]}"/></g></svg>`;
    }
    if (p && p.length === 2) {
      return `<svg class="loc-flag" viewBox="0 0 24 24" aria-hidden="true"><clipPath id="c-${cc}"><circle cx="12" cy="12" r="12"/></clipPath><g clip-path="url(#c-${cc})"><rect width="24" height="12" y="0" fill="${p[0]}"/><rect width="24" height="12" y="12" fill="${p[1]}"/></g></svg>`;
    }
    return `<span class="loc-flag-mono" aria-hidden="true">${cc}</span>`;
  }

  // Reusable Potion Paris-style Searchable Country / Currency Switcher
  function buildCurrencyControl(container, placement = 'footer') {
    if (!container || !archive) return;
    container.classList.add('pp-loc', `pp-loc--${placement}`);
    container.innerHTML = `
      <button type="button" class="pp-loc-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="Choose currency">
        <span class="pp-loc-flag-slot"></span>
        <span class="pp-loc-code"></span>
        <span class="pp-loc-chev" aria-hidden="true">⌄</span>
      </button>
      <div class="pp-loc-panel" hidden>
        <div class="pp-loc-search-wrap">
          <input type="search" class="pp-loc-search" placeholder="Search country or currency..." aria-label="Search country or currency">
        </div>
        <div class="pp-loc-list" role="listbox" aria-label="Select currency"></div>
      </div>
    `;

    const btn = container.querySelector('.pp-loc-btn');
    const flagSlot = container.querySelector('.pp-loc-flag-slot');
    const codeEl = container.querySelector('.pp-loc-code');
    const panel = container.querySelector('.pp-loc-panel');
    const search = container.querySelector('.pp-loc-search');
    const list = container.querySelector('.pp-loc-list');

    function syncTrigger() {
      const cur = archive.getCurrency();
      flagSlot.innerHTML = renderFlagBadge(cur.flag);
      codeEl.textContent = cur.code;
    }

    function renderOptions(query = '') {
      const q = query.trim().toLowerCase();
      const active = archive.getCurrency();
      list.replaceChildren();
      const matches = archive.currencies.filter(
        (c) =>
          !q ||
          c.country.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q)
      );
      if (!matches.length) {
        const empty = document.createElement('p');
        empty.className = 'pp-loc-empty';
        empty.textContent = 'No matching country or currency.';
        list.append(empty);
        return;
      }
      matches.forEach((c) => {
        const opt = document.createElement('button');
        opt.type = 'button';
        opt.className = 'pp-loc-opt';
        opt.setAttribute('role', 'option');
        const isSelected = c.code === active.code && c.flag === active.flag;
        opt.setAttribute('aria-selected', String(isSelected));
        opt.innerHTML = `
          <span class="pp-loc-opt-left">
            ${renderFlagBadge(c.flag)}
            <span>${c.country}</span>
          </span>
          <em>${c.code}</em>
        `;
        opt.addEventListener('click', () => {
          archive.setCurrency(c.code, c.flag);
          closePanel();
        });
        list.append(opt);
      });
    }

    function openPanel() {
      // Close any other open currency panels
      document.querySelectorAll('.pp-loc-panel').forEach((p) => {
        if (p !== panel) {
          p.hidden = true;
          p.closest('.pp-loc')?.querySelector('.pp-loc-btn')?.setAttribute('aria-expanded', 'false');
        }
      });
      search.value = '';
      renderOptions('');
      panel.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      setTimeout(() => search.focus(), 20);
    }

    function closePanel() {
      panel.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
    }

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (panel.hidden) openPanel();
      else closePanel();
    });

    search.addEventListener('input', () => renderOptions(search.value));
    panel.addEventListener('click', (e) => e.stopPropagation());
    document.addEventListener('click', closePanel);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) closePanel();
    });
    document.addEventListener('sheba:currency-changed', syncTrigger);
    syncTrigger();
  }

  // Mount Header Currency Selector right before the Saved button (desktop) & inside mobile drawer
  const savedBtn = document.querySelector('#saved-trigger');
  if (savedBtn && savedBtn.parentElement && !document.querySelector('.pp-loc--header')) {
    const headerLoc = document.createElement('div');
    savedBtn.parentElement.insertBefore(headerLoc, savedBtn);
    buildCurrencyControl(headerLoc, 'header');
  }
  if (drawerCurrencySlot) {
    buildCurrencyControl(drawerCurrencySlot, 'drawer');
  }

  // Update any declarative [data-price-aed] elements automatically on currency change
  function refreshDeclarativePrices() {
    if (!archive) return;
    document.querySelectorAll('[data-price-aed]').forEach((el) => {
      const aed = Number(el.dataset.priceAed || archive.basePriceAED);
      el.textContent = archive.formatPrice(aed);
    });
  }
  document.addEventListener('sheba:currency-changed', refreshDeclarativePrices);

  // Shared Saved Favourites dialog & pill counter
  const savedCountEl = document.querySelector('#saved-count');
  let savedDialog = document.querySelector('#saved-dialog');

  if (!savedDialog) {
    savedDialog = document.createElement('dialog');
    savedDialog.id = 'saved-dialog';
    savedDialog.className = 'sheba-dialog';
    savedDialog.setAttribute('aria-labelledby', 'saved-dialog-title');
    savedDialog.innerHTML = `
      <button class="dialog-close" type="button" aria-label="Close saved fragrances">×</button>
      <p class="eyebrow">YOUR SELECTION</p>
      <h2 id="saved-dialog-title">Your <em>favourites.</em></h2>
      <p class="dialog-sub">The Sheba fragrances you have kept close.</p>
      <div id="saved-list" class="saved-list"></div>
    `;
    document.body.append(savedDialog);
  }

  function renderSavedDialog() {
    if (!archive) return;
    const savedSlugs = archive.getSaved();
    if (savedCountEl) savedCountEl.textContent = String(savedSlugs.length);
    const listEl = savedDialog.querySelector('#saved-list');
    if (!listEl) return;
    listEl.replaceChildren();
    if (!savedSlugs.length) {
      const empty = document.createElement('p');
      empty.className = 'saved-empty';
      empty.textContent = 'Your saved fragrances are waiting to be discovered.';
      listEl.append(empty);
      return;
    }
    savedSlugs.forEach((slug) => {
      const f = archive.findBySlug(slug);
      if (!f) return;
      const priceText = archive.formatPrice(f.priceAED);
      const row = document.createElement('div');
      row.className = 'saved-row';
      row.innerHTML = `
        <img src="${f.gallery[0].src}" alt="Sheba ${f.name} flacon">
        <div class="saved-row-info">
          <span class="saved-roman">CHAPTER ${f.roman} · ${priceText} · ${f.status.toUpperCase()}</span>
          <strong>${f.name}</strong>
          <small>${f.shortNotes}</small>
        </div>
        <div class="saved-row-actions">
          <a class="text-link-gold" href="${archive.productUrl(f)}">Discover ↗</a>
          <button type="button" class="saved-remove" aria-label="Remove ${f.name}">Remove</button>
        </div>
      `;
      row.querySelector('.saved-remove').addEventListener('click', () => {
        archive.toggleSaved(f.slug);
      });
      listEl.append(row);
    });
  }

  if (savedBtn) {
    savedBtn.addEventListener('click', () => {
      renderSavedDialog();
      savedDialog.showModal();
    });
  }

  savedDialog.querySelector('.dialog-close')?.addEventListener('click', () => savedDialog.close());
  savedDialog.addEventListener('click', (e) => {
    if (e.target === savedDialog) savedDialog.close();
  });

  document.addEventListener('sheba:saved-changed', renderSavedDialog);
  document.addEventListener('sheba:currency-changed', renderSavedDialog);
  renderSavedDialog();

  // Shared Restock Waitlist Dialog (for Sold-Out Fragrances)
  const notifyDialog = document.createElement('dialog');
  notifyDialog.id = 'notify-dialog';
  notifyDialog.className = 'sheba-dialog';
  notifyDialog.setAttribute('aria-labelledby', 'notify-dialog-title');
  notifyDialog.innerHTML = `
    <button class="dialog-close" type="button" aria-label="Close restock waitlist">×</button>
    <p class="eyebrow" id="notify-eyebrow">MAISON SHEBA · RESTOCK NOTIFICATION</p>
    <h2 id="notify-dialog-title">Be first to know.</h2>
    <p class="dialog-sub" id="notify-dialog-sub">This fragrance is currently sold out. Enter your email to receive a private invitation when the next batch is released.</p>
    <form class="notify-form" id="notify-form">
      <div class="footer-signup-fields">
        <input id="notify-email" type="email" autocomplete="email" placeholder="Enter your email address" required>
        <button class="btn btn-gold" type="submit">NOTIFY ME →</button>
      </div>
      <p class="notify-status" id="notify-status" role="status"></p>
    </form>
  `;
  document.body.append(notifyDialog);

  let notifyFragrance = null;
  window.openShebaNotify = (fragrance) => {
    notifyFragrance = fragrance || (archive ? archive.fragrances[0] : null);
    const priceText = archive ? archive.formatPrice(notifyFragrance?.priceAED) : 'AED 489';
    if (notifyFragrance) {
      notifyDialog.querySelector('#notify-eyebrow').textContent = `${notifyFragrance.name.toUpperCase()} · 100ML EAU DE PARFUM · ${priceText}`;
      notifyDialog.querySelector('#notify-dialog-title').innerHTML = `${notifyFragrance.name} — <em>Sold out.</em>`;
      notifyDialog.querySelector('#notify-dialog-sub').textContent =
        `Leave your email to receive priority notification the moment ${notifyFragrance.name} (${priceText}) returns to Maison Sheba.`;
    }
    notifyDialog.querySelector('#notify-status').textContent = '';
    notifyDialog.showModal();
  };

  notifyDialog.querySelector('#notify-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const statusEl = notifyDialog.querySelector('#notify-status');
    const email = notifyDialog.querySelector('#notify-email').value.trim();
    const name = notifyFragrance ? notifyFragrance.name : 'Sheba';
    const result = archive
      ? await archive.submitLead({ type: 'waitlist', email, fragrance: notifyFragrance })
      : { ok: true };
    if (!result.ok) {
      statusEl.textContent = result.message;
      return;
    }
    statusEl.textContent = `You’re on the priority waitlist for ${name} (${email}).`;
    form.reset();
  });
  notifyDialog.querySelector('.dialog-close').addEventListener('click', () => notifyDialog.close());
  notifyDialog.addEventListener('click', (e) => {
    if (e.target === notifyDialog) notifyDialog.close();
  });

  // Shared Lightbox for Editorial Visuals
  const lightbox = document.createElement('dialog');
  lightbox.id = 'visual-lightbox';
  lightbox.className = 'lightbox-dialog';
  lightbox.setAttribute('aria-label', 'Editorial photograph preview');
  lightbox.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="Close preview">×</button>
    <button class="lightbox-nav lightbox-prev" type="button" aria-label="Previous image">←</button>
    <figure class="lightbox-figure">
      <img src="" alt="">
      <figcaption></figcaption>
    </figure>
    <button class="lightbox-nav lightbox-next" type="button" aria-label="Next image">→</button>
  `;
  document.body.append(lightbox);

  let lbItems = [];
  let lbIndex = 0;

  function renderLightbox() {
    const item = lbItems[lbIndex];
    if (!item) return;
    const img = lightbox.querySelector('img');
    const cap = lightbox.querySelector('figcaption');
    img.src = item.src;
    img.alt = item.title || 'Sheba campaign photograph';
    cap.textContent = `${String(lbIndex + 1).padStart(2, '0')} / ${String(lbItems.length).padStart(2, '0')} — ${item.title || ''}`;
    const showNav = lbItems.length > 1;
    lightbox.querySelector('.lightbox-prev').hidden = !showNav;
    lightbox.querySelector('.lightbox-next').hidden = !showNav;
  }

  window.openShebaLightbox = (items, startIndex = 0) => {
    lbItems = items;
    lbIndex = startIndex;
    renderLightbox();
    lightbox.showModal();
  };

  lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.querySelector('.lightbox-prev').addEventListener('click', () => {
    lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
    renderLightbox();
  });
  lightbox.querySelector('.lightbox-next').addEventListener('click', () => {
    lbIndex = (lbIndex + 1) % lbItems.length;
    renderLightbox();
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && lbItems.length > 1) {
      lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
      renderLightbox();
    } else if (e.key === 'ArrowRight' && lbItems.length > 1) {
      lbIndex = (lbIndex + 1) % lbItems.length;
      renderLightbox();
    }
  });

  // Global Footer (Streamlined Luxury Directory + Currency Selector)
  const footer = document.querySelector('.site-footer');
  if (footer) {
    footer.innerHTML = `
      <div class="footer-inner">
        <div class="footer-directory">
          <div class="footer-brand">
            <a class="logo footer-logo" href="index.html" aria-label="Sheba home">
              <img class="footer-logo-img" src="assets/brand/logos/sheba-logo-gold.png" alt="SHEBA — A Scent Beyond Time">
            </a>
            <p>Four crystal flacons born from Arabian legend. 100 ml Eau de Parfum.</p>
            <span class="footer-edition-badge">MAISON SHEBA · 100ML EAU DE PARFUM</span>
          </div>
          <nav aria-label="The Fragrances">
            <h3>THE FRAGRANCES</h3>
            <a href="product.html?fragrance=intrigue-pink">I. Intrigue ↗</a>
            <a href="product.html?fragrance=dynasty-green">II. Dynasty ↗</a>
            <a href="product.html?fragrance=intense-gold">III. Intense ↗</a>
            <a href="product.html?fragrance=enigma-peach">IV. Enigma ↗</a>
          </nav>
          <nav aria-label="Explore Sheba">
            <h3>EXPLORE</h3>
            <a href="index.html#worlds">The four worlds</a>
            <a href="index.html#collection">Follow your fascination</a>
            <a href="index.html#table">The Perfumer’s Majlis</a>
            <a href="index.html#muses">Muses &amp; emblems</a>
            <a href="index.html#ritual">The unboxing ritual</a>
          </nav>
          <nav aria-label="The Maison">
            <h3>THE MAISON</h3>
            <a href="index.html#finder">Find your world</a>
            <a href="index.html#page-top">Back to arrival</a>
          </nav>
        </div>

        <div class="footer-concierge">
          <div class="footer-concierge-copy">
            <img class="concierge-emblem" src="assets/brand/logos/sheba-emblem-gold.png" alt="" aria-hidden="true">
            <div>
              <h3>Where would you rather <em>disappear?</em></h3>
              <p>Choose the palace, garden, river or candlelit salon that calls to you.</p>
            </div>
          </div>
          <a class="btn btn-outline-gold" href="index.html#finder">FIND YOUR WORLD ↗</a>
        </div>

        <div class="footer-end">
          <div class="footer-end-left">
            <div id="footer-currency-slot"></div>
            <small>© ${new Date().getFullYear()} Maison Sheba. All rights reserved.</small>
          </div>
          <a class="back-top-link" href="#page-top">Back to top ↑</a>
        </div>
      </div>
    `;

    buildCurrencyControl(footer.querySelector('#footer-currency-slot'), 'footer');

    // Tuck floating controls out of the way when the footer enters view (keeps bottom-left invite badge visible)
    if ('IntersectionObserver' in window) {
      const floatingEls = document.querySelectorAll('.floating-launcher, .sticky-left-tab');
      if (floatingEls.length) {
        const footerObs = new IntersectionObserver(
          (entries) => {
            const hidden = entries[0].isIntersecting;
            floatingEls.forEach((el) => el.classList.toggle('is-tucked', hidden));
          },
          { threshold: 0.08 }
        );
        footerObs.observe(footer);
      }
    }
  }

  // =========================================================================
  // SCROLL-END PRIVATE INVITATION POPUP + PERSISTENT BOTTOM-LEFT BADGE
  // =========================================================================
  const INVITE_DISMISSED_KEY = 'sheba_invite_dismissed';
  const INVITE_SUBSCRIBED_KEY = 'sheba_invite_subscribed';

  const inviteDialog = document.createElement('dialog');
  inviteDialog.id = 'sheba-invite-dialog';
  inviteDialog.className = 'invite-dialog';
  inviteDialog.setAttribute('aria-labelledby', 'invite-dialog-title');
  inviteDialog.innerHTML = `
    <button class="dialog-close" type="button" aria-label="Hide invitation">×</button>
    <p class="eyebrow">MAISON SHEBA · PRIVATE ARCHIVE</p>
    <h3 id="invite-dialog-title">Receive the next <em>release.</em></h3>
    <p class="invite-copy">Join our private list for restock dates and new chapters. No spam, unsubscribe anytime.</p>
    <form class="invite-form">
      <label class="sr-only" for="invite-email">Email address</label>
      <input id="invite-email" type="email" autocomplete="email" placeholder="Enter your email address" required>
      <button class="btn btn-gold btn-full" type="submit">JOIN THE ARCHIVE →</button>
      <p class="invite-status" role="status"></p>
    </form>
  `;
  document.body.append(inviteDialog);

  const inviteBadge = document.createElement('button');
  inviteBadge.id = 'sheba-invite-badge';
  inviteBadge.type = 'button';
  inviteBadge.className = 'invite-floating-badge';
  inviteBadge.setAttribute('aria-label', 'Open Maison Sheba private invitation signup');
  inviteBadge.innerHTML = `<span class="invite-badge-star" aria-hidden="true">✦</span><span>PRIVATE INVITATION</span>`;
  inviteBadge.hidden = true;
  document.body.append(inviteBadge);

  const isSubscribed = () => {
    try {
      return localStorage.getItem(INVITE_SUBSCRIBED_KEY) === '1';
    } catch {
      return false;
    }
  };

  const wasDismissed = () => {
    try {
      return sessionStorage.getItem(INVITE_DISMISSED_KEY) === '1';
    } catch {
      return false;
    }
  };

  function showInviteBadge() {
    if (!isSubscribed()) inviteBadge.hidden = false;
  }

  function dismissInvite() {
    if (inviteDialog.open) inviteDialog.close();
    try {
      sessionStorage.setItem(INVITE_DISMISSED_KEY, '1');
    } catch {}
    showInviteBadge();
  }

  inviteDialog.querySelector('.dialog-close').addEventListener('click', dismissInvite);
  inviteDialog.addEventListener('click', (e) => {
    if (e.target === inviteDialog) dismissInvite();
  });
  inviteDialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    dismissInvite();
  });

  inviteBadge.addEventListener('click', () => {
    inviteBadge.hidden = true;
    inviteDialog.showModal();
  });

  inviteDialog.querySelector('.invite-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const statusEl = inviteDialog.querySelector('.invite-status');
    const email = inviteDialog.querySelector('#invite-email').value.trim();
    const result = archive ? await archive.submitLead({ type: 'newsletter', email }) : { ok: true };
    if (!result.ok) {
      statusEl.textContent = result.message;
      return;
    }
    try {
      localStorage.setItem(INVITE_SUBSCRIBED_KEY, '1');
    } catch {}
    statusEl.textContent = 'Welcome to Maison Sheba. Your invitation is reserved.';
    form.reset();
    inviteBadge.hidden = true;
    setTimeout(() => {
      if (inviteDialog.open) inviteDialog.close();
    }, 1800);
  });

  if (!isSubscribed()) {
    if (wasDismissed()) {
      showInviteBadge();
    } else if (footer) {
      let triggered = false;
      const checkScrollEnd = () => {
        if (triggered || window.scrollY < 400) return;
        const rect = footer.getBoundingClientRect();
        if (rect.height > 0 && rect.top <= window.innerHeight * 0.92) {
          triggered = true;
          window.removeEventListener('scroll', checkScrollEnd);
          if (!document.querySelector('dialog[open]') && !isSubscribed() && !wasDismissed()) {
            inviteDialog.showModal();
          } else {
            showInviteBadge();
          }
        }
      };
      window.addEventListener('scroll', checkScrollEnd, { passive: true });
    }
  }

  refreshDeclarativePrices();
})();
