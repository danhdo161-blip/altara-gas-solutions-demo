/* ==========================================================================
   ALTARA GAS SOLUTIONS — MULTI-PAGE INTERACTIVE CONTROLLER
   Zero-CORS standard script (works directly via file:// & GitHub Pages)
   Pages: index, gioi-thieu, san-pham, san-pham-chi-tiet, giai-phap,
          du-an, tin-tuc, lien-he
   ========================================================================== */
(function () {
  'use strict';

  var CATALOG = window.ALTARA_CATALOG || [];
  var CATEGORIES = window.ALTARA_CATEGORIES || [];
  var GHS_META = window.ALTARA_GHS_META || {};
  var I18N = window.ALTARA_I18N || { vi: {}, en: {} };
  var WALKTHROUGH = window.ALTARA_WALKTHROUGH || [];
  var ARTICLES = window.ALTARA_ARTICLES || [];
  var FAQS = window.ALTARA_FAQS || [];

  var state = {
    lang: 'vi',
    group: 'all',
    query: '',
    viewMode: 'grid', // 'grid' | 'table'
    expanded: true,   // Expanded by default on san-pham.html
    heroSlide: 0,
    heroTimer: null,
    activeSku: null,
    activeDocHtml: '',
    activeDocFilename: '',
    wtIndex: 0,
    wtPlaying: true,
    wtTimer: null,
    openFaqIndex: 0
  };

  /* Safe storage & URL helpers (file:// and http:// safe) */
  function safeGetLang() {
    try {
      var saved = window.localStorage.getItem('altara_demo_lang');
      if (saved === 'vi' || saved === 'en') return saved;
    } catch (_) {}
    return 'vi';
  }

  function safeSaveLang(lang) {
    try {
      window.localStorage.setItem('altara_demo_lang', lang);
    } catch (_) {}
  }

  function getCurrentPage() {
    var path = window.location.pathname || '';
    var parts = path.replace(/\\/g, '/').split('/');
    var file = (parts[parts.length - 1] || 'index.html').toLowerCase();
    return file === '' ? 'index.html' : file;
  }

  function getQueryParam(name) {
    try {
      var search = window.location.search || '';
      if (!search) return '';
      if (window.URLSearchParams) {
        var params = new URLSearchParams(search);
        return (params.get(name) || '').trim();
      }
      var re = new RegExp('[?&]' + name + '=([^&#]*)', 'i');
      var m = search.match(re);
      return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')).trim() : '';
    } catch (_) {
      return '';
    }
  }

  function t(key) {
    var dict = I18N[state.lang] || I18N.vi;
    return dict[key] !== undefined ? dict[key] : (I18N.vi[key] || key);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* Normalize Vietnamese diacritics + chemical subscripts */
  function normalizeSearch(str) {
    if (!str) return '';
    var subMap = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₓ': 'x' };
    var s = String(str).replace(/[₀₁₂₃₄₅₆₇₈₉ₓ]/g, function (ch) { return subMap[ch] || ch; });
    if (s.normalize) {
      s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }
    return s.replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim();
  }

  function findSku(skuCode) {
    if (skuCode) {
      var target = String(skuCode).toUpperCase().trim();
      for (var i = 0; i < CATALOG.length; i++) {
        if (CATALOG[i].sku.toUpperCase() === target) return CATALOG[i];
      }
    }
    return CATALOG[0] || null;
  }

  function findCategory(catId) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === catId) return CATEGORIES[i];
    }
    return CATEGORIES[0] || null;
  }

  function matchesSku(item, rawQuery) {
    if (!rawQuery) return true;
    var q = normalizeSearch(rawQuery);
    if (!q) return true;

    var haystack = [
      item.sku,
      'stt ' + item.stt,
      String(item.stt),
      item.nameVi,
      item.nameEn,
      item.formula,
      item.primaryCas,
      item.allCas.join(' '),
      item.purityVi,
      item.purityEn,
      item.regulatorVi,
      item.regulatorEn,
      item.unNumber,
      item.appsVi.join(' '),
      item.appsEn.join(' ')
    ];
    for (var c = 0; c < item.components.length; c++) {
      haystack.push(item.components[c].nameVi, item.components[c].nameEn, item.components[c].formula, item.components[c].cas);
    }
    var joined = normalizeSearch(haystack.join(' | '));
    var tokens = q.split(/\s+/);
    for (var i = 0; i < tokens.length; i++) {
      if (tokens[i] && joined.indexOf(tokens[i]) === -1) return false;
    }
    return true;
  }

  /* ========================================================================
     1. ACTIVE NAVIGATION HIGHLIGHTING
     ======================================================================== */
  function highlightActiveNav() {
    var page = getCurrentPage();
    var effectivePage = page === 'san-pham-chi-tiet.html' ? 'san-pham.html' : page;

    var navLinks = document.querySelectorAll('.main-nav .nav-link');
    for (var i = 0; i < navLinks.length; i++) {
      var href = (navLinks[i].getAttribute('href') || '').split('#')[0].split('?')[0].toLowerCase();
      if (href === effectivePage) {
        navLinks[i].classList.add('active');
      } else {
        navLinks[i].classList.remove('active');
      }
    }

    var mobLinks = document.querySelectorAll('.mobile-nav-list .mobile-nav-link');
    for (var j = 0; j < mobLinks.length; j++) {
      var mHref = (mobLinks[j].getAttribute('href') || '').split('#')[0].split('?')[0].toLowerCase();
      if (mHref === effectivePage) {
        mobLinks[j].classList.add('active');
      } else {
        mobLinks[j].classList.remove('active');
      }
    }
  }

  /* ========================================================================
     2. LANGUAGE SWITCHING & STATIC I18N BINDINGS
     ======================================================================== */
  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'vi';
    safeSaveLang(state.lang);
    document.documentElement.lang = state.lang;

    var page = getCurrentPage();
    if (page === 'index.html') {
      document.title = t('meta.title');
    }

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (key) nodes[i].textContent = t(key);
    }

    var phNodes = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < phNodes.length; j++) {
      var pKey = phNodes[j].getAttribute('data-i18n-placeholder');
      if (pKey) phNodes[j].setAttribute('placeholder', t(pKey));
    }

    var langBtns = document.querySelectorAll('[data-lang-btn]');
    for (var k = 0; k < langBtns.length; k++) {
      langBtns[k].classList.toggle('active', langBtns[k].getAttribute('data-lang-btn') === state.lang);
    }

    updateHeroSlideCaption();
    renderFeaturedCategoryLinks();
    renderFeaturedSkuHighlights();
    renderCategoryCards();
    renderCatalog();
    renderSkuDetailPage();
    renderFaqAccordion();

    var rfqSel = document.getElementById('rfqSkuSelect');
    if (rfqSel) populateRfqSelect(rfqSel, rfqSel.value);

    var cSel = document.getElementById('cRfqSkuSelect');
    if (cSel) populateRfqSelect(cSel, cSel.value);

    var cmdInp = document.getElementById('cmdSearchInput');
    if (cmdInp) renderCommandResults(cmdInp.value);

    var skuModal = document.getElementById('skuModal');
    if (state.activeSku && skuModal && skuModal.classList.contains('open')) {
      openSkuModal(state.activeSku.sku);
    }

    var wtModal = document.getElementById('walkthroughModal');
    if (wtModal && wtModal.classList.contains('open')) {
      renderWalkthroughStage(state.wtIndex);
    }
  }

  /* ========================================================================
     3. HERO SLIDER (index.html)
     ======================================================================== */
  function setHeroSlide(idx) {
    var slides = document.querySelectorAll('[data-hero-slide]');
    if (!slides.length) return;
    state.heroSlide = idx % slides.length;
    var dots = document.querySelectorAll('[data-slide-btn]');
    for (var i = 0; i < slides.length; i++) {
      slides[i].classList.toggle('active', i === state.heroSlide);
    }
    for (var d = 0; d < dots.length; d++) {
      dots[d].classList.toggle('active', d === state.heroSlide);
    }
    updateHeroSlideCaption();
  }

  function updateHeroSlideCaption() {
    var cap = document.getElementById('heroSlideCaption');
    if (!cap) return;
    cap.textContent = state.heroSlide === 0 ? t('hero.slide1Tag') : t('hero.slide2Tag');
  }

  function startHeroAutoSlide() {
    if (!document.querySelector('[data-hero-slide]')) return;
    if (state.heroTimer) clearInterval(state.heroTimer);
    state.heroTimer = setInterval(function () {
      setHeroSlide((state.heroSlide + 1) % 2);
    }, 6500);
  }

  /* ========================================================================
     4. SHARED CARD HELPERS
     ======================================================================== */
  function getRegulatorBadgeClass(regType) {
    if (regType === 'SS316L') return 'ss';
    if (regType === 'MONEL') return 'monel';
    return 'brass';
  }

  function getRegulatorShortLabel(item) {
    if (item.regulatorType === 'SS316L') return 'Inox SS316L';
    if (item.regulatorType === 'MONEL') return 'Monel 400 / SS316L';
    return state.lang === 'en' ? 'Brass (SS316L Diaph.)' : 'Đồng thau (Màng SS316L)';
  }

  function buildSkuCardHtml(sku) {
    var isEn = state.lang === 'en';
    var casChips = '';
    for (var x = 0; x < sku.allCas.length; x++) {
      casChips += '<span class="cas-chip">CAS ' + escapeHtml(sku.allCas[x]) + '</span>';
    }
    var sttStr = '#' + (sku.stt < 10 ? '0' + sku.stt : sku.stt);

    return (
      '<article class="sku-card" data-group="' + escapeHtml(sku.group) + '">' +
        '<div>' +
          '<div class="sku-top-bar">' +
            '<div class="sku-id-group">' +
              '<span class="sku-badge">' + escapeHtml(sku.sku) + '</span>' +
              '<span class="stt-badge">STT ' + escapeHtml(sttStr) + '</span>' +
            '</div>' +
            (sku.featured
              ? '<span class="feat-chip">' + escapeHtml(t('prod.featuredTag')) + '</span>'
              : '<span class="mono" style="font-size:0.68rem;color:var(--text-dim);">' + escapeHtml(sku.unNumber) + '</span>') +
          '</div>' +
          '<div class="sku-formula-box" style="margin:10px 0;">' +
            '<span class="sku-formula">' + escapeHtml(sku.formula) + '</span>' +
            '<span class="sku-shelf">⏱ ' + sku.shelfLifeMonths + ' ' + escapeHtml(t('prod.shelfUnit')) + '</span>' +
          '</div>' +
          '<h3 class="sku-title"><a href="san-pham-chi-tiet.html?sku=' + encodeURIComponent(sku.sku) + '">' + escapeHtml(isEn ? sku.nameEn : sku.nameVi) + '</a></h3>' +
          '<div class="cas-chips-row" style="margin-top:10px;">' + casChips + '</div>' +
        '</div>' +
        '<div>' +
          '<div class="sku-specs-mini">' +
            '<div class="spec-row-mini"><span>' + (isEn ? 'Spec:' : 'Dải chuẩn:') + '</span><strong>' + escapeHtml(isEn ? sku.purityEn : sku.purityVi) + '</strong></div>' +
            '<div class="spec-row-mini"><span>' + (isEn ? 'Cylinders:' : 'Vỏ bình:') + '</span><strong>' + escapeHtml(sku.cylinders.slice(0, 3).join(' • ')) + '</strong></div>' +
            '<div class="spec-row-mini"><span>Regulator:</span><span><span class="reg-tag ' + getRegulatorBadgeClass(sku.regulatorType) + '">' + escapeHtml(getRegulatorShortLabel(sku)) + '</span></span></div>' +
          '</div>' +
          '<div class="sku-actions" style="margin-top:12px;">' +
            '<a href="san-pham-chi-tiet.html?sku=' + encodeURIComponent(sku.sku) + '" class="btn btn-outline btn-sm">' + escapeHtml(isEn ? 'View Specs' : 'Xem chi tiết') + '</a>' +
            '<a href="lien-he.html?sku=' + encodeURIComponent(sku.sku) + '" class="btn btn-gold btn-sm">' + escapeHtml(t('prod.btnQuote')) + '</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  /* ========================================================================
     5. HOME PAGE: FEATURED CATEGORY LINKS & FEATURED SKU HIGHLIGHTS
     ======================================================================== */
  function renderFeaturedCategoryLinks() {
    var mount = document.getElementById('featuredCategoryGrid');
    if (!mount) return;
    var isEn = state.lang === 'en';
    var html = '';
    for (var i = 0; i < CATEGORIES.length; i++) {
      var cat = CATEGORIES[i];
      var title = isEn ? cat.nameEn : cat.nameVi;
      var desc = isEn ? cat.descEn : cat.descVi;
      html +=
        '<a href="san-pham.html?cat=' + encodeURIComponent(cat.id) + '" class="cat-group-card">' +
          '<div class="cat-group-img-wrap">' +
            '<img src="' + escapeHtml(cat.image) + '" alt="' + escapeHtml(title) + '" loading="lazy" />' +
            '<span class="cat-count-badge">' + cat.count + ' SKU</span>' +
            '<span class="cat-code-tag">' + escapeHtml(cat.code + ' • ' + cat.sttRange) + '</span>' +
          '</div>' +
          '<div class="cat-group-body">' +
            '<div class="cat-group-title">' + escapeHtml(title) + '</div>' +
            '<p class="cat-group-desc">' + escapeHtml(desc) + '</p>' +
          '</div>' +
        '</a>';
    }
    mount.innerHTML = html;
  }

  function renderFeaturedSkuHighlights() {
    var mount = document.getElementById('featuredSkuGrid');
    if (!mount) return;
    var featured = [];
    for (var i = 0; i < CATALOG.length; i++) {
      if (CATALOG[i].featured) featured.push(CATALOG[i]);
    }
    var subset = featured.slice(0, 8);
    var html = '<div class="sku-grid">';
    for (var j = 0; j < subset.length; j++) {
      html += buildSkuCardHtml(subset[j]);
    }
    html += '</div>';
    mount.innerHTML = html;
  }

  /* ========================================================================
     6. PRODUCTS PAGE (san-pham.html): 4 CATEGORY CARDS & 48-SKU CATALOG
     ======================================================================== */
  function renderCategoryCards() {
    var mount = document.getElementById('categoryCardsGrid');
    if (!mount) return;
    var isEn = state.lang === 'en';
    var html = '';

    for (var i = 0; i < CATEGORIES.length; i++) {
      var cat = CATEGORIES[i];
      var isActive = state.group === cat.id;
      var title = isEn ? cat.nameEn : cat.nameVi;
      var desc = isEn ? cat.descEn : cat.descVi;

      html +=
        '<button type="button" class="cat-group-card' + (isActive ? ' active' : '') + '" data-cat-card="' + escapeHtml(cat.id) + '">' +
          '<div class="cat-group-img-wrap">' +
            '<img src="' + escapeHtml(cat.image) + '" alt="' + escapeHtml(title) + '" loading="lazy" />' +
            '<span class="cat-count-badge">' + cat.count + ' SKU</span>' +
            '<span class="cat-code-tag">' + escapeHtml(cat.code + ' • ' + cat.sttRange) + '</span>' +
          '</div>' +
          '<div class="cat-group-body">' +
            '<div class="cat-group-title">' + escapeHtml(title) + '</div>' +
            '<p class="cat-group-desc">' + escapeHtml(desc) + '</p>' +
          '</div>' +
        '</button>';
    }
    mount.innerHTML = html;
  }

  function renderCatalog() {
    var mount = document.getElementById('catalogMount');
    if (!mount) return;
    var statusEl = document.getElementById('catalogStatusText');
    var clearBtn = document.getElementById('searchClearBtn');
    var isEn = state.lang === 'en';

    if (clearBtn) clearBtn.classList.toggle('visible', state.query.length > 0);

    var pills = document.querySelectorAll('[data-filter-pill]');
    for (var p = 0; p < pills.length; p++) {
      pills[p].classList.toggle('active', pills[p].getAttribute('data-filter-pill') === state.group);
    }
    var catCards = document.querySelectorAll('[data-cat-card]');
    for (var c = 0; c < catCards.length; c++) {
      catCards[c].classList.toggle('active', catCards[c].getAttribute('data-cat-card') === state.group);
    }

    var filtered = [];
    for (var i = 0; i < CATALOG.length; i++) {
      var item = CATALOG[i];
      if (state.group !== 'all' && item.group !== state.group) continue;
      if (!matchesSku(item, state.query)) continue;
      filtered.push(item);
    }

    if (statusEl) {
      statusEl.innerHTML =
        escapeHtml(t('prod.showingPrefix')) +
        ' <strong>' + filtered.length + '</strong> / <strong>' + CATALOG.length + '</strong> ' +
        escapeHtml(isEn ? 'SKUs' : 'mã khí chuẩn');
    }

    if (filtered.length === 0) {
      mount.innerHTML =
        '<div class="empty-state">' +
          '<h3 style="font-size:1.1rem;margin-bottom:6px;">' + escapeHtml(t('prod.emptyTitle')) + '</h3>' +
          '<p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:16px;">' + escapeHtml(t('prod.emptySub')) + '</p>' +
          '<button type="button" class="btn btn-gold btn-sm" id="resetCatalogFiltersBtn">' + escapeHtml(t('prod.resetBtn')) + '</button>' +
        '</div>';
      var resetBtn = document.getElementById('resetCatalogFiltersBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          setCatalogFilter('all', '');
        });
      }
      return;
    }

    if (state.viewMode === 'table') {
      var rows = '';
      for (var r = 0; r < filtered.length; r++) {
        var it = filtered[r];
        var casHtml = '';
        for (var ca = 0; ca < it.allCas.length; ca++) {
          casHtml += '<span class="cas-chip">' + escapeHtml(it.allCas[ca]) + '</span> ';
        }
        rows +=
          '<tr>' +
            '<td><span class="sku-badge">' + escapeHtml(it.sku) + '</span><div class="stt-badge" style="margin-top:4px;">STT #' + (it.stt < 10 ? '0' + it.stt : it.stt) + '</div></td>' +
            '<td><a href="san-pham-chi-tiet.html?sku=' + encodeURIComponent(it.sku) + '"><strong style="color:var(--text-primary);">' + escapeHtml(isEn ? it.nameEn : it.nameVi) + '</strong></a><div class="mono" style="color:var(--cyan-accent);font-size:0.8rem;margin-top:2px;">' + escapeHtml(it.formula) + '</div></td>' +
            '<td><div class="cas-chips-row">' + casHtml + '</div></td>' +
            '<td><div>' + escapeHtml(isEn ? it.purityEn : it.purityVi) + '</div><div class="mono" style="font-size:0.72rem;color:var(--text-muted);margin-top:2px;">' + escapeHtml(it.uncertainty) + '</div></td>' +
            '<td><div><span class="reg-tag ' + getRegulatorBadgeClass(it.regulatorType) + '">' + escapeHtml(getRegulatorShortLabel(it)) + '</span></div><div style="font-size:0.75rem;color:var(--text-muted);margin-top:4px;">' + escapeHtml(it.cylinders.slice(0, 3).join(' • ')) + ' | ' + it.shelfLifeMonths + ' ' + escapeHtml(t('prod.shelfUnit')) + '</div></td>' +
            '<td><div style="display:flex;gap:6px;flex-wrap:wrap;"><a href="san-pham-chi-tiet.html?sku=' + encodeURIComponent(it.sku) + '" class="btn btn-outline btn-sm">' + escapeHtml(isEn ? 'View Specs' : 'Xem chi tiết') + '</a><a href="lien-he.html?sku=' + encodeURIComponent(it.sku) + '" class="btn btn-gold btn-sm">' + escapeHtml(t('prod.btnQuote')) + '</a></div></td>' +
          '</tr>';
      }

      mount.innerHTML =
        '<div class="sku-table-wrap">' +
          '<table class="sku-table">' +
            '<thead><tr>' +
              '<th>' + escapeHtml(t('prod.tblStt')) + '</th>' +
              '<th>' + escapeHtml(t('prod.tblName')) + '</th>' +
              '<th>' + escapeHtml(t('prod.tblCas')) + '</th>' +
              '<th>' + escapeHtml(t('prod.tblConc')) + '</th>' +
              '<th>' + escapeHtml(t('prod.tblReg')) + '</th>' +
              '<th>' + escapeHtml(t('prod.tblAction')) + '</th>' +
            '</tr></thead>' +
            '<tbody>' + rows + '</tbody>' +
          '</table>' +
        '</div>';
      return;
    }

    var cardsHtml = '<div class="sku-grid">';
    for (var m = 0; m < filtered.length; m++) {
      cardsHtml += buildSkuCardHtml(filtered[m]);
    }
    cardsHtml += '</div>';
    mount.innerHTML = cardsHtml;
  }

  function setCatalogFilter(group, query) {
    state.group = group || 'all';
    if (query !== undefined) {
      state.query = query;
      var input = document.getElementById('catalogSearchInput');
      if (input) input.value = query;
    }
    renderCatalog();
  }

  /* ========================================================================
     7. DEDICATED PRODUCT DETAIL PAGE (san-pham-chi-tiet.html?sku=ALT-XX)
     ======================================================================== */
  function renderSkuDetailPage() {
    var mount = document.getElementById('skuDetailMount');
    if (!mount) return;
    var reqSku = getQueryParam('sku') || 'ALT-01';
    var item = findSku(reqSku);
    if (!item) return;
    state.activeSku = item;

    var cat = findCategory(item.group);
    var isEn = state.lang === 'en';
    var titleText = isEn ? item.nameEn : item.nameVi;
    var catName = cat ? (isEn ? cat.shortEn : cat.shortVi) : '';
    document.title = item.sku + ' — ' + titleText + ' | Altara Gas Solutions';

    // Component rows
    var compRows = '';
    for (var i = 0; i < item.components.length; i++) {
      var c = item.components[i];
      compRows +=
        '<tr>' +
          '<td><strong>' + escapeHtml(isEn ? c.nameEn : c.nameVi) + '</strong> <span class="mono" style="color:var(--cyan-accent);">(' + escapeHtml(c.formula) + ')</span></td>' +
          '<td><span class="cas-chip">' + escapeHtml(c.cas) + '</span></td>' +
          '<td>' + escapeHtml(isEn ? c.concEn : c.concVi) + '</td>' +
          '<td class="mono" style="color:var(--gold-bright);">' + escapeHtml(item.uncertainty) + '</td>' +
        '</tr>';
    }

    // All CAS badges
    var allCasHtml = '';
    for (var ca = 0; ca < item.allCas.length; ca++) {
      allCasHtml += '<span class="cas-chip">CAS ' + escapeHtml(item.allCas[ca]) + '</span>';
    }

    // GHS badges
    var ghsHtml = '';
    for (var g = 0; g < item.ghs.length; g++) {
      var gm = GHS_META[item.ghs[g]] || { code: item.ghs[g], vi: item.ghs[g], en: item.ghs[g], tone: 'info' };
      ghsHtml += '<span class="ghs-pill ' + gm.tone + '">◆ ' + escapeHtml(gm.code + ' — ' + (isEn ? gm.en : gm.vi)) + '</span>';
    }

    // Applications
    var apps = isEn ? item.appsEn : item.appsVi;
    var appsHtml = '';
    for (var a = 0; a < apps.length; a++) {
      appsHtml += '<li>' + escapeHtml(apps[a]) + '</li>';
    }

    // Related products in same group
    var related = [];
    for (var r = 0; r < CATALOG.length; r++) {
      if (CATALOG[r].group === item.group && CATALOG[r].sku !== item.sku) {
        related.push(CATALOG[r]);
      }
      if (related.length >= 3) break;
    }
    var relHtml = '';
    for (var k = 0; k < related.length; k++) {
      relHtml += buildSkuCardHtml(related[k]);
    }

    var sttStr = '#' + (item.stt < 10 ? '0' + item.stt : item.stt);
    var groupImg = cat ? cat.image : 'assets/images/cat-pure-gas.jpg';

    mount.innerHTML =
      '<nav class="breadcrumb" aria-label="Breadcrumb">' +
        '<a href="index.html">' + (isEn ? 'Home' : 'Trang chủ') + '</a>' +
        '<span class="bc-sep">/</span>' +
        '<a href="san-pham.html">' + (isEn ? 'Products' : 'Sản phẩm') + '</a>' +
        '<span class="bc-sep">/</span>' +
        '<a href="san-pham.html?cat=' + encodeURIComponent(item.group) + '">' + escapeHtml(catName) + '</a>' +
        '<span class="bc-sep">/</span>' +
        '<span class="bc-current">' + escapeHtml(item.sku) + '</span>' +
      '</nav>' +

      '<div class="sku-detail-top">' +
        '<div class="sku-detail-visual">' +
          '<div class="sku-detail-photo">' +
            '<img src="' + escapeHtml(groupImg) + '" alt="' + escapeHtml(titleText) + '" />' +
            '<div class="sku-detail-photo-overlay">' +
              '<div>' +
                '<div class="mono" style="font-size:0.74rem;color:var(--text-secondary);margin-bottom:4px;">' + escapeHtml(item.sku + ' • STT ' + sttStr) + '</div>' +
                '<div class="sku-detail-formula-lg">' + escapeHtml(item.formula) + '</div>' +
              '</div>' +
              '<span class="reg-tag ' + getRegulatorBadgeClass(item.regulatorType) + '">' + escapeHtml(item.unNumber) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="sku-detail-meta-strip">' +
            '<div><div class="spec-tile-label">' + (isEn ? 'Shelf-Life' : 'Hạn ổn định') + '</div><div class="mono" style="color:var(--emerald-accent);font-weight:700;">' + item.shelfLifeMonths + ' ' + escapeHtml(t('prod.shelfUnit')) + '</div></div>' +
            '<div><div class="spec-tile-label">' + (isEn ? 'Uncertainty (k=2)' : 'Độ KĐB đo (k=2)') + '</div><div class="mono" style="color:var(--gold-bright);font-weight:700;">' + escapeHtml(item.uncertainty) + '</div></div>' +
            '<div><div class="spec-tile-label">' + (isEn ? 'Fill Pressure' : 'Áp suất nạp') + '</div><div class="mono" style="color:var(--text-primary);font-weight:600;">' + escapeHtml(item.pressure) + '</div></div>' +
            '<div><div class="spec-tile-label">' + (isEn ? 'Valve Standard' : 'Chuẩn van đầu bình') + '</div><div class="mono" style="color:var(--cyan-accent);font-weight:600;">' + escapeHtml(item.valve) + '</div></div>' +
          '</div>' +
        '</div>' +

        '<div class="sku-detail-summary">' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
            '<span class="sku-badge">' + escapeHtml(item.sku) + '</span>' +
            '<span class="stt-badge">STT ' + escapeHtml(sttStr) + '</span>' +
            '<span class="feat-chip">' + escapeHtml(catName) + '</span>' +
          '</div>' +
          '<h1 style="font-size:clamp(1.5rem,2.6vw,2.15rem);font-weight:800;line-height:1.22;">' + escapeHtml(titleText) + '</h1>' +
          '<div class="cas-chips-row">' + allCasHtml + '</div>' +
          '<p style="color:var(--text-secondary);font-size:0.95rem;line-height:1.68;">' +
            escapeHtml(isEn ? item.purityEn : item.purityVi) + ' • ' +
            escapeHtml(isEn ? item.balanceEn : item.balanceVi) + ' • ' +
            escapeHtml(item.method) +
          '</p>' +

          '<div class="spec-grid-2" style="margin-bottom:0;">' +
            '<div class="spec-tile"><div class="spec-tile-label">' + escapeHtml(t('sku.cylinders')) + '</div><div class="spec-tile-val mono">' + escapeHtml(item.cylinders.join(' • ')) + '</div></div>' +
            '<div class="spec-tile"><div class="spec-tile-label">' + escapeHtml(t('sku.alloy')) + '</div><div class="spec-tile-val">' + escapeHtml(item.alloy) + '</div></div>' +
            '<div class="spec-tile" style="grid-column:1 / -1;"><div class="spec-tile-label">' + escapeHtml(t('sku.regulator')) + '</div><div class="spec-tile-val" style="color:var(--gold-bright);">' + escapeHtml(isEn ? item.regulatorEn : item.regulatorVi) + '</div></div>' +
          '</div>' +

          '<div class="sku-detail-actions">' +
            '<a href="lien-he.html?sku=' + encodeURIComponent(item.sku) + '" class="btn btn-gold">' +
              escapeHtml(isEn ? 'Request Quote for This SKU' : 'Yêu cầu báo giá mã này') + ' →' +
            '</a>' +
            '<button type="button" class="btn btn-outline" data-gen-doc="coa" data-doc-sku="' + escapeHtml(item.sku) + '">📄 ' + escapeHtml(t('sku.btnCoa')) + '</button>' +
            '<button type="button" class="btn btn-outline" data-gen-doc="msds" data-doc-sku="' + escapeHtml(item.sku) + '">🛡 ' + escapeHtml(t('sku.btnMsds')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="sku-detail-section">' +
        '<h2>' + escapeHtml(t('sku.components')) + '</h2>' +
        '<div class="sku-table-wrap">' +
          '<table class="sku-table" style="min-width:560px;">' +
            '<thead><tr>' +
              '<th>' + escapeHtml(t('sku.colComp')) + '</th>' +
              '<th>' + escapeHtml(t('sku.colCas')) + '</th>' +
              '<th>' + escapeHtml(t('sku.colRange')) + '</th>' +
              '<th>' + (isEn ? 'Uncertainty (k=2)' : 'Độ KĐB (k=2)') + '</th>' +
            '</tr></thead>' +
            '<tbody>' + compRows + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>' +

      '<div class="spec-grid-2" style="margin-bottom:36px;">' +
        '<div class="sku-detail-section" style="margin-bottom:0;">' +
          '<h2>' + escapeHtml(t('sku.apps')) + '</h2>' +
          '<ul class="sol-bullets">' + appsHtml + '</ul>' +
        '</div>' +
        '<div class="sku-detail-section" style="margin-bottom:0;">' +
          '<h2>' + escapeHtml(t('sku.safety')) + ' (' + escapeHtml(item.unNumber) + ')</h2>' +
          '<p style="color:var(--text-secondary);font-size:0.9rem;line-height:1.65;margin-bottom:12px;">' + escapeHtml(isEn ? item.hazardEn : item.hazardVi) + '</p>' +
          '<div class="ghs-badge-list">' + ghsHtml + '</div>' +
        '</div>' +
      '</div>' +

      '<div style="margin-top:16px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:12px;margin-bottom:20px;">' +
          '<div>' +
            '<div class="eyebrow" style="margin-bottom:8px;">' + (isEn ? 'SAME CATEGORY GROUP' : 'CÙNG NHÓM DANH MỤC') + '</div>' +
            '<h2 style="font-size:1.5rem;font-weight:800;">' + (isEn ? 'Related Calibration & Specialty Gases' : 'Sản Phẩm Liên Quan Cùng Nhóm') + '</h2>' +
          '</div>' +
          '<a href="san-pham.html?cat=' + encodeURIComponent(item.group) + '" class="btn btn-outline btn-sm">' + (isEn ? 'View All in Group →' : 'Xem tất cả trong nhóm →') + '</a>' +
        '</div>' +
        '<div class="sku-grid">' + relHtml + '</div>' +
      '</div>';
  }

  /* ========================================================================
     8. MODAL ENGINE
     ======================================================================== */
  function openModal(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeModal(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    if (id === 'walkthroughModal' && state.wtTimer) {
      clearInterval(state.wtTimer);
      state.wtTimer = null;
    }
    if (!document.querySelector('.modal-backdrop.open')) {
      document.body.classList.remove('modal-open');
    }
  }

  function closeAllModals() {
    var modals = document.querySelectorAll('.modal-backdrop.open');
    for (var i = 0; i < modals.length; i++) {
      modals[i].classList.remove('open');
    }
    if (state.wtTimer) {
      clearInterval(state.wtTimer);
      state.wtTimer = null;
    }
    document.body.classList.remove('modal-open');
  }

  function openSkuModal(skuCode) {
    var item = findSku(skuCode);
    if (!item || !document.getElementById('skuModal')) {
      if (item) window.location.href = 'san-pham-chi-tiet.html?sku=' + encodeURIComponent(item.sku);
      return;
    }
    state.activeSku = item;
    var isEn = state.lang === 'en';
    document.getElementById('skuModalBadges').innerHTML =
      '<span class="sku-badge">' + escapeHtml(item.sku) + '</span>' +
      '<span class="stt-badge">STT #' + (item.stt < 10 ? '0' + item.stt : item.stt) + '</span>' +
      '<span class="cas-chip">' + escapeHtml(item.formula) + '</span>';
    document.getElementById('skuModalTitle').textContent = isEn ? item.nameEn : item.nameVi;
    document.getElementById('skuModalBody').innerHTML =
      '<p style="color:var(--text-secondary);">' + escapeHtml(isEn ? item.purityEn : item.purityVi) + '</p>';
    document.getElementById('skuModalFooter').innerHTML =
      '<a href="san-pham-chi-tiet.html?sku=' + encodeURIComponent(item.sku) + '" class="btn btn-outline btn-sm">' + (isEn ? 'Open Full Product Page' : 'Mở trang chi tiết đầy đủ') + '</a>' +
      '<a href="lien-he.html?sku=' + encodeURIComponent(item.sku) + '" class="btn btn-gold btn-sm">' + escapeHtml(t('sku.btnQuote')) + ' →</a>';
    openModal('skuModal');
  }

  /* ========================================================================
     9. CLEAN PRINTABLE / DOWNLOADABLE COA & 16-SECTION GHS MSDS GENERATOR
     ======================================================================== */
  function buildDocumentHtml(item, docType, standalone) {
    var isEn = state.lang === 'en';
    var today = '2026-03-15';
    var expYear = item.shelfLifeMonths === 24 ? '2028-03-15' : '2027-03-15';
    var certNo = 'COA-' + item.sku + '-DEMO2026';
    var cylSerial = 'ALT-AA6061-' + (10400 + item.stt);

    var compRows = '';
    for (var i = 0; i < item.components.length; i++) {
      var c = item.components[i];
      compRows +=
        '<tr>' +
          '<td><strong>' + escapeHtml(isEn ? c.nameEn : c.nameVi) + '</strong> (' + escapeHtml(c.formula) + ')</td>' +
          '<td>' + escapeHtml(c.cas) + '</td>' +
          '<td>' + escapeHtml(isEn ? c.concEn : c.concVi) + '</td>' +
          '<td>' + escapeHtml(item.uncertainty) + '</td>' +
        '</tr>';
    }

    var ghsText = item.ghs.map(function (g) {
      var m = GHS_META[g];
      return m ? (m.code + ' (' + (isEn ? m.en : m.vi) + ')') : g;
    }).join('; ');

    var headerBlock =
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #B98A32;padding-bottom:14px;margin-bottom:16px;">' +
        '<div>' +
          '<div style="font-size:18px;font-weight:800;letter-spacing:0.06em;color:#0F172A;">ALTARA <span style="color:#A67E2E;">GAS SOLUTIONS</span></div>' +
          '<div style="font-size:11px;color:#475569;margin-top:2px;">' + escapeHtml(t('foot.coverageVal')) + '</div>' +
          '<div style="font-size:11px;color:#334155;margin-top:2px;">Hotline / Zalo: 0789 843 819 | Email: sale@altara.com.vn | Web: altara.com.vn</div>' +
        '</div>' +
        '<div style="text-align:right;font-family:monospace;font-size:11px;color:#334155;">' +
          '<div style="background:#FEF3C7;color:#92400E;padding:3px 8px;border:1px solid #F59E0B;border-radius:4px;font-weight:700;display:inline-block;">SAMPLE TECHNICAL DOCUMENT</div>' +
          '<div style="margin-top:4px;">SKU: <strong>' + escapeHtml(item.sku) + '</strong> (STT #' + item.stt + ')</div>' +
        '</div>' +
      '</div>';

    var innerContent = '';
    if (docType === 'coa') {
      innerContent =
        headerBlock +
        '<h3 style="font-size:16px;text-transform:uppercase;margin-bottom:4px;">' +
          (isEn ? 'CERTIFICATE OF ANALYSIS (SAMPLE COA — ISO/IEC 17025 & NIST TRACEABLE)' : 'CHỨNG CHỈ PHÂN TÍCH CHẤT LƯỢNG MẪU (COA — LIÊN KẾT CHUẨN NIST & ISO/IEC 17025)') +
        '</h3>' +
        '<p style="font-size:12px;color:#475569;margin-bottom:12px;">Standards Framework: ISO/IEC 17025:2017 • ISO 17034:2017 • ISO 6142-1 Gravimetric Preparation</p>' +
        '<table class="doc-sheet-table">' +
          '<tbody>' +
            '<tr><th style="width:26%;">Certificate Ref.</th><td>' + escapeHtml(certNo) + '</td><th style="width:24%;">Cylinder Serial (Sample)</th><td>' + escapeHtml(cylSerial) + '</td></tr>' +
            '<tr><th>Product Designation</th><td><strong>' + escapeHtml(isEn ? item.nameEn : item.nameVi) + '</strong></td><th>Chemical Formula</th><td><strong>' + escapeHtml(item.formula) + '</strong></td></tr>' +
            '<tr><th>Cylinder &amp; Valve</th><td>' + escapeHtml(item.alloy + ' | ' + item.valve) + '</td><th>Fill Pressure @ 20°C</th><td>' + escapeHtml(item.pressure) + '</td></tr>' +
            '<tr><th>Certification Date</th><td>' + today + '</td><th>Expiration / Shelf-Life</th><td>' + expYear + ' (' + item.shelfLifeMonths + ' Months)</td></tr>' +
          '</tbody>' +
        '</table>' +
        '<h4 style="font-size:13px;margin:14px 0 6px;">1. Certified Composition &amp; Metrological Uncertainty (k = 2, ~95% Confidence)</h4>' +
        '<table class="doc-sheet-table">' +
          '<thead><tr><th>Component</th><th>CAS Registry No.</th><th>Certified Range / Assay Specification</th><th>Expanded Uncertainty (k=2)</th></tr></thead>' +
          '<tbody>' + compRows + '</tbody>' +
        '</table>' +
        '<h4 style="font-size:13px;margin:14px 0 6px;">2. Analytical Method, Traceability &amp; Handling Requirements</h4>' +
        '<table class="doc-sheet-table">' +
          '<tbody>' +
            '<tr><th style="width:28%;">Analytical Method</th><td>' + escapeHtml(item.method) + '</td></tr>' +
            '<tr><th>Metrological Traceability</th><td>Gravimetric weights &amp; analytical detectors calibrated against NIST-traceable Primary Reference Materials (SRM / NMI).</td></tr>' +
            '<tr><th>Recommended Regulator</th><td>' + escapeHtml(isEn ? item.regulatorEn : item.regulatorVi) + '</td></tr>' +
            '<tr><th>Minimum Residual Pressure</th><td>Maintain positive residual pressure of <strong>3 – 5 bar (50 – 75 psig)</strong>; do not bleed cylinder to atmospheric zero.</td></tr>' +
          '</tbody>' +
        '</table>' +
        '<div style="margin-top:16px;padding-top:10px;border-top:1px dashed #CBD5E1;display:flex;justify-content:space-between;font-size:11px;color:#475569;">' +
          '<span>Altara Gas Solutions — Quality &amp; Metrology Division</span>' +
          '<span>Sample Preview Document • Contact sale@altara.com.vn for Batch COA</span>' +
        '</div>';
    } else {
      innerContent =
        headerBlock +
        '<h3 style="font-size:16px;text-transform:uppercase;margin-bottom:4px;">' +
          (isEn ? '16-SECTION GHS SAFETY DATA SHEET SUMMARY (SAMPLE MSDS)' : 'BẢNG DỮ LIỆU AN TOÀN HÓA CHẤT 16 MỤC CHUẨN GHS (BẢN MẪU MSDS)') +
        '</h3>' +
        '<p style="font-size:12px;color:#475569;margin-bottom:12px;">Product: <strong>' + escapeHtml(isEn ? item.nameEn : item.nameVi) + ' (' + escapeHtml(item.formula) + ')</strong> | UN No.: <strong>' + escapeHtml(item.unNumber) + '</strong></p>' +
        '<table class="doc-sheet-table">' +
          '<tbody>' +
            '<tr><th style="width:32%;">Sec 01. Identification</th><td>' + escapeHtml((isEn ? item.nameEn : item.nameVi) + ' — SKU ' + item.sku + ' | Altara Gas Solutions (Emergency/Tech Hotline: 0789 843 819, sale@altara.com.vn)') + '</td></tr>' +
            '<tr><th>Sec 02. Hazard Identification</th><td>GHS Classification: <strong>' + escapeHtml(ghsText) + '</strong>. ' + escapeHtml(isEn ? item.hazardEn : item.hazardVi) + '</td></tr>' +
            '<tr><th>Sec 03. Composition &amp; CAS</th><td>CAS Registry Numbers: <strong>' + escapeHtml(item.allCas.join(', ')) + '</strong> | Specification: ' + escapeHtml(isEn ? item.purityEn : item.purityVi) + '</td></tr>' +
            '<tr><th>Sec 04. First-Aid Measures</th><td>Inhalation: Move victim to fresh air immediately; administer oxygen/artificial respiration if breathing is difficult and seek urgent medical care. Eye/Skin contact with cold/corrosive jet: flush with water 15 min.</td></tr>' +
            '<tr><th>Sec 05. Fire-Fighting Measures</th><td>Cool fire-exposed cylinders with water spray from protected location. Do not extinguish leaking flammable gas flame unless leak can be safely shut off.</td></tr>' +
            '<tr><th>Sec 06. Accidental Release</th><td>Evacuate upwind, ensure forced ventilation, eliminate ignition sources (if GHS02), isolate cylinder valve if safe with SCBA.</td></tr>' +
            '<tr><th>Sec 07. Handling &amp; Storage</th><td>Chain cylinders upright &lt; 50°C in dry ventilated storage. Close valve after each use and retain <strong>3 – 5 bar</strong> positive residual pressure.</td></tr>' +
            '<tr><th>Sec 08. Exposure Controls / PPE</th><td>Use local exhaust/fume hood or purged gas cabinet; wear safety glasses, protective gloves, safety shoes, and gas detector monitor.</td></tr>' +
            '<tr><th>Sec 09. Physical &amp; Chemical</th><td>Compressed / Liquefied Gas in ' + escapeHtml(item.alloy) + '; Fill Pressure: ' + escapeHtml(item.pressure) + '; Valve: ' + escapeHtml(item.valve) + '.</td></tr>' +
            '<tr><th>Sec 10. Stability &amp; Reactivity</th><td>Stable for ' + item.shelfLifeMonths + ' months under recommended storage. Regulator compatibility: <strong>' + escapeHtml(isEn ? item.regulatorEn : item.regulatorVi) + '</strong>.</td></tr>' +
            '<tr><th>Sec 11. Toxicological Info</th><td>Refer to component occupational exposure limits (TWA/STEL). High concentrations displace oxygen or exert component-specific acute toxicity.</td></tr>' +
            '<tr><th>Sec 12. Ecological Info</th><td>Prevent uncontrolled venting; capture SF₆ or toxic corrosive exhaust streams through approved scrubbers/recovery bags.</td></tr>' +
            '<tr><th>Sec 13. Disposal Considerations</th><td>Do not puncture or scrap pressurized cylinders. Return cylinders with 3–5 bar residual pressure to Altara Gas Solutions for certified inspection/refill.</td></tr>' +
            '<tr><th>Sec 14. Transport Information</th><td>UN Number: <strong>' + escapeHtml(item.unNumber) + '</strong> | ADR / IMDG / IATA Class 2 Compressed/Liquefied Gas with valve protection cap installed.</td></tr>' +
            '<tr><th>Sec 15. Regulatory Information</th><td>Compliant with Globally Harmonized System of Classification and Labelling of Chemicals (GHS) 16-Section SDS standard.</td></tr>' +
            '<tr><th>Sec 16. Other Information</th><td>Prepared by Altara Gas Solutions Technical Compliance Desk • Web: altara.com.vn • Email: sale@altara.com.vn • Hotline: 0789 843 819.</td></tr>' +
          '</tbody>' +
        '</table>';
    }

    if (!standalone) return '<div class="doc-preview-sheet">' + innerContent + '</div>';

    return (
      '<!DOCTYPE html><html lang="' + state.lang + '"><head><meta charset="UTF-8">' +
      '<title>Altara Gas Solutions - ' + docType.toUpperCase() + ' - ' + escapeHtml(item.sku) + '</title>' +
      '<style>body{font-family:Segoe UI,Arial,sans-serif;color:#111827;padding:28px;max-width:920px;margin:0 auto;line-height:1.5;}' +
      'table{width:100%;border-collapse:collapse;margin:10px 0;}th,td{border:1px solid #CBD5E1;padding:7px 10px;text-align:left;font-size:12.5px;}' +
      'th{background:#F1F5F9;color:#0F172A;}@media print{body{padding:0;}}</style></head><body>' +
      innerContent +
      '</body></html>'
    );
  }

  function openDocumentPreview(skuCode, docType) {
    var item = findSku(skuCode);
    if (!item || !document.getElementById('docPreviewModal')) return;
    document.getElementById('docModalTag').textContent = docType === 'coa' ? 'ISO/IEC 17025 • NIST SAMPLE COA' : '16-SECTION GHS SAMPLE MSDS';
    document.getElementById('docModalTitle').textContent = (docType === 'coa' ? 'COA — ' : 'MSDS — ') + item.sku + ' | ' + (state.lang === 'en' ? item.nameEn : item.nameVi);
    document.getElementById('docModalBody').innerHTML = buildDocumentHtml(item, docType, false);
    state.activeDocHtml = buildDocumentHtml(item, docType, true);
    state.activeDocFilename = 'Altara-' + docType.toUpperCase() + '-' + item.sku + '.html';
    openModal('docPreviewModal');
  }

  /* ========================================================================
     10. GLOBAL CAS & FORMULA COMMAND PALETTE (Ctrl+K)
     ======================================================================== */
  function renderCommandResults(rawQuery) {
    var listEl = document.getElementById('cmdResultsList');
    if (!listEl) return;
    var isEn = state.lang === 'en';
    var results = [];
    for (var i = 0; i < CATALOG.length; i++) {
      if (matchesSku(CATALOG[i], rawQuery)) results.push(CATALOG[i]);
    }
    if (results.length === 0) {
      listEl.innerHTML = '<div style="padding:22px;text-align:center;color:var(--text-muted);font-size:0.86rem;">' + escapeHtml(t('prod.emptyTitle')) + '</div>';
      return;
    }
    var html = '';
    for (var r = 0; r < results.length; r++) {
      var it = results[r];
      html +=
        '<a href="san-pham-chi-tiet.html?sku=' + encodeURIComponent(it.sku) + '" class="cmd-result-item">' +
          '<div>' +
            '<div style="display:flex;align-items:center;gap:8px;">' +
              '<span class="sku-badge">' + escapeHtml(it.sku) + '</span>' +
              '<strong style="font-size:0.88rem;color:var(--text-primary);">' + escapeHtml(isEn ? it.nameEn : it.nameVi) + '</strong>' +
            '</div>' +
            '<div class="mono" style="font-size:0.74rem;color:var(--text-muted);margin-top:3px;">' +
              escapeHtml(it.formula) + ' • CAS: ' + escapeHtml(it.allCas.join(', ')) +
            '</div>' +
          '</div>' +
          '<span class="mono" style="font-size:0.75rem;color:var(--gold-bright);">' + (isEn ? 'Specs →' : 'Chi tiết →') + '</span>' +
        '</a>';
    }
    listEl.innerHTML = html;
  }

  function openCommandPalette(initialQuery) {
    if (!document.getElementById('cmdModal')) return;
    var inp = document.getElementById('cmdSearchInput');
    if (inp) {
      inp.value = initialQuery || '';
      renderCommandResults(inp.value);
    }
    openModal('cmdModal');
    setTimeout(function () { if (inp) inp.focus(); }, 60);
  }

  /* ========================================================================
     11. RFQ SELECT & DEMO QUOTE CONFIGURATOR (MODAL + EMBEDDED lien-he.html)
     ======================================================================== */
  function populateRfqSelect(sel, selectedSkuCode) {
    if (!sel) return;
    var isEn = state.lang === 'en';
    var html = '';
    for (var i = 0; i < CATALOG.length; i++) {
      var it = CATALOG[i];
      var label = it.sku + ' (STT ' + it.stt + ') — ' + (isEn ? it.nameEn : it.nameVi) + ' [' + it.formula + ']';
      html += '<option value="' + escapeHtml(it.sku) + '">' + escapeHtml(label) + '</option>';
    }
    sel.innerHTML = html;
    if (selectedSkuCode && findSku(selectedSkuCode)) {
      sel.value = selectedSkuCode.toUpperCase();
    }
  }

  function syncRfqDefaultsForSku(skuCode, concInput, regSelect) {
    var item = findSku(skuCode);
    if (!item) return;
    if (concInput) concInput.value = state.lang === 'en' ? item.purityEn : item.purityVi;
    if (regSelect) {
      if (item.sku === 'ALT-47' || item.sku === 'ALT-48') {
        regSelect.value = 'SS316L 0.5 LPM Fixed/Demand-Flow Regulator';
      } else if (item.regulatorType === 'SS316L' || item.regulatorType === 'MONEL') {
        regSelect.value = 'Full SS316L Dual-Stage Regulator';
      } else {
        regSelect.value = 'Chrome-Brass w/ SS316L Diaphragm Regulator';
      }
    }
  }

  function compileRfqForm(prefix) {
    var skuSel = document.getElementById(prefix + 'SkuSelect');
    var concEl = document.getElementById(prefix + 'ConcInput');
    var cylEl = document.getElementById(prefix + 'CylSelect');
    var qtyEl = document.getElementById(prefix + 'QtyInput');
    var regEl = document.getElementById(prefix + 'RegSelect');
    var nameEl = document.getElementById(prefix + 'NameInput');
    var phoneEl = document.getElementById(prefix + 'PhoneInput');
    var emailEl = document.getElementById(prefix + 'EmailInput');
    var errBox = document.getElementById(prefix + 'FormError');
    var preEl = document.getElementById(prefix + 'SummaryPre');
    var boxEl = document.getElementById(prefix + 'PreviewBox');
    var mailLink = document.getElementById(prefix + 'MailtoLink');
    if (!skuSel || !concEl || !nameEl || !phoneEl) return;

    var item = findSku(skuSel.value);
    var conc = concEl.value.trim();
    var cyl = cylEl ? cylEl.value : '8L AA6061 Passivated Aluminum';
    var qty = qtyEl ? (qtyEl.value.trim() || '1') : '1';
    var reg = regEl ? regEl.value : 'Full SS316L Dual-Stage Regulator';
    var name = nameEl.value.trim();
    var phone = phoneEl.value.trim();
    var email = emailEl ? emailEl.value.trim() : '';

    if (!conc || !name || !phone) {
      if (errBox) errBox.style.display = 'block';
      return;
    }
    if (errBox) errBox.style.display = 'none';

    var summaryLines = [
      '=== ALTARA GAS SOLUTIONS | TECHNICAL RFQ (DEMO PREVIEW) ===',
      'SKU / Formula : ' + item.sku + ' (STT #' + item.stt + ') — ' + item.formula,
      'Designation   : ' + (state.lang === 'en' ? item.nameEn : item.nameVi),
      'CAS Registry  : ' + item.allCas.join(', '),
      'Target Blend  : ' + conc,
      'Cylinder Spec : ' + cyl + ' × ' + qty + ' Cylinder(s)',
      'Valve / Reg.  : ' + item.valve + ' | ' + reg,
      'Docs Required : ISO/IEC 17025 & NIST-Traceable COA + 16-Section GHS MSDS',
      'Contact       : ' + name + ' | Tel/Zalo: ' + phone + (email ? (' | Email: ' + email) : ''),
      'Lead Time Est.: 10 – 20 Business Days Nationwide'
    ].join('\n');

    if (preEl) preEl.textContent = summaryLines;
    if (boxEl) boxEl.classList.add('visible');
    if (mailLink) {
      var subject = '[RFQ - Altara Gas Solutions] ' + item.sku + ' (' + item.formula + ') - ' + name;
      mailLink.setAttribute('href', 'mailto:sale@altara.com.vn?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(summaryLines));
    }
  }

  function openQuoteModal(skuCode, prefillObj) {
    if (!document.getElementById('quoteModal')) {
      window.location.href = 'lien-he.html' + (skuCode ? '?sku=' + encodeURIComponent(skuCode) : '');
      return;
    }
    var targetSku = skuCode || (CATALOG[0] ? CATALOG[0].sku : 'ALT-41');
    var sel = document.getElementById('rfqSkuSelect');
    populateRfqSelect(sel, targetSku);
    syncRfqDefaultsForSku(targetSku, document.getElementById('rfqConcInput'), document.getElementById('rfqRegSelect'));

    var previewBox = document.getElementById('rfqPreviewBox');
    var errBox = document.getElementById('rfqFormError');
    if (previewBox) previewBox.classList.remove('visible');
    if (errBox) errBox.style.display = 'none';

    if (prefillObj) {
      if (prefillObj.name && document.getElementById('rfqNameInput')) document.getElementById('rfqNameInput').value = prefillObj.name;
      if (prefillObj.phone && document.getElementById('rfqPhoneInput')) document.getElementById('rfqPhoneInput').value = prefillObj.phone;
      if (prefillObj.gas && document.getElementById('rfqConcInput')) document.getElementById('rfqConcInput').value = prefillObj.gas;
    }

    openModal('quoteModal');
    if (prefillObj && prefillObj.autoCompile) compileRfqForm('rfq');
  }

  /* ========================================================================
     12. WALKTHROUGH, ARTICLE READER & FAQ
     ======================================================================== */
  function renderWalkthroughStage(idx) {
    if (!WALKTHROUGH.length || !document.getElementById('wtStageTitle')) return;
    state.wtIndex = (idx + WALKTHROUGH.length) % WALKTHROUGH.length;
    var st = WALKTHROUGH[state.wtIndex];
    var isEn = state.lang === 'en';

    var tabs = document.querySelectorAll('[data-wt-step]');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle('active', i === state.wtIndex);
    }

    var bar = document.getElementById('wtProgressBar');
    if (bar) bar.style.width = ((state.wtIndex + 1) * 25) + '%';

    document.getElementById('wtTelemetryText').textContent = st.telemetry;
    document.getElementById('wtStageTitle').textContent = isEn ? st.titleEn : st.titleVi;
    document.getElementById('wtStageDesc').textContent = isEn ? st.descEn : st.descVi;

    var metrics = isEn ? st.metricsEn : st.metricsVi;
    var mHtml = '';
    for (var m = 0; m < metrics.length; m++) {
      mHtml += '<li>' + escapeHtml(metrics[m]) + '</li>';
    }
    document.getElementById('wtStageMetrics').innerHTML = mHtml;
  }

  function startWalkthroughTimer() {
    if (state.wtTimer) clearInterval(state.wtTimer);
    state.wtPlaying = true;
    var btn = document.getElementById('wtPlayPauseBtn');
    if (btn) btn.textContent = '⏸ Pause Auto-Play';
    state.wtTimer = setInterval(function () {
      if (state.wtPlaying) renderWalkthroughStage(state.wtIndex + 1);
    }, 4800);
  }

  function openWalkthroughModal(stageIdx) {
    if (!document.getElementById('walkthroughModal')) {
      window.location.href = 'gioi-thieu.html#process';
      return;
    }
    renderWalkthroughStage(stageIdx || 0);
    openModal('walkthroughModal');
    startWalkthroughTimer();
  }

  function openArticleModal(articleId) {
    if (!document.getElementById('articleModal')) {
      window.location.href = 'tin-tuc.html?article=' + encodeURIComponent(articleId);
      return;
    }
    var art = null;
    for (var i = 0; i < ARTICLES.length; i++) {
      if (ARTICLES[i].id === articleId) { art = ARTICLES[i]; break; }
    }
    if (!art) return;
    var isEn = state.lang === 'en';
    document.getElementById('artModalTag').textContent = isEn ? art.tagEn : art.tagVi;
    document.getElementById('artModalTitle').textContent = isEn ? art.titleEn : art.titleVi;
    document.getElementById('artModalReadTime').textContent = isEn ? art.readTimeEn : art.readTimeVi;

    var secs = isEn ? art.sectionsEn : art.sectionsVi;
    var bodyHtml = '';
    for (var s = 0; s < secs.length; s++) {
      bodyHtml +=
        '<div class="article-sec">' +
          '<h4>' + escapeHtml(secs[s].h) + '</h4>' +
          '<p>' + escapeHtml(secs[s].p) + '</p>' +
        '</div>';
    }
    document.getElementById('artModalBody').innerHTML = bodyHtml;

    var jumpBtn = document.getElementById('artModalJumpBtn');
    if (jumpBtn) {
      jumpBtn.onclick = function () {
        window.location.href = 'san-pham.html?cat=' + encodeURIComponent(art.relatedGroup || 'all');
      };
    }

    openModal('articleModal');
  }

  function renderFaqAccordion() {
    var mount = document.getElementById('faqAccordionMount');
    if (!mount) return;
    var isEn = state.lang === 'en';
    var html = '';
    for (var i = 0; i < FAQS.length; i++) {
      var isOpen = state.openFaqIndex === i;
      html +=
        '<div class="faq-item' + (isOpen ? ' open' : '') + '">' +
          '<button type="button" class="faq-q" data-faq-idx="' + i + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
            '<span>' + escapeHtml(isEn ? FAQS[i].qEn : FAQS[i].qVi) + '</span>' +
            '<span class="faq-icon">+</span>' +
          '</button>' +
          '<div class="faq-a">' + escapeHtml(isEn ? FAQS[i].aEn : FAQS[i].aVi) + '</div>' +
        '</div>';
    }
    mount.innerHTML = html;
  }

  function closeMobileDrawer() {
    var drawer = document.getElementById('mobileDrawer');
    var mobBtn = document.getElementById('mobileMenuBtn');
    if (drawer) {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    if (mobBtn) mobBtn.setAttribute('aria-expanded', 'false');
  }

  /* ========================================================================
     13. EVENT DELEGATION & KEYBOARD SHORTCUTS
     ======================================================================== */
  function bindEvents() {
    document.addEventListener('click', function (e) {
      var target = e.target;

      var langBtn = target.closest('[data-lang-btn]');
      if (langBtn) {
        applyLanguage(langBtn.getAttribute('data-lang-btn'));
        return;
      }

      var slideBtn = target.closest('[data-slide-btn]');
      if (slideBtn) {
        setHeroSlide(parseInt(slideBtn.getAttribute('data-slide-btn'), 10) || 0);
        startHeroAutoSlide();
        return;
      }

      var catCard = target.closest('[data-cat-card]');
      if (catCard) {
        var catId = catCard.getAttribute('data-cat-card');
        setCatalogFilter(state.group === catId ? 'all' : catId, state.query);
        return;
      }

      var pill = target.closest('[data-filter-pill]');
      if (pill) {
        setCatalogFilter(pill.getAttribute('data-filter-pill'), state.query);
        return;
      }

      var viewBtn = target.closest('[data-view-mode]');
      if (viewBtn) {
        state.viewMode = viewBtn.getAttribute('data-view-mode') || 'grid';
        var vBtns = document.querySelectorAll('[data-view-mode]');
        for (var v = 0; v < vBtns.length; v++) {
          vBtns[v].classList.toggle('active', vBtns[v].getAttribute('data-view-mode') === state.viewMode);
        }
        renderCatalog();
        return;
      }

      var skuTrigger = target.closest('[data-open-sku]');
      if (skuTrigger) {
        openSkuModal(skuTrigger.getAttribute('data-open-sku'));
        return;
      }

      var docBtn = target.closest('[data-gen-doc]');
      if (docBtn) {
        openDocumentPreview(docBtn.getAttribute('data-doc-sku'), docBtn.getAttribute('data-gen-doc'));
        return;
      }

      var cmdBtn = target.closest('[data-open-cmd]');
      if (cmdBtn) {
        openCommandPalette('');
        return;
      }

      var cmdChip = target.closest('[data-cmd-chip]');
      if (cmdChip) {
        var cmdInput = document.getElementById('cmdSearchInput');
        if (cmdInput) {
          cmdInput.value = cmdChip.getAttribute('data-cmd-chip');
          renderCommandResults(cmdInput.value);
        }
        return;
      }

      var quoteTrigger = target.closest('[data-open-quote]');
      if (quoteTrigger) {
        var qSku = quoteTrigger.getAttribute('data-open-quote');
        closeModal('skuModal');
        closeModal('walkthroughModal');
        closeMobileDrawer();
        openQuoteModal(qSku || (state.activeSku ? state.activeSku.sku : 'ALT-41'));
        return;
      }

      var stageCard = target.closest('[data-open-stage]');
      if (stageCard) {
        openWalkthroughModal(parseInt(stageCard.getAttribute('data-open-stage'), 10) || 0);
        return;
      }

      var wtTab = target.closest('[data-wt-step]');
      if (wtTab) {
        renderWalkthroughStage(parseInt(wtTab.getAttribute('data-wt-step'), 10) || 0);
        return;
      }

      var artBtn = target.closest('[data-open-article]');
      if (artBtn) {
        openArticleModal(artBtn.getAttribute('data-open-article'));
        return;
      }

      var faqBtn = target.closest('[data-faq-idx]');
      if (faqBtn) {
        var fIdx = parseInt(faqBtn.getAttribute('data-faq-idx'), 10);
        state.openFaqIndex = state.openFaqIndex === fIdx ? -1 : fIdx;
        renderFaqAccordion();
        return;
      }

      var closeBtn = target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.getAttribute('data-close-modal'));
        return;
      }
      if (target.classList.contains('modal-backdrop')) {
        closeModal(target.id);
        return;
      }

      if (target.closest('[data-mobile-link]')) {
        closeMobileDrawer();
      }
    });

    // Mobile drawer toggle
    var mobBtn = document.getElementById('mobileMenuBtn');
    if (mobBtn) {
      mobBtn.addEventListener('click', function () {
        var drawer = document.getElementById('mobileDrawer');
        if (!drawer) return;
        var isOpen = drawer.classList.toggle('open');
        mobBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      });
    }

    // Catalog Search Input & Clear (san-pham.html)
    var catSearch = document.getElementById('catalogSearchInput');
    if (catSearch) {
      catSearch.addEventListener('input', function () {
        state.query = catSearch.value;
        renderCatalog();
      });
    }
    var clearBtn = document.getElementById('searchClearBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        setCatalogFilter(state.group, '');
      });
    }

    // Cinema Walkthrough Frame (gioi-thieu.html)
    var cinemaCard = document.getElementById('openWalkthroughCard');
    if (cinemaCard) {
      cinemaCard.addEventListener('click', function () { openWalkthroughModal(0); });
      cinemaCard.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          openWalkthroughModal(0);
        }
      });
    }

    // Walkthrough controls
    var wtPause = document.getElementById('wtPlayPauseBtn');
    if (wtPause) {
      wtPause.addEventListener('click', function () {
        state.wtPlaying = !state.wtPlaying;
        wtPause.textContent = state.wtPlaying ? '⏸ Pause Auto-Play' : '▶ Resume Auto-Play';
      });
    }
    var wtNext = document.getElementById('wtNextBtn');
    if (wtNext) {
      wtNext.addEventListener('click', function () {
        renderWalkthroughStage(state.wtIndex + 1);
      });
    }

    // Command Palette live input
    var cmdInput = document.getElementById('cmdSearchInput');
    if (cmdInput) {
      cmdInput.addEventListener('input', function () {
        renderCommandResults(cmdInput.value);
      });
    }

    // Quote Modal Form
    var rfqSel = document.getElementById('rfqSkuSelect');
    if (rfqSel) {
      rfqSel.addEventListener('change', function () {
        syncRfqDefaultsForSku(rfqSel.value, document.getElementById('rfqConcInput'), document.getElementById('rfqRegSelect'));
      });
    }
    var quoteForm = document.getElementById('demoQuoteForm');
    if (quoteForm) {
      quoteForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        compileRfqForm('rfq');
      });
    }
    var copyBtn = document.getElementById('rfqCopyBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var pre = document.getElementById('rfqSummaryPre');
        if (!pre || !navigator.clipboard) return;
        navigator.clipboard.writeText(pre.textContent).then(function () {
          copyBtn.textContent = t('qmod.copied');
          setTimeout(function () { copyBtn.textContent = t('qmod.copyBtn'); }, 2000);
        }).catch(function () {});
      });
    }

    // Embedded Contact Page Quote Form (lien-he.html)
    var cRfqSel = document.getElementById('cRfqSkuSelect');
    if (cRfqSel) {
      cRfqSel.addEventListener('change', function () {
        syncRfqDefaultsForSku(cRfqSel.value, document.getElementById('cRfqConcInput'), document.getElementById('cRfqRegSelect'));
      });
    }
    var cQuoteForm = document.getElementById('contactQuoteForm');
    if (cQuoteForm) {
      cQuoteForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        compileRfqForm('cRfq');
      });
    }
    var cCopyBtn = document.getElementById('cRfqCopyBtn');
    if (cCopyBtn) {
      cCopyBtn.addEventListener('click', function () {
        var pre = document.getElementById('cRfqSummaryPre');
        if (!pre || !navigator.clipboard) return;
        navigator.clipboard.writeText(pre.textContent).then(function () {
          cCopyBtn.textContent = t('qmod.copied');
          setTimeout(function () { cCopyBtn.textContent = t('qmod.copyBtn'); }, 2000);
        }).catch(function () {});
      });
    }

    // Footer Quick Form -> redirects or opens Quote Modal pre-filled
    var footForm = document.getElementById('footerQuickForm');
    if (footForm) {
      footForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var fName = document.getElementById('fqName').value.trim();
        var fPhone = document.getElementById('fqPhone').value.trim();
        var fGas = document.getElementById('fqGas').value.trim();
        var fErr = document.getElementById('fqError');
        if (!fName || !fPhone || !fGas) {
          if (fErr) fErr.style.display = 'block';
          return;
        }
        if (fErr) fErr.style.display = 'none';

        var matchedCode = 'ALT-41';
        for (var i = 0; i < CATALOG.length; i++) {
          if (matchesSku(CATALOG[i], fGas)) {
            matchedCode = CATALOG[i].sku;
            break;
          }
        }
        openQuoteModal(matchedCode, { name: fName, phone: fPhone, gas: fGas, autoCompile: true });
      });
    }

    // COA / MSDS Print & Download HTML actions
    var printBtn = document.getElementById('docPrintBtn');
    if (printBtn) {
      printBtn.addEventListener('click', function () {
        if (!state.activeDocHtml) return;
        var win = window.open('', '_blank');
        if (win && win.document) {
          win.document.open();
          win.document.write(state.activeDocHtml);
          win.document.close();
          win.focus();
          setTimeout(function () { win.print(); }, 250);
        } else {
          window.print();
        }
      });
    }
    var dlBtn = document.getElementById('docDownloadBtn');
    if (dlBtn) {
      dlBtn.addEventListener('click', function () {
        if (!state.activeDocHtml) return;
        var blob = new Blob([state.activeDocHtml], { type: 'text/html;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = state.activeDocFilename || 'Altara-Document.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      });
    }

    // Keyboard shortcuts: Ctrl+K / Cmd+K for Command Palette, ESC to close modals
    document.addEventListener('keydown', function (ev) {
      if ((ev.ctrlKey || ev.metaKey) && (ev.key === 'k' || ev.key === 'K')) {
        ev.preventDefault();
        openCommandPalette('');
      } else if (ev.key === 'Escape') {
        closeAllModals();
        closeMobileDrawer();
      }
    });
  }

  /* ========================================================================
     14. INITIALIZATION
     ======================================================================== */
  function init() {
    highlightActiveNav();

    // Pre-read query params for san-pham.html
    var catParam = getQueryParam('cat');
    var qParam = getQueryParam('q');
    if (catParam && (catParam === 'all' || findCategory(catParam))) {
      state.group = catParam;
    }
    if (qParam) {
      state.query = qParam;
      var sInp = document.getElementById('catalogSearchInput');
      if (sInp) sInp.value = qParam;
    }

    // Pre-populate quote modal & contact page RFQ form
    var skuParam = getQueryParam('sku') || 'ALT-41';
    var rfqSel = document.getElementById('rfqSkuSelect');
    if (rfqSel) {
      populateRfqSelect(rfqSel, skuParam);
      syncRfqDefaultsForSku(skuParam, document.getElementById('rfqConcInput'), document.getElementById('rfqRegSelect'));
    }
    var cRfqSel = document.getElementById('cRfqSkuSelect');
    if (cRfqSel) {
      populateRfqSelect(cRfqSel, skuParam);
      syncRfqDefaultsForSku(skuParam, document.getElementById('cRfqConcInput'), document.getElementById('cRfqRegSelect'));
    }

    var initialLang = safeGetLang();
    applyLanguage(initialLang);
    bindEvents();
    startHeroAutoSlide();

    // Deep-link article modal on tin-tuc.html?article=...
    var artParam = getQueryParam('article');
    if (artParam && document.getElementById('articleModal')) {
      openArticleModal(artParam);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
