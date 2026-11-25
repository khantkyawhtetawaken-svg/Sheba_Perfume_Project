(() => {
  const archive = window.SHEBA_ARCHIVE;
  if (!archive) return;
  const $ = (sel) => document.querySelector(sel);

  const params = new URLSearchParams(location.search);
  const requested = params.get('fragrance') || 'intrigue-pink';
  const f = archive.findBySlug(requested);

  if (!f) {
    $('#fragrance-missing').hidden = false;
    return;
  }

  $('#pdp-main').hidden = false;
  document.title = `${f.name} | SHEBA`;

  // =========================================================================
  // 1. ABOVE-THE-FOLD GALLERY & BUY-BOX
  // =========================================================================
  $('#pdp-chapter-roman').textContent = f.roman;
  $('#pdp-eyebrow').textContent = f.archiveNo || `SIGNATURE COLLECTION · CHAPTER ${f.roman}`;
  $('#pdp-title').textContent = f.name;
  $('#pdp-tagline').textContent = f.tag;
  $('#pdp-story').textContent = f.story;
  $('#pdp-aphorism').textContent = f.storyQuote;
  $('#pdp-character-line').textContent = f.characterLine;
  $('#pdp-status').textContent = f.status.toUpperCase();
  $('#pdp-edition').textContent = f.edition.toUpperCase();

  const emblemImg = $('#pdp-emblem-img');
  emblemImg.src = f.symbol.image;
  emblemImg.alt = f.symbol.name;
  $('#pdp-emblem-name').textContent = f.symbol.name;
  $('#pdp-emblem-story').textContent = f.symbol.story;

  $('#pdp-val-presence').textContent = f.presence;
  $('#pdp-val-worn').textContent = f.bestWorn.split('.')[0] + '.';
  $('#pdp-val-totem').textContent = f.totem.name;

  // Bottom teaser card (links to Campaign Film if available, else World Architecture)
  const teaserCard = $('#pdp-teaser-card');
  if (f.films.length) {
    teaserCard.href = '#film';
    $('#pdp-teaser-thumb').src = f.films[0].poster;
    $('#pdp-teaser-thumb').alt = f.films[0].title;
    $('#pdp-teaser-eyebrow').textContent = `CHAPTER ${f.roman} · CAMPAIGN FILM`;
    $('#pdp-teaser-title').textContent = `Watch ${f.name} in motion`;
  } else {
    teaserCard.href = '#world';
    $('#pdp-teaser-thumb').src = f.environments[0].src;
    $('#pdp-teaser-thumb').alt = f.worldTitle;
    $('#pdp-teaser-eyebrow').textContent = `CHAPTER ${f.roman} · FIVE ARCHITECTURAL VIEWS`;
    $('#pdp-teaser-title').textContent = `Step inside ${f.worldTitle}`;
  }

  // Gallery thumbnails & counter
  const heroImg = $('#pdp-hero-img');
  const thumbsWrap = $('#pdp-thumbs');
  const counterEl = $('#pdp-gallery-counter');
  const thumbBtns = [];

  function selectGallerySlide(idx) {
    const slide = f.gallery[idx];
    heroImg.src = slide.src;
    heroImg.alt = `Sheba ${f.name} — ${slide.label}`;
    const isStudioPack = /hero|reflection|spices|studio/i.test(slide.src);
    heroImg.classList.toggle('contain-mode', isStudioPack);
    counterEl.innerHTML = `${String(idx + 1).padStart(2, '0')} <span>/ 0${f.gallery.length}</span>`;
    thumbBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
  }

  f.gallery.forEach((slide, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pdp-thumb';
    btn.setAttribute('aria-label', slide.label);
    btn.innerHTML = `<img src="${slide.src}" alt="" loading="lazy">`;
    btn.addEventListener('click', () => selectGallerySlide(idx));
    thumbsWrap.append(btn);
    thumbBtns.push(btn);
  });
  selectGallerySlide(0);

  // Price & Save/Notify syncing across Buy-box, Closing band, and Sticky Tab
  function syncPriceAndActions() {
    const priceText = archive.formatPrice(f.priceAED);
    const isSaved = archive.getSaved().includes(f.slug);
    const priceEl = $('#pdp-price');
    if (priceEl) {
      priceEl.dataset.priceAed = String(f.priceAED);
      priceEl.textContent = priceText;
    }
    $('#pdp-notify-left').textContent = `${f.name.toUpperCase()} · 100ML · ${f.status.toUpperCase()}`;
    $('#pdp-notify-right').textContent = `NOTIFY ME · ${priceText}`;
    $('#pdp-save-left').textContent = isSaved ? `${f.name.toUpperCase()} SAVED` : 'KEEP IN YOUR SELECTION';
    $('#pdp-save-right').textContent = isSaved ? 'SAVED IN FAVOURITES ✓' : 'SAVE TO FAVOURITES ♥';

    const closingPrice = $('#pdp-closing-price');
    if (closingPrice) {
      closingPrice.dataset.priceAed = String(f.priceAED);
      closingPrice.textContent = priceText;
    }
    $('#pdp-closing-notify').textContent = `NOTIFY ME ON RESTOCK · ${priceText} →`;
    $('#pdp-closing-save').textContent = isSaved ? 'SAVED IN FAVOURITES ✓' : 'SAVE TO FAVOURITES ♥';
    $('#sticky-left-icon').textContent = '+';
    $('#sticky-left-text').textContent = `NOTIFY ME · ${priceText}`;
  }

  const toggleSave = () => archive.toggleSaved(f.slug);
  const openNotify = () => {
    if (window.openShebaNotify) window.openShebaNotify(f);
  };
  $('#pdp-save-btn').addEventListener('click', toggleSave);
  $('#pdp-closing-save').addEventListener('click', toggleSave);
  $('#pdp-notify-btn').addEventListener('click', openNotify);
  $('#pdp-closing-notify').addEventListener('click', openNotify);
  $('#sticky-left-tab').addEventListener('click', openNotify);
  document.addEventListener('sheba:saved-changed', syncPriceAndActions);
  document.addEventListener('sheba:currency-changed', syncPriceAndActions);
  syncPriceAndActions();

  // Show left-edge sticky tab after scrolling past hero
  const stickyTab = $('#sticky-left-tab');
  const heroSection = $('#product');
  if (stickyTab && heroSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        stickyTab.classList.toggle('visible', !entries[0].isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(heroSection);
  }

  // =========================================================================
  // 2. MANIFESTO STRIP
  // =========================================================================
  $('#pdp-manifesto-1').textContent = f.presence.toUpperCase();
  $('#pdp-manifesto-3').textContent = `${f.worldTitle.toUpperCase()} · MUSE ${f.muse.name.toUpperCase()}`;

  // =========================================================================
  // 3. ARCHITECTURAL ENVIRONMENTS (04 - environment)
  // =========================================================================
  $('#pdp-vertical-label').textContent = `MAISON SHEBA · CHAPTER ${f.roman} · ${f.name.toUpperCase()}`;
  $('#pdp-world-title').innerHTML = `${f.worldTitle.replace(/(\S+)$/, '<em>$1.</em>')}`;
  $('#pdp-world-story').textContent = f.worldStory;

  const worldImg = $('#pdp-world-img');
  const roomsGrid = $('#pdp-rooms-grid');
  const roomBtns = [];

  function selectRoom(idx) {
    const room = f.environments[idx];
    worldImg.src = room.src;
    worldImg.alt = `${f.name} — ${room.title}`;
    $('#pdp-world-eyebrow').textContent = `04 ENVIRONMENTS · VIEW 0${idx + 1} OF 0${f.environments.length} · ${room.title.toUpperCase()}`;
    roomBtns.forEach((b, i) => b.setAttribute('aria-selected', String(i === idx)));
  }

  f.environments.forEach((room, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pdp-room-btn';
    b.setAttribute('role', 'tab');
    b.innerHTML = `<small>VIEW 0${idx + 1}</small><span>${room.title}</span>`;
    b.addEventListener('click', () => selectRoom(idx));
    roomsGrid.append(b);
    roomBtns.push(b);
  });
  selectRoom(0);

  // =========================================================================
  // 4. OLFACTORY PYRAMID — "One fragrance. Three acts." (03 - supporting elements)
  // =========================================================================
  const timelineLabel = $('#pdp-scent-timeline-label');
  timelineLabel.innerHTML = `
    <span>${f.acts[0].title}</span><i></i>
    <span>${f.acts[1].title}</span><i></i>
    <span>${f.acts[2].title}</span>
  `;

  const actsList = $('#pdp-acts-list');
  const actBtns = [];

  function selectAct(idx) {
    const act = f.acts[idx];
    const img = $('#pdp-act-img');
    img.src = act.image;
    img.alt = act.imageAlt;
    $('#pdp-act-cap-left').textContent = `ACT ${act.roman} · ${act.title.toUpperCase()}`;
    $('#pdp-act-cap-right').textContent = `0${idx + 1} / 03`;
    actBtns.forEach((b, i) => b.setAttribute('aria-selected', String(i === idx)));
  }

  f.acts.forEach((act, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pdp-act-btn';
    b.setAttribute('role', 'tab');
    b.innerHTML = `
      <span class="pdp-act-circle">${act.roman}</span>
      <div>
        <span class="pdp-act-meta">ACT ${act.roman} · ${act.title.toUpperCase()} (${act.phase.toUpperCase()})</span>
        <span class="pdp-act-notes">${act.notes}</span>
        <span class="pdp-act-desc">${act.detail}</span>
      </div>
    `;
    b.addEventListener('click', () => selectAct(idx));
    actsList.append(b);
    actBtns.push(b);
  });
  selectAct(0);

  $('#pdp-cadence-bar').textContent = f.closingCadence;
  $('#pdp-wear-presence').textContent = f.presence;
  $('#pdp-wear-statement').textContent = f.presenceStatement;
  $('#pdp-wear-when').textContent = f.bestWorn.split('.')[0];
  $('#pdp-wear-emblem').textContent = f.symbol.name;

  // =========================================================================
  // 5. MUSE, SYMBOL & TOTEM CHRONICLE (01 - character, 02 - symbol, 03 - creature)
  // =========================================================================
  $('#pdp-chronicle-sub').textContent = f.archiveSubtitle
    ? `${f.archiveSubtitle} — meet ${f.muse.name}, the emblem of ${f.symbol.name}, and ${f.totem.name}.`
    : `Meet ${f.muse.name}, the emblem of ${f.symbol.name}, and the creature that moves through ${f.worldTitle}.`;
  $('#pdp-gold-bar-label').textContent = f.storybook ? f.storybook.editionLabel : `CHAPTER ${f.roman} · THE EMBLEM`;
  $('#pdp-gold-bar-title').textContent = f.storybook ? f.storybook.title : f.symbol.name;

  const chronSym = $('#pdp-chronicle-symbol');
  chronSym.src = f.symbol.image;
  chronSym.alt = f.symbol.name;
  $('#pdp-chronicle-symbol-name').textContent = f.inspirationTitle;
  $('#pdp-chronicle-symbol-desc').textContent = f.symbol.story;
  $('#pdp-inspiration').textContent = f.inspiration;

  const personalityGrid = $('#pdp-personality-grid');
  if (personalityGrid && f.personality) {
    personalityGrid.replaceChildren();
    f.personality.forEach(([label, val]) => {
      const chip = document.createElement('div');
      chip.className = 'pdp-personality-chip';
      chip.innerHTML = `<span>${label}</span><strong>${val}</strong>`;
      personalityGrid.append(chip);
    });
  }

  // Secret Archive Storybook Reader (when chapter has full legend, e.g., Archive No. 02 · The Forbidden Portrait)
  const openStoryBtn = $('#pdp-open-storybook');
  const goldBarSig = $('#pdp-gold-bar-sig');
  const storyDialog = $('#storybook-dialog');
  if (f.storybook && openStoryBtn && storyDialog) {
    openStoryBtn.hidden = false;
    if (goldBarSig) goldBarSig.hidden = true;
    const sb = f.storybook;
    $('#storybook-symbol').src = f.symbol.image;
    $('#storybook-symbol').alt = f.symbol.name;
    $('#storybook-edition').textContent = sb.editionLabel;
    $('#storybook-title').textContent = sb.title;
    $('#storybook-subtitle').textContent = sb.subtitle;
    $('#storybook-opening').textContent = `“${sb.openingLine}”`;
    const bodyWrap = $('#storybook-body');
    bodyWrap.replaceChildren();
    sb.paragraphs.forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      bodyWrap.append(p);
    });
    const pillarsWrap = $('#storybook-pillars');
    pillarsWrap.replaceChildren();
    sb.pillars.forEach(([title, desc]) => {
      const card = document.createElement('div');
      card.className = 'storybook-pillar';
      card.innerHTML = `<strong>${title}</strong><span>${desc}</span>`;
      pillarsWrap.append(card);
    });
    $('#storybook-specs').textContent = sb.bookSpecs;
    $('#storybook-disclaimer').textContent = sb.disclaimer;

    openStoryBtn.addEventListener('click', () => storyDialog.showModal());
    storyDialog.querySelector('.dialog-close')?.addEventListener('click', () => storyDialog.close());
    storyDialog.addEventListener('click', (e) => {
      if (e.target === storyDialog) storyDialog.close();
    });
  }

  $('#pdp-lore-muse-title').textContent = `The Muse — ${f.muse.name}`;
  $('#pdp-lore-muse-desc').textContent = `${f.muse.role}. “${f.muse.quote}”`;
  $('#pdp-lore-emblem-title').textContent = `The Emblem — ${f.symbol.name}`;
  $('#pdp-lore-emblem-desc').textContent = f.symbol.story;
  $('#pdp-lore-totem-title').textContent = `The Totem — ${f.totem.name}`;
  $('#pdp-lore-totem-desc').textContent = f.totem.story;

  const totemImg = $('#pdp-totem-img');
  totemImg.src = f.totem.sprite;
  totemImg.alt = f.totem.name;
  $('#pdp-totem-name').textContent = f.totem.name;
  $('#pdp-totem-story').textContent = f.totem.story;

  const museImg = $('#pdp-muse-img');
  const viewButtons = [
    { el: $('#btn-view-portrait'), src: f.muse.portrait, alt: `${f.muse.name} portrait for Sheba ${f.name}` },
    { el: $('#btn-view-sheet'), src: f.muse.sheet, alt: `${f.muse.name} character study sheet` },
    { el: $('#btn-view-emblem-scene'), src: f.symbol.scene, alt: `${f.symbol.name} in ${f.worldTitle}` },
  ];

  function selectMuseView(idx) {
    museImg.src = viewButtons[idx].src;
    museImg.alt = viewButtons[idx].alt;
    viewButtons.forEach((v, i) => v.el.setAttribute('aria-pressed', String(i === idx)));
  }
  viewButtons.forEach((v, i) => v.el.addEventListener('click', () => selectMuseView(i)));
  selectMuseView(0);

  // =========================================================================
  // 6. THE OBJECT — 6-MOMENT UNBOXING SHOWCASE (20 - products)
  // =========================================================================
  let unboxIdx = 0;
  $('#pdp-object-eyebrow').textContent = `THE OBJECT · ${f.name.toUpperCase()}`;
  const unboxThumbsWrap = $('#pdp-unbox-thumbs');
  const unboxTabBtns = [];

  function selectUnbox(idx) {
    unboxIdx = idx;
    const item = f.unboxing[idx];
    const img = $('#pdp-unbox-img');
    img.src = item.src;
    img.alt = `Sheba ${f.name} — ${item.short}`;
    $('#pdp-unbox-count').textContent = `${item.step} / 0${f.unboxing.length}`;
    $('#pdp-unbox-eyebrow').textContent = `MOMENT ${item.step} — 0${f.unboxing.length} · ${item.short.toUpperCase()}`;
    $('#pdp-unbox-num').textContent = item.step;
    $('#pdp-unbox-title').textContent = item.title;
    $('#pdp-unbox-desc').textContent = item.desc;
    unboxTabBtns.forEach((b, i) => b.setAttribute('aria-selected', String(i === idx)));
  }

  f.unboxing.forEach((item, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pdp-unbox-tab';
    b.setAttribute('role', 'tab');
    b.innerHTML = `
      <img src="${item.src}" alt="" loading="lazy">
      <div><small>${item.step}</small><span>${item.short}</span></div>
    `;
    b.addEventListener('click', () => selectUnbox(idx));
    unboxThumbsWrap.append(b);
    unboxTabBtns.push(b);
  });

  $('#pdp-unbox-prev').addEventListener('click', () => {
    selectUnbox((unboxIdx - 1 + f.unboxing.length) % f.unboxing.length);
  });
  $('#pdp-unbox-next').addEventListener('click', () => {
    selectUnbox((unboxIdx + 1) % f.unboxing.length);
  });
  selectUnbox(0);

  // =========================================================================
  // 7. CAMPAIGN FILM THEATER (18 - promos)
  // =========================================================================
  if (f.films.length) {
    const filmSec = $('#film');
    const video = $('#pdp-film-video');
    const switcher = $('#pdp-film-switcher');
    filmSec.hidden = false;

    function loadFilm(idx) {
      const item = f.films[idx];
      video.pause();
      video.poster = item.poster;
      video.src = encodeURI(item.src);
      switcher.querySelectorAll('button').forEach((b, i) => {
        b.setAttribute('aria-pressed', String(i === idx));
      });
    }

    if (f.films.length > 1) {
      f.films.forEach((item, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'filter-btn';
        b.textContent = `Film ${idx === 0 ? 'I' : 'II'}`;
        b.addEventListener('click', () => loadFilm(idx));
        switcher.append(b);
      });
    }
    loadFilm(0);
  }

  // =========================================================================
  // 8. EDITORIAL VISUAL LOOKBOOK (05 - visuals)
  // =========================================================================
  const lookbookGrid = $('#pdp-lookbook-grid');
  f.visuals.forEach((v, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'pdp-lookbook-card';
    card.innerHTML = `
      <img src="${v.src}" alt="Sheba ${f.name} — ${v.title}" loading="lazy">
      <span>${String(idx + 1).padStart(2, '0')} · ${v.title}</span>
    `;
    card.addEventListener('click', () => {
      if (window.openShebaLightbox) {
        window.openShebaLightbox(
          f.visuals.map((item) => ({ src: item.src, title: `${f.name} — ${item.title}` })),
          idx
        );
      }
    });
    lookbookGrid.append(card);
  });

  // =========================================================================
  // 9. TABBED FRAGRANCE GUIDE & FAQ CONCIERGE (Live Currency Aware)
  // =========================================================================
  $('#pdp-faq-img').src = f.gallery[1].src;
  $('#pdp-faq-img').alt = `Sheba ${f.name} flacon with signature notes`;
  $('#pdp-faq-card-name').textContent = f.name;

  function buildFaqData() {
    const cur = archive.getCurrency();
    const priceText = archive.formatPrice(f.priceAED, cur);
    return {
      fragrance: [
        {
          q: `How does ${f.name} unfold on the skin?`,
          a: `${f.story} Its three acts move from ${f.acts[0].title} (${f.acts[0].notes}) through ${f.acts[1].title} (${f.acts[1].notes}) into ${f.acts[2].title} (${f.acts[2].notes}).`,
        },
        {
          q: `When is ${f.name} best worn?`,
          a: `${f.bestWorn} ${f.presenceStatement}`,
        },
        {
          q: 'What concentration and bottle size is this fragrance?',
          a: `${f.name} is presented as ${f.edition}, housed in a fluted crystal flacon with a faceted stopper, gold collar and embossed velvet coffret.`,
        },
      ],
      world: [
        {
          q: `Who is the muse of ${f.name}?`,
          a: `${f.muse.name} — ${f.muse.role}. Her chapter is set inside ${f.worldTitle}, captured across five architectural views and campaign frames.`,
        },
        {
          q: `What does ${f.symbol.name} represent?`,
          a: f.inspiration,
        },
        {
          q: `Why does ${f.totem.name} appear in the visuals?`,
          a: f.totem.story,
        },
      ],
      availability: [
        {
          q: `What is the price of ${f.name}?`,
          a: `${f.name} (100 ml Eau de Parfum) is priced at ${priceText} (base price AED ${f.priceAED}). Use the currency selector in the header or footer to view prices in your preferred currency.`,
        },
        {
          q: `Is ${f.name} currently available to order?`,
          a: `${f.name} is currently sold out. Click “Notify Me” to join our priority waitlist and be notified first when the next batch is released.`,
        },
        {
          q: 'Can I explore the other Sheba fragrances?',
          a: 'Yes — explore Intrigue Pink, Dynasty Green, Intense Gold, and Enigma Peach below or return to the collection homepage.',
        },
      ],
    };
  }

  const faqList = $('#pdp-faq-list');
  const faqTabs = document.querySelectorAll('.pdp-faq-tab');
  let activeFaqCategory = 'fragrance';

  function renderFaq(category) {
    activeFaqCategory = category;
    const faqData = buildFaqData();
    const items = faqData[category] || [];
    faqList.replaceChildren();
    items.forEach((item, idx) => {
      const wrap = document.createElement('div');
      wrap.className = 'faq-item';
      const isOpen = idx === 0;
      wrap.innerHTML = `
        <button class="faq-trigger" type="button" aria-expanded="${isOpen}">
          <span class="faq-num">0${idx + 1}</span>
          <span class="faq-q">${item.q}</span>
          <span class="faq-sign" aria-hidden="true">${isOpen ? '−' : '+'}</span>
        </button>
        <div class="faq-panel" ${isOpen ? '' : 'hidden'}>${item.a}</div>
      `;
      const trig = wrap.querySelector('.faq-trigger');
      const panel = wrap.querySelector('.faq-panel');
      const sign = wrap.querySelector('.faq-sign');
      trig.addEventListener('click', () => {
        const next = trig.getAttribute('aria-expanded') !== 'true';
        trig.setAttribute('aria-expanded', String(next));
        panel.hidden = !next;
        sign.textContent = next ? '−' : '+';
      });
      faqList.append(wrap);
    });
    faqTabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.faq === category)));
  }

  faqTabs.forEach((t) => t.addEventListener('click', () => renderFaq(t.dataset.faq)));
  document.addEventListener('sheba:currency-changed', () => renderFaq(activeFaqCategory));
  renderFaq('fragrance');

  // =========================================================================
  // 10. CONTINUE EXPLORING CROSS-SELL (Other 3 Chapters)
  // =========================================================================
  const moreGrid = $('#pdp-more-grid');
  archive.fragrances
    .filter((other) => other.slug !== f.slug)
    .forEach((other) => {
      const card = document.createElement('a');
      card.className = 'world-card';
      card.href = archive.productUrl(other);
      card.innerHTML = `
        <div class="world-card-media">
          <span class="card-roman">${other.roman}</span>
          <span class="card-sold-badge">${other.status}</span>
          <img class="primary-img" src="${other.muse.portrait}" alt="Sheba ${other.name} portrait" loading="lazy">
          <img class="alt-img" src="${other.gallery[1].src}" alt="" loading="lazy">
        </div>
        <div class="world-card-footer">
          <div style="width:100%">
            <h3>${other.name}</h3>
            <span class="world-card-meta">${other.shortNotes}</span>
            <div class="world-card-price-row">
              <span class="world-card-price" data-price-aed="${other.priceAED}">${archive.formatPrice(other.priceAED)}</span>
              <span class="world-card-cta">DISCOVER →</span>
            </div>
          </div>
        </div>
      `;
      moreGrid.append(card);
    });

  // =========================================================================
  // 11. CLOSING WARM PARCHMENT BAND
  // =========================================================================
  $('#pdp-closing-img').src = f.unboxing[2].src;
  $('#pdp-closing-img').alt = `Sheba ${f.name} open presentation coffret`;
  $('#pdp-closing-eyebrow').textContent = `${f.archiveNo || `CHAPTER ${f.roman}`} · ${f.name.toUpperCase()}`;
  $('#pdp-closing-title').innerHTML = `${f.signature.replace(/(\S+)$/, '<em>$1</em>')}`;
  $('#pdp-closing-copy').textContent = `${f.tag} ${f.closingCadence}`;
  $('#pdp-closing-status').textContent = `${f.edition.toUpperCase()} · ${f.status.toUpperCase()}`;
})();
