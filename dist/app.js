(() => {
  const archive = window.SHEBA_ARCHIVE;
  if (!archive) return;
  const { fragrances } = archive;
  const $ = (sel) => document.querySelector(sel);

  // =========================================================================
  // 1. FOUR WORLDS PORTRAIT GRID (#worlds-grid + #worlds-index-links)
  // =========================================================================
  const worldsGrid = $('#worlds-grid');
  const indexLinks = $('#worlds-index-links');

  if (worldsGrid) {
    fragrances.forEach((f, idx) => {
      const card = document.createElement('a');
      card.className = 'world-card';
      card.href = archive.productUrl(f);
      card.innerHTML = `
        <div class="world-card-media">
          <span class="card-roman">${f.roman}</span>
          <span class="card-sold-badge">${f.status}</span>
          <img class="primary-img" src="${f.muse.portrait}" alt="Sheba ${f.name} campaign portrait featuring ${f.muse.name}" loading="lazy">
          <img class="alt-img" src="${f.gallery[1].src}" alt="" loading="lazy">
        </div>
        <div class="world-card-footer">
          <div style="width:100%">
            <h3>${f.name}</h3>
            <span class="world-card-meta">${f.worldTitle} · ${f.symbol.name}</span>
            <div class="world-card-price-row">
              <span class="world-card-price" data-price-aed="${f.priceAED}">${archive.formatPrice(f.priceAED)}</span>
              <span class="world-card-cta">DISCOVER →</span>
            </div>
          </div>
        </div>
      `;
      worldsGrid.append(card);

      if (indexLinks) {
        if (idx === 0) {
          const lead = document.createElement('span');
          lead.textContent = 'Explore by chapter:';
          indexLinks.append(lead);
        }
        const a = document.createElement('a');
        a.href = archive.productUrl(f);
        a.textContent = `${f.roman}. ${f.name}`;
        indexLinks.append(a);
        if (idx < fragrances.length - 1) {
          const sep = document.createElement('span');
          sep.setAttribute('aria-hidden', 'true');
          sep.textContent = '·';
          indexLinks.append(sep);
        }
      }
    });
  }

  // =========================================================================
  // 2. FEATURED CHAPTER CAROUSEL + ARCHIVE SHELF STRIP (#collection)
  // =========================================================================
  let carouselIdx = 0;
  const tabsWrap = $('#carousel-tabs');
  const carouselTabEls = [];

  if (tabsWrap) {
    fragrances.forEach((f, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'carousel-tab';
      btn.setAttribute('role', 'tab');
      btn.innerHTML = `
        <span class="carousel-tab-num">${f.index}</span>
        <span class="carousel-tab-name">${f.name}</span>
        <span class="carousel-tab-sub">${f.subtitle}</span>
      `;
      btn.addEventListener('click', () => renderCarousel(i));
      tabsWrap.append(btn);
      carouselTabEls.push(btn);
    });

    const arrows = document.createElement('div');
    arrows.className = 'carousel-arrows';
    arrows.innerHTML = `
      <button class="circle-btn" id="carousel-prev" type="button" aria-label="Previous fragrance">←</button>
      <button class="circle-btn" id="carousel-next" type="button" aria-label="Next fragrance">→</button>
    `;
    tabsWrap.append(arrows);
    arrows.querySelector('#carousel-prev').addEventListener('click', () => {
      renderCarousel((carouselIdx - 1 + fragrances.length) % fragrances.length);
    });
    arrows.querySelector('#carousel-next').addEventListener('click', () => {
      renderCarousel((carouselIdx + 1) % fragrances.length);
    });
  }

  const mobileVideoMQ = window.matchMedia('(max-width: 860px)');

  function renderCarousel(idx) {
    carouselIdx = idx;
    const f = fragrances[idx];
    const img = $('#carousel-img');
    const vid = $('#carousel-video');
    if (vid && f.carouselVideo) {
      const targetSrc = mobileVideoMQ.matches ? f.carouselVideo.mobile : f.carouselVideo.desktop;
      vid.poster = f.carouselVideo.poster || f.visuals[0].src;
      if (vid.dataset.currentSrc !== targetSrc) {
        vid.dataset.currentSrc = targetSrc;
        vid.src = targetSrc;
        vid.load();
      }
      vid.hidden = false;
      vid.style.display = 'block';
      if (img) {
        img.hidden = true;
        img.style.display = 'none';
      }
      vid.play().catch(() => {});
    } else {
      if (vid) {
        vid.pause();
        vid.hidden = true;
        vid.style.display = 'none';
      }
      if (img) {
        img.hidden = false;
        img.style.display = 'block';
        img.src = f.visuals[0].src;
        img.alt = `Sheba ${f.name} — ${f.worldTitle}`;
      }
    }
    $('#carousel-caption').textContent = f.storyQuote || f.worldCaption;
    $('#carousel-counter').textContent = `${f.index} / 0${fragrances.length}`;
    $('#carousel-eyebrow').textContent = f.archiveNo || `CHAPTER ${f.roman} · ${f.status.toUpperCase()} ARCHIVE`;
    const sym = $('#carousel-symbol');
    sym.src = f.symbol.image;
    sym.alt = f.symbol.name;
    $('#carousel-name').textContent = f.name;
    $('#carousel-story').textContent = f.story;
    $('#carousel-notes').textContent = f.characterLine;
    const priceEl = $('#carousel-price');
    if (priceEl) {
      priceEl.dataset.priceAed = String(f.priceAED);
      priceEl.textContent = archive.formatPrice(f.priceAED);
    }
    $('#carousel-muse').textContent = f.muse.name;
    $('#carousel-totem').textContent = f.totem.name;
    $('#carousel-status').textContent = f.status.toUpperCase();
    $('#carousel-cta').href = archive.productUrl(f);
    $('#carousel-cta-label').textContent = `DISCOVER ${f.name.toUpperCase()}`;
    carouselTabEls.forEach((b, i) => b.setAttribute('aria-selected', String(i === idx)));
  }

  if (tabsWrap) {
    renderCarousel(0);
    mobileVideoMQ.addEventListener('change', () => renderCarousel(carouselIdx));

    // Touch swipe support (left/right) on the Follow Your Fascination stage
    const stage = $('.carousel-stage');
    if (stage) {
      let touchStartX = 0;
      let touchStartY = 0;
      stage.addEventListener(
        'touchstart',
        (e) => {
          if (e.touches.length !== 1) return;
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        },
        { passive: true }
      );
      stage.addEventListener(
        'touchend',
        (e) => {
          if (!e.changedTouches.length) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
            const nextIdx =
              dx < 0
                ? (carouselIdx + 1) % fragrances.length
                : (carouselIdx - 1 + fragrances.length) % fragrances.length;
            renderCarousel(nextIdx);
          }
        },
        { passive: true }
      );
    }
  }

  // Part B: 4-Column Aligned Shelf Strip
  const shelfGrid = $('#shelf-strip-grid');
  if (shelfGrid) {
    fragrances.forEach((f) => {
      const a = document.createElement('a');
      a.className = 'shelf-link';
      a.href = archive.productUrl(f);
      a.innerHTML = `
        <div class="shelf-link-media">
          <img src="${f.shelfMobile || f.gallery[0].src}" alt="Sheba ${f.name} crystal flacon" loading="lazy">
        </div>
        <div class="shelf-link-body">
          <div class="shelf-link-top">
            <div>
              <span class="shelf-link-roman">${f.roman}</span>
              <span class="shelf-link-title">${f.name}</span>
            </div>
            <span aria-hidden="true">↗</span>
          </div>
          <span class="shelf-link-notes">${f.shortNotes}</span>
          <div class="shelf-link-foot">
            <span class="shelf-link-price"><span data-price-aed="${f.priceAED}">${archive.formatPrice(f.priceAED)}</span> <small>100ml</small></span>
            <span class="shelf-link-status">${f.status}</span>
          </div>
        </div>
      `;
      shelfGrid.append(a);
    });
  }

  // =========================================================================
  // 3. THE PERFUMER'S TABLE (Interactive 03 - supporting elements explorer)
  // =========================================================================
  let tableFragIdx = 0;
  let tableActIdx = 0;
  const tableGrid = $('#table-grid');
  const tableTileEls = [];

  if (tableGrid) {
    fragrances.forEach((f, i) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'table-tile';
      tile.innerHTML = `
        <span class="table-tile-roman">CHAPTER ${f.roman}</span>
        <img src="${f.acts[0].image}" alt="${f.acts[0].imageAlt}" loading="lazy">
        <h4>${f.name}</h4>
        <p>${f.presence}</p>
      `;
      tile.addEventListener('click', () => {
        tableFragIdx = i;
        tableActIdx = 0;
        tile.classList.remove('is-clicked');
        void tile.offsetWidth;
        tile.classList.add('is-clicked');
        renderPerfumerTable(true);
      });
      tableGrid.append(tile);
      tableTileEls.push(tile);
    });
  }

  function updateTableSaveButton() {
    const btn = $('#table-save-btn');
    if (!btn) return;
    const f = fragrances[tableFragIdx];
    const saved = archive.getSaved().includes(f.slug);
    btn.textContent = saved ? 'Saved in favourites ✓' : 'Save to favourites';
  }

  function triggerAnim(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function renderPerfumerTable(animate = false) {
    const f = fragrances[tableFragIdx];
    const act = f.acts[tableActIdx];
    $('#table-chapter').textContent = `CHAPTER ${f.roman} · ${archive.formatPrice(f.priceAED)} · ${f.status.toUpperCase()}`;
    const creature = $('#table-creature');
    creature.src = f.totem.sprite;
    creature.alt = f.totem.name;

    const noteImg = $('#table-note-img');
    noteImg.src = act.image;
    noteImg.alt = act.imageAlt;

    const nameEl = $('#table-name');
    const tagEl = $('#table-tag');
    const notesEl = $('#table-phase-notes');
    const descEl = $('#table-phase-desc');

    nameEl.textContent = f.name;
    tagEl.textContent = f.tag;
    notesEl.textContent = `${act.roman} · ${act.title.toUpperCase()} — ${act.notes}`;
    descEl.textContent = act.detail;
    $('#table-explore-link').href = archive.productUrl(f);

    if (animate) {
      triggerAnim(noteImg, 'is-animating-note');
      triggerAnim(creature, 'is-animating-note');
      triggerAnim(nameEl, 'is-animating-text');
      triggerAnim(notesEl, 'is-animating-text');
      triggerAnim(descEl, 'is-animating-text');
    }

    const phaseTabs = $('#table-phase-tabs');
    phaseTabs.replaceChildren();
    f.acts.forEach((a, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'table-phase-tab';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(idx === tableActIdx));
      b.textContent = a.title;
      b.addEventListener('click', () => {
        tableActIdx = idx;
        renderPerfumerTable(true);
      });
      phaseTabs.append(b);
    });

    tableTileEls.forEach((t, idx) => t.setAttribute('aria-pressed', String(idx === tableFragIdx)));
    updateTableSaveButton();
  }

  $('#table-save-btn')?.addEventListener('click', () => {
    archive.toggleSaved(fragrances[tableFragIdx].slug);
  });
  document.addEventListener('sheba:saved-changed', updateTableSaveButton);
  document.addEventListener('sheba:currency-changed', () => {
    if (tabsWrap) renderCarousel(carouselIdx);
    if (tableGrid) renderPerfumerTable();
  });
  if (tableGrid) renderPerfumerTable();

  // =========================================================================
  // 3B. SECRET GARDEN SCROLL-DRIVEN BOTANICAL REVEAL (#garden-track / #table)
  // =========================================================================
  const gardenTrack = $('#garden-track');
  const gardenStage = $('#table');
  const gardenStepBtn = $('#garden-step-btn');

  if (gardenTrack && gardenStage) {
    const reducedMotionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compactMQ = window.matchMedia('(max-width: 1120px)');
    let forceOpen = false;
    let rafId = 0;

    function clamp01(v) {
      return v < 0 ? 0 : v > 1 ? 1 : v;
    }

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function updateGardenScroll() {
      rafId = 0;
      if (reducedMotionMQ.matches || forceOpen) {
        gardenStage.style.setProperty('--garden-open', '1');
        gardenStage.dataset.gardenOpen = 'true';
        return;
      }

      const rect = gardenTrack.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      let raw = 0;

      if (compactMQ.matches) {
        // Mobile / tablet: smoothly open as section enters viewport
        raw = clamp01((vh * 0.88 - rect.top) / (vh * 0.58));
      } else {
        // Desktop sticky track: 0 at arrival, smoothly parts to 1 across first 65% of sticky travel
        const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 82;
        const travel = Math.max(1, rect.height - (vh - headerH));
        const scrolled = headerH - rect.top;
        // Start parting gently as the section nears the top, completing cleanly while pinned
        raw = clamp01((scrolled + vh * 0.14) / (travel * 0.72 + vh * 0.14));
      }

      const eased = easeOutCubic(raw);
      gardenStage.style.setProperty('--garden-open', eased.toFixed(4));
      if (eased >= 0.72) {
        gardenStage.dataset.gardenOpen = 'true';
      } else {
        delete gardenStage.dataset.gardenOpen;
      }
    }

    function scheduleGardenUpdate() {
      if (!rafId) rafId = requestAnimationFrame(updateGardenScroll);
    }

    window.addEventListener('scroll', scheduleGardenUpdate, { passive: true });
    window.addEventListener('resize', scheduleGardenUpdate, { passive: true });
    reducedMotionMQ.addEventListener('change', scheduleGardenUpdate);

    if (gardenStepBtn) {
      gardenStepBtn.addEventListener('click', () => {
        if (compactMQ.matches) {
          forceOpen = true;
          updateGardenScroll();
          return;
        }
        const rect = gardenTrack.getBoundingClientRect();
        const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 82;
        const travel = Math.max(0, rect.height - ((window.innerHeight || 800) - headerH));
        const targetY = window.scrollY + rect.top - headerH + travel * 0.75;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      });
    }

    // If user clicks any fragrance tile or tab while partially closed, open immediately
    gardenStage.addEventListener('click', (e) => {
      if (e.target.closest('.table-tile, .table-phase-tab')) {
        const cur = parseFloat(gardenStage.style.getPropertyValue('--garden-open') || '0');
        if (cur < 0.85) {
          forceOpen = true;
          updateGardenScroll();
        }
      }
    });

    updateGardenScroll();
  }

  // =========================================================================
  // 4. MUSES & EMBLEMS CHRONICLE (01 - character & 02 - symbol)
  // =========================================================================
  let museIdx = 0;
  let showingSheet = false;
  const musePillsWrap = $('#muse-pills');
  const musePillEls = [];

  if (musePillsWrap) {
    fragrances.forEach((f, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'muse-pill';
      b.textContent = f.muse.name;
      b.addEventListener('click', () => {
        museIdx = i;
        showingSheet = false;
        renderMuseChronicle();
      });
      musePillsWrap.append(b);
      musePillEls.push(b);
    });
  }

  function renderMuseChronicle() {
    const f = fragrances[museIdx];
    const img = $('#muse-img');
    img.src = showingSheet ? f.muse.sheet : f.muse.portrait;
    img.alt = showingSheet
      ? `${f.muse.name} character study sheet for Sheba ${f.name}`
      : `${f.muse.name}, muse of Sheba ${f.name}`;
    $('#muse-roman').textContent = f.roman;
    $('#muse-medallion-label').textContent = `THE SHEBA CHRONICLES · ${f.muse.name.toUpperCase()}`;
    $('#muse-quote').textContent = `“${f.muse.quote}”`;
    const sym = $('#muse-symbol-img');
    sym.src = f.symbol.image;
    sym.alt = f.symbol.name;
    $('#muse-symbol-name').textContent = f.symbol.name;
    $('#muse-symbol-story').textContent = f.symbol.story;
    $('#muse-legend').textContent = f.inspiration;
    $('#muse-metric-muse').textContent = f.muse.name;
    $('#muse-metric-emblem').textContent = f.symbol.name.replace(/^The\s+/i, '');
    $('#muse-metric-totem').textContent = f.totem.name.replace(/^The\s+/i, '');
    $('#muse-cta').href = archive.productUrl(f);
    $('#muse-cta').textContent = `ENTER ${f.name.toUpperCase()} →`;
    $('#muse-sheet-toggle').textContent = showingSheet ? 'VIEW EDITORIAL PORTRAIT' : 'VIEW CHARACTER SHEET';
    musePillEls.forEach((p, idx) => p.setAttribute('aria-pressed', String(idx === museIdx)));
  }

  $('#muse-sheet-toggle')?.addEventListener('click', () => {
    showingSheet = !showingSheet;
    renderMuseChronicle();
  });
  if (musePillsWrap) renderMuseChronicle();

  // =========================================================================
  // 5. UNBOXING RITUAL STEPPER (20 - products)
  // =========================================================================
  let ritualFragIdx = 0;
  let ritualStepIdx = 0;
  const ritualSwitcher = $('#ritual-fragrance-switcher');
  const ritualFragBtns = [];

  if (ritualSwitcher) {
    fragrances.forEach((f, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = `${f.roman}. ${f.name}`;
      b.addEventListener('click', () => {
        ritualFragIdx = i;
        ritualStepIdx = 0;
        renderRitual();
      });
      ritualSwitcher.append(b);
      ritualFragBtns.push(b);
    });
  }

  function renderRitual() {
    const f = fragrances[ritualFragIdx];
    const steps = f.unboxing;
    const current = steps[ritualStepIdx];
    const img = $('#ritual-img');
    img.src = current.src;
    img.alt = `Sheba ${f.name} — ${current.short}`;
    $('#ritual-media-title').textContent = `${f.name.toUpperCase()} · ${current.short.toUpperCase()}`;
    $('#ritual-media-count').textContent = `${current.step} / 0${steps.length}`;
    $('#ritual-eyebrow').textContent = `MOMENT ${current.step} — 0${steps.length} · ${f.name.toUpperCase()}`;
    $('#ritual-step-num').textContent = current.step;
    $('#ritual-step-title').textContent = current.title;
    $('#ritual-step-desc').textContent = current.desc;
    $('#ritual-chapter-link').href = `${archive.productUrl(f)}#object`;

    const bars = $('#ritual-bars');
    bars.replaceChildren();
    steps.forEach((s, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ritual-bar-btn';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === ritualStepIdx));
      btn.innerHTML = `<span class="ritual-bar-line"></span><span>${s.step}</span>`;
      btn.addEventListener('click', () => {
        ritualStepIdx = idx;
        renderRitual();
      });
      bars.append(btn);
    });

    ritualFragBtns.forEach((b, idx) => b.setAttribute('aria-pressed', String(idx === ritualFragIdx)));
  }

  $('#ritual-prev')?.addEventListener('click', () => {
    const len = fragrances[ritualFragIdx].unboxing.length;
    ritualStepIdx = (ritualStepIdx - 1 + len) % len;
    renderRitual();
  });
  $('#ritual-next')?.addEventListener('click', () => {
    const len = fragrances[ritualFragIdx].unboxing.length;
    ritualStepIdx = (ritualStepIdx + 1) % len;
    renderRitual();
  });
  if (ritualSwitcher) renderRitual();

  // =========================================================================
  // 6. SCENE-BASED WORLD FINDER (04 - environment)
  // =========================================================================
  const finderGrid = $('#finder-grid');
  if (finderGrid) {
    const choiceBtns = [];
    fragrances.forEach((f, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'finder-choice';
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = `
        <img src="${f.environments[0].src}" alt="${f.worldTitle}" loading="lazy">
        <div class="finder-choice-overlay">
          <span class="finder-choice-roman">WORLD ${f.roman}</span>
          <span class="finder-choice-title">${f.worldPrompt}</span>
        </div>
      `;
      btn.addEventListener('click', () => {
        choiceBtns.forEach((c, idx) => c.setAttribute('aria-pressed', String(idx === i)));
        const box = $('#finder-result');
        const sym = $('#finder-result-symbol');
        sym.src = f.symbol.image;
        sym.alt = f.symbol.name;
        $('#finder-result-eyebrow').textContent = `YOUR WORLD IS CHAPTER ${f.roman} · ${f.symbol.name.toUpperCase()}`;
        $('#finder-result-name').textContent = `${f.name} — ${f.worldTitle}`;
        $('#finder-result-story').textContent = `${f.worldStory} ${f.presence}`;
        $('#finder-result-link').href = archive.productUrl(f);
        box.hidden = false;
      });
      finderGrid.append(btn);
      choiceBtns.push(btn);
    });
  }

  // =========================================================================
  // 7. EDITORIAL VISUAL ARCHIVE & CAMPAIGN FILMS (05 - visuals & 18 - promos)
  // =========================================================================
  const lookbookFilters = $('#lookbook-filters');
  const lookbookGrid = $('#lookbook-grid');
  let activeFilter = 'all';

  function getFilteredVisuals(key) {
    if (key === 'all') {
      return fragrances.flatMap((f) =>
        f.visuals.slice(0, 2).map((v) => ({
          title: `${f.name} — ${v.title}`,
          src: v.src,
        }))
      );
    }
    const f = fragrances.find((item) => item.key === key);
    if (!f) return [];
    return f.visuals.map((v) => ({
      title: `${f.name} — ${v.title}`,
      src: v.src,
    }));
  }

  function renderLookbook() {
    if (!lookbookGrid) return;
    const items = getFilteredVisuals(activeFilter);
    lookbookGrid.replaceChildren();
    items.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lookbook-item';
      btn.innerHTML = `
        <img src="${item.src}" alt="${item.title}" loading="lazy">
        <span class="lookbook-item-cap">${item.title}</span>
      `;
      btn.addEventListener('click', () => {
        if (window.openShebaLightbox) window.openShebaLightbox(items, idx);
      });
      lookbookGrid.append(btn);
    });
  }

  if (lookbookFilters) {
    const filterOptions = [
      { key: 'all', label: 'All Chapters' },
      ...fragrances.map((f) => ({ key: f.key, label: f.shortName })),
    ];
    const filterBtns = [];
    filterOptions.forEach((opt) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'filter-btn';
      b.textContent = opt.label;
      b.setAttribute('aria-pressed', String(opt.key === activeFilter));
      b.addEventListener('click', () => {
        activeFilter = opt.key;
        filterBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        renderLookbook();
      });
      lookbookFilters.append(b);
      filterBtns.push(b);
    });
    renderLookbook();
  }

  // Campaign Films strip & modal
  const allFilms = fragrances.flatMap((f) =>
    f.films.map((film) => ({
      chapter: `CHAPTER ${f.roman} · ${f.name.toUpperCase()}`,
      title: film.title,
      src: encodeURI(film.src),
      poster: film.poster,
    }))
  );

  const filmsGrid = $('#films-grid');
  const filmDialog = $('#film-dialog');
  const filmVideo = $('#film-modal-video');
  const filmTitle = $('#film-dialog-title');
  const filmTabs = $('#film-modal-tabs');

  function openFilmModal(startIndex = 0) {
    if (!filmDialog || !allFilms.length) return;
    let activeFilm = startIndex;

    function loadFilm(idx) {
      activeFilm = idx;
      const item = allFilms[idx];
      filmTitle.textContent = item.title;
      filmVideo.pause();
      filmVideo.poster = item.poster;
      filmVideo.src = item.src;
      filmTabs.querySelectorAll('button').forEach((b, i) => {
        b.setAttribute('aria-pressed', String(i === idx));
      });
    }

    filmTabs.replaceChildren();
    allFilms.forEach((item, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'filter-btn';
      b.textContent = item.title.replace(/^Chapter\s+[IVX]+\s+—\s+/i, '');
      b.addEventListener('click', () => loadFilm(idx));
      filmTabs.append(b);
    });

    loadFilm(activeFilm);
    filmDialog.showModal();
  }

  if (filmsGrid) {
    allFilms.slice(0, 3).forEach((film, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'film-card';
      card.innerHTML = `
        <div class="film-card-thumb">
          <img src="${film.poster}" alt="${film.title}" loading="lazy">
          <span class="film-play-circle" aria-hidden="true">▶</span>
        </div>
        <div class="film-card-body">
          <span>${film.chapter}</span>
          <strong>${film.title}</strong>
        </div>
      `;
      card.addEventListener('click', () => openFilmModal(idx));
      filmsGrid.append(card);
    });
  }

  $('#open-film-modal')?.addEventListener('click', () => openFilmModal(0));
  if (filmDialog) {
    const closeFilm = () => {
      filmVideo.pause();
      filmDialog.close();
    };
    filmDialog.querySelector('.dialog-close')?.addEventListener('click', closeFilm);
    filmDialog.addEventListener('click', (e) => {
      if (e.target === filmDialog) closeFilm();
    });
    filmDialog.addEventListener('close', () => filmVideo.pause());
  }
})();
