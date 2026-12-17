
  // Reveal-on-scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}
    });
  },{threshold:.05, rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('[data-anim]').forEach(el=>io.observe(el));


  // Single-open FAQ
  document.querySelectorAll('details.q').forEach(d=>{
    d.addEventListener('toggle',()=>{
      if(d.open){
        document.querySelectorAll('details.q').forEach(o=>{ if(o!==d) o.removeAttribute('open'); });
      }
    });
  });


  // -------- LANGUAGE TOGGLE (ES / EN) --------
  (function(){
    const TOGGLE = document.getElementById('langToggle');
    if (!TOGGLE) return;

    const targets = document.querySelectorAll('[data-en], [data-en-html]');
    targets.forEach(el => {
      if (el.hasAttribute('data-en-html')) {
        el.setAttribute('data-es-html', el.innerHTML);
      } else {
        el.setAttribute('data-es', el.textContent);
      }
    });

    // Placeholders on inputs
    const phTargets = document.querySelectorAll('[data-en-placeholder]');
    const hrefTargets = document.querySelectorAll('a[href][data-en-href]');
    hrefTargets.forEach(el => el.setAttribute('data-es-href', el.getAttribute('href')));

    const isBlog = /^\/blog(?:\/|$)/.test(window.location.pathname);
    const blogLanguage = /^\/blog\/en(?:\/|$)/.test(window.location.pathname) ? 'en' : 'es';

    function getBlogAltLangPath(targetLang) {
      if (!isBlog) return null;
      const variants = document.querySelectorAll('head link[rel="alternate"][hreflang][href]');
      for (const link of variants) {
        if (link.hreflang.toLowerCase().split('-')[0] !== targetLang) continue;
        const url = new URL(link.getAttribute('href'), window.location.origin);
        if (url.origin !== window.location.origin && url.origin !== 'https://accountingsl.com') continue;
        if (!/^\/blog\//.test(url.pathname)) continue;
        if (/^\/blog\/en(?:\/|$)/.test(url.pathname) !== (targetLang === 'en')) continue;
        if (url.pathname !== window.location.pathname) return url.pathname;
      }
      return null;
    }

    function updateBlogNavLinks(lang) {
      document.querySelectorAll('.nav-links a[href="/blog/"], .nav-links a[href="/blog/en/"]').forEach(function(a) {
        a.setAttribute('href', lang === 'en' ? '/blog/en/' : '/blog/');
      });
    }

    function setLang(lang, persist = true){
      document.documentElement.setAttribute('lang', lang);
      targets.forEach(el => {
        if (el.hasAttribute('data-en-html')) {
          el.innerHTML = el.getAttribute(lang === 'en' ? 'data-en-html' : 'data-es-html');
        } else {
          el.textContent = el.getAttribute(lang === 'en' ? 'data-en' : 'data-es');
        }
      });
      hrefTargets.forEach(el => el.setAttribute('href', el.getAttribute(lang === 'en' ? 'data-en-href' : 'data-es-href')));
      phTargets.forEach(el => {
        el.placeholder = el.getAttribute(lang === 'en' ? 'data-en-placeholder' : 'data-es-placeholder') || '';
      });
      document.querySelectorAll('.lang span[data-l]').forEach(s => {
        s.classList.toggle('on', s.getAttribute('data-l') === lang);
      });
      updateBlogNavLinks(lang);
      if (persist) { try { localStorage.setItem('sl_lang', lang); } catch(e) {} }
      document.dispatchEvent(new CustomEvent('sl:langchange', { detail: { lang: lang } }));
    }

    let current = 'es';
    if (isBlog) {
      // The body is translated at its own URL, not by the saved preference.
      current = blogLanguage;
      setLang(current, false);
      if (!getBlogAltLangPath(current === 'es' ? 'en' : 'es')) {
        document.querySelectorAll('#langToggle, .lang-mob-only').forEach(el => el.remove());
        return;
      }
    } else {
      try {
        const stored = localStorage.getItem('sl_lang');
        if (stored === 'en' || stored === 'es') current = stored;
      } catch(e) {}
      function contactLinkLanguage(){
        if (!/^\/contacto(?:\/|$)/.test(location.pathname) || !location.hash.startsWith('#solicitud?')) return '';
        const [language, duplicate] = new URLSearchParams(location.hash.slice('#solicitud?'.length)).getAll('lang');
        return duplicate === undefined && (language === 'en' || language === 'es') ? language : '';
      }
      current = contactLinkLanguage() || current;
      if (current === 'en') setLang('en', false);
      if (/^\/contacto(?:\/|$)/.test(location.pathname)) window.addEventListener('hashchange', () => {
        const language = contactLinkLanguage();
        if (language && current !== language) {
          current = language;
          setLang(language, false);
        }
      });
    }

    TOGGLE.addEventListener('click', () => {
      const next = (current === 'es') ? 'en' : 'es';
      const blogAlt = getBlogAltLangPath(next);
      if (blogAlt) {
        try { localStorage.setItem('sl_lang', next); } catch(e) {}
        window.location.href = blogAlt;
        return;
      }
      current = next;
      setLang(current);
    });
  })();

  // Compatibility for browsers still holding the previous static HTML.
  // -------- NAV DROPDOWN: HERRAMIENTAS --------
  (function(){
    if (document.querySelector('header[data-sl-nav]')) return;
    const dropdowns = document.querySelectorAll('.nav-dropdown');
    if (!dropdowns.length) return;

    function closeAll(except){
      dropdowns.forEach(function(drop){
        if (drop === except) return;
        drop.classList.remove('open');
        const btn = drop.querySelector('.nav-drop-toggle');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }

    dropdowns.forEach(function(drop){
      const btn = drop.querySelector('.nav-drop-toggle');
      if (!btn) return;
      btn.addEventListener('click', function(e){
        e.preventDefault();
        const open = !drop.classList.contains('open');
        closeAll(drop);
        drop.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      drop.querySelectorAll('a').forEach(function(link){
        link.addEventListener('click', function(){
          drop.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
        });
      });
    });

    document.addEventListener('click', function(e){
      if (!e.target.closest('.nav-dropdown')) closeAll();
    });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape') closeAll();
    });
  })();

  // -------- MOBILE MENU --------
  (function(){
    if (document.querySelector('header[data-sl-nav]')) return;
    const toggle = document.querySelector('.menu-toggle');
    const nav    = document.querySelector('.nav-links');
    if(!toggle || !nav) return;

    if (!nav.id) {
      let id = 'site-primary-navigation';
      while (document.getElementById(id)) id += '-menu';
      nav.id = id;
    }
    toggle.setAttribute('aria-controls', nav.id);
    toggle.setAttribute('aria-expanded', String(nav.classList.contains('mob-open')));

    function closeDropdowns(){
      nav.querySelectorAll('.nav-dropdown.open').forEach(function(drop){
        drop.classList.remove('open');
        const btn = drop.querySelector('.nav-drop-toggle');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }

    document.addEventListener('keydown', function(e){
      if (e.key !== 'Escape' || !nav.classList.contains('mob-open')) return;
      nav.classList.remove('mob-open');
      closeDropdowns();
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    });

    toggle.addEventListener('click', function(){
      const open = nav.classList.toggle('mob-open');
      toggle.setAttribute('aria-expanded', open);
      if (!open) closeDropdowns();
    });
    // close on link click
    nav.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        nav.classList.remove('mob-open');
        closeDropdowns();
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
    // close on outside click
    document.addEventListener('click', function(e){
      if(!e.target.closest('.nav') && nav.classList.contains('mob-open')){
        nav.classList.remove('mob-open');
        closeDropdowns();
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  })();

  // -------- SHARED NAVIGATION: native disclosures + mobile panel --------
  (function(){
    const header = document.querySelector('header[data-sl-nav]');
    if (!header) return;
    const nav = header.querySelector('.nav-links');
    const trigger = header.querySelector('.menu-toggle');
    if (!nav || !trigger) return;
    const langToggle = header.querySelector('#langToggle');
    const label = trigger.querySelector('span');
    const groups = Array.from(nav.querySelectorAll('details[data-nav-group]'));
    const small = window.matchMedia('(max-width: 899px), (max-height: 520px) and (pointer: coarse)');

    function isOpen() { return nav.classList.contains('mob-open'); }
    function updateLabels() {
      const en = document.documentElement.lang.startsWith('en');
      nav.setAttribute('aria-label', en ? 'Main navigation' : 'Navegación principal');
      if (langToggle) langToggle.setAttribute('aria-label', en ? 'ES/EN · Change language' : 'ES/EN · Cambiar idioma');
      if (label) label.textContent = isOpen() ? (en ? 'Close' : 'Cerrar') : (en ? 'Menu' : 'Menú');
    }
    function closeGroups(except) {
      groups.forEach(group => { if (group !== except && group.open) group.open = false; });
    }
    function setMenu(open, restoreFocus) {
      nav.classList.toggle('mob-open', open);
      trigger.setAttribute('aria-expanded', String(open));
      if (!open) closeGroups();
      updateLabels();
      if (restoreFocus && small.matches) trigger.focus({preventScroll:true});
    }

    groups.forEach(group => {
      // Summary retains native pointer, keyboard and screen-reader semantics.
      group.addEventListener('toggle', () => { if (group.open) closeGroups(group); });
    });
    trigger.addEventListener('click', () => {
      const open = !isOpen();
      setMenu(open, !open);
      if (open) nav.querySelector('a').focus({preventScroll:true});
    });

    nav.addEventListener('click', event => {
      const link = event.target.closest('a[href]');
      // Navigation stays native, including modified clicks and new tabs.
      if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (small.matches && isOpen()) setMenu(false, false);
      else closeGroups();
    });

    function dismissWhenOutside(target) {
      if (header.contains(target)) return;
      if (isOpen()) setMenu(false, false);
      else closeGroups();
    }
    document.addEventListener('click', event => dismissWhenOutside(event.target));
    document.addEventListener('focusin', event => dismissWhenOutside(event.target));
    header.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      const group = event.target.closest('details[data-nav-group][open]') || groups.find(item => item.open);
      if (group) {
        event.preventDefault();
        group.open = false;
        group.querySelector('summary').focus({preventScroll:true});
      } else if (small.matches && isOpen()) {
        event.preventDefault();
        setMenu(false, true);
      }
    });

    function resetLayout() {
      const active = document.activeElement;
      const inside = nav.contains(active);
      setMenu(false, inside);
      if (!small.matches && (active === trigger || (inside && !active.getClientRects().length))) {
        (nav.querySelector('a[aria-current]') || nav.querySelector('a')).focus({preventScroll:true});
      }
    }
    if (small.addEventListener) small.addEventListener('change', resetLayout);
    else small.addListener(resetLayout); // Older Safari.
    document.addEventListener('sl:langchange', updateLabels);
    updateLabels();
    header.classList.add('sl-nav-ready');
  })();

  // -------- 2025 TAX RELIEF CALCULATOR --------
  (function(){
    const form = document.getElementById('reliefCalculator');
    if (!form) return;

    const filingStatusDeductions = {
      single: {
        label: 'Soltero',
        enLabel: 'Single',
        deduction: 3500,
      },
      married: {
        label: 'Casado',
        enLabel: 'Married',
        deduction: 7000,
      },
    };

    const currentRates2025 = [
      { min: 0, max: 9000, baseTax: 0, rate: 0, excessOver: 0 },
      { min: 9001, max: 25000, baseTax: 0, rate: 0.07, excessOver: 9000 },
      { min: 25001, max: 41500, baseTax: 1120, rate: 0.14, excessOver: 25000 },
      { min: 41501, max: 61500, baseTax: 3430, rate: 0.25, excessOver: 41500 },
      { min: 61501, max: Infinity, baseTax: 8430, rate: 0.33, excessOver: 61500 },
    ];

    const proposedRates2025 = [
      { min: 0, max: 12500, baseTax: 0, rate: 0, excessOver: 0 },
      { min: 12501, max: 25000, baseTax: 0, rate: 0.06, excessOver: 12500 },
      { min: 25001, max: 50000, baseTax: 750, rate: 0.12, excessOver: 25000 },
      { min: 50001, max: 100000, baseTax: 3750, rate: 0.24, excessOver: 50000 },
      { min: 100001, max: 150000, baseTax: 15750, rate: 0.29, excessOver: 100000 },
      { min: 150001, max: Infinity, baseTax: 30250, rate: 0.33, excessOver: 150000 },
    ];

    function parseMoney(value){
      const parsed = Number(value);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    }

    function calculateTax(netIncome, rates){
      const bracket = rates.find(function(rate){
        return netIncome >= rate.min && netIncome <= rate.max;
      }) || rates[rates.length - 1];
      return Math.max(0, bracket.baseTax + ((netIncome - bracket.excessOver) * bracket.rate));
    }

    function getCurrentLang(){
      return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'es';
    }

    function formatCurrency(value){
      return new Intl.NumberFormat(getCurrentLang() === 'en' ? 'en-US' : 'es-PR', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
      }).format(value || 0);
    }

    function formatPercent(value){
      return new Intl.NumberFormat(getCurrentLang() === 'en' ? 'en-US' : 'es-PR', {
        style: 'percent',
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }).format(value || 0);
    }

    function calculateReliefEstimate(input){
      const grossIncome = parseMoney(input.grossIncome);
      const status = filingStatusDeductions[input.filingStatus] || filingStatusDeductions.single;
      const dependents = Math.max(0, Math.floor(parseMoney(input.dependents)));
      const otherDeductions = parseMoney(input.otherDeductions);
      const personalDeduction = status.deduction;

      const currentDeductions = personalDeduction + (dependents * 2500) + otherDeductions;
      const proposedDeductions = personalDeduction + (dependents * 5000) + otherDeductions;

      const currentNetIncome = Math.max(0, grossIncome - currentDeductions);
      const proposedNetIncome = Math.max(0, grossIncome - proposedDeductions);

      const currentTaxBeforeDiscount = calculateTax(currentNetIncome, currentRates2025);
      const currentTax = currentTaxBeforeDiscount * 0.92;
      const proposedTax = calculateTax(proposedNetIncome, proposedRates2025);
      const estimatedRelief = Math.max(0, currentTax - proposedTax);

      return {
        grossIncome,
        filingStatusLabel: status.label,
        filingStatusEnLabel: status.enLabel,
        dependents,
        currentNetIncome,
        proposedNetIncome,
        currentTax,
        proposedTax,
        estimatedRelief,
        effectiveRateCurrent: grossIncome > 0 ? currentTax / grossIncome : 0,
        effectiveRateProposed: grossIncome > 0 ? proposedTax / grossIncome : 0,
      };
    }

    const outputIds = [
      'currentNetIncome',
      'proposedNetIncome',
      'currentTax',
      'proposedTax',
      'estimatedRelief',
      'effectiveRateCurrent',
      'effectiveRateProposed',
    ];
    const outputs = outputIds.reduce(function(map, id){
      map[id] = document.getElementById(id);
      return map;
    }, {});
    const results = document.querySelector('.calc-results');
    const whatsappLinks = [
      document.getElementById('reliefWhatsapp'),
      document.getElementById('reliefWhatsappBottom'),
    ].filter(Boolean);

    function updateCalculator(){
      const estimate = calculateReliefEstimate({
        grossIncome: form.grossIncome.value,
        filingStatus: form.filingStatus.value,
        dependents: form.dependents.value,
        otherDeductions: form.otherDeductions.value,
      });

      if (results) {
        results.classList.add('updating');
        window.setTimeout(function(){ results.classList.remove('updating'); }, 160);
      }

      if (outputs.currentNetIncome) outputs.currentNetIncome.textContent = formatCurrency(estimate.currentNetIncome);
      if (outputs.proposedNetIncome) outputs.proposedNetIncome.textContent = formatCurrency(estimate.proposedNetIncome);
      if (outputs.currentTax) outputs.currentTax.textContent = formatCurrency(estimate.currentTax);
      if (outputs.proposedTax) outputs.proposedTax.textContent = formatCurrency(estimate.proposedTax);
      if (outputs.estimatedRelief) outputs.estimatedRelief.textContent = formatCurrency(estimate.estimatedRelief);
      if (outputs.effectiveRateCurrent) outputs.effectiveRateCurrent.textContent = formatPercent(estimate.effectiveRateCurrent);
      if (outputs.effectiveRateProposed) outputs.effectiveRateProposed.textContent = formatPercent(estimate.effectiveRateProposed);

      // An outbound contact link never receives form or estimate values.
      const message = getCurrentLang() === 'en'
        ? "Hello, I’d like guidance about the 2025 tax relief calculator."
        : "Hola, me gustaría orientación sobre la calculadora de alivio contributivo 2025.";
      const href = 'https://wa.me/17879617041?text=' + encodeURIComponent(message);
      whatsappLinks.forEach(function(link){ link.href = href; });
    }

    form.addEventListener('input', updateCalculator);
    form.addEventListener('change', updateCalculator);
    document.addEventListener('sl:langchange', updateCalculator);
    updateCalculator();
  })();

  // -------- PR TAX CALENDAR RULE ENGINE --------
  (function(){
    const root = document.querySelector('[data-tax-calendar]');
    if (!root) return;

    const calendarData = window.SL_TAX_CALENDAR_PR || {};
    const ics = window.SL_TAX_CALENDAR_ICS;
    const taxCalendarRules = calendarData.taxCalendarRules || [];
    const filingDatesByYear = calendarData.filingDatesByYear || {};
    const sourceObligationChecklist = calendarData.sourceObligationChecklist || [];
    const validateCalendarRulesCompleteness = calendarData.validateCalendarRulesCompleteness || function(){
      return { sourceCount: 0, loadedCount: 0, missingCount: 0, duplicateCount: 0, requiresReviewCount: 0, confirmedSourceCount: 0, pendingSourceCount: 0, missing: [], duplicates: [] };
    };
    const validation = validateCalendarRulesCompleteness(sourceObligationChecklist, taxCalendarRules);

    const els = {
      nextTitle: document.getElementById('calendarNextTitle'),
      nextDate: document.getElementById('calendarNextDate'),
      nextAgency: document.getElementById('calendarNextAgency'),
      next7: document.getElementById('calendarNext7'),
      next30: document.getElementById('calendarNext30'),
      thisMonth: document.getElementById('calendarThisMonth'),
      requiresReview: document.getElementById('calendarRequiresReview'),
      pendingSources: document.getElementById('calendarPendingSources'),
      monthLabel: document.getElementById('calendarMonthLabel'),
      monthGrid: document.getElementById('calendarMonthGrid'),
      dayDetail: document.getElementById('calendarDayDetail'),
      exportMonth: document.getElementById('calendarExportMonth'),
      exportCount: document.getElementById('calendarExportCount'),
      deadlineList: document.getElementById('deadlineList'),
      reviewList: document.getElementById('calendarReviewList'),
      technicalRows: document.getElementById('calendarTechnicalRows'),
      validationStatus: document.getElementById('calendarValidationStatus'),
      tableSearch: document.getElementById('calendarTableSearch'),
      prevMonth: document.getElementById('calendarPrevMonth'),
      nextMonth: document.getElementById('calendarNextMonth'),
      today: document.getElementById('calendarToday'),
      taxpayer: document.getElementById('calendarTaxpayer'),
      agency: document.getElementById('calendarAgency'),
      views: root.querySelectorAll('[data-calendar-view-button]'),
      rangeButtons: root.querySelectorAll('[data-agenda-range]'),
    };

    const state = {
      today: startOfDay(new Date()),
      viewDate: startOfDay(new Date()),
      taxpayer: 'all',
      agency: 'all',
      agendaRange: '7',
      tableSearch: '',
      selectedDayKey: '',
      exportMonthEvents: [],
      exportDayEvents: [],
    };

    // Persist only the four display choices, never dates, form data or identifiers.
    const preferenceKey = 'sl_tax_calendar_display_v1';
    const valuesIn = select => Array.from(select.options, option => option.value);
    const options = {
      taxpayer: valuesIn(els.taxpayer),
      agency: valuesIn(els.agency),
      range: Array.from(els.rangeButtons, button => button.getAttribute('data-agenda-range')),
      view: ['calendar','agenda'],
    };
    let viewPreference = 'calendar';
    try {
      const saved = JSON.parse(localStorage.getItem(preferenceKey) || '{}') || {};
      if (options.taxpayer.includes(saved.taxpayer)) state.taxpayer = saved.taxpayer;
      if (options.agency.includes(saved.agency)) state.agency = saved.agency;
      if (options.range.includes(saved.range)) state.agendaRange = saved.range;
      if (options.view.includes(saved.view)) viewPreference = saved.view;
    } catch(e) {}
    els.taxpayer.value = state.taxpayer;
    els.agency.value = state.agency;
    function markAgendaRange() {
      els.rangeButtons.forEach(function(btn){
        const active = btn.getAttribute('data-agenda-range') === state.agendaRange;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }
    markAgendaRange();
    function saveDisplayPreferences() {
      try {
        localStorage.setItem(preferenceKey, JSON.stringify({
          taxpayer: state.taxpayer, agency: state.agency, range: state.agendaRange, view: viewPreference,
        }));
      } catch(e) {}
    }

    function getCurrentLang(){
      return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'es';
    }

    function startOfDay(date) {
      return new Date(date.getFullYear(), date.getMonth(), date.getDate());
    }

    function addDays(date, days) {
      const next = new Date(date);
      next.setDate(next.getDate() + days);
      return startOfDay(next);
    }

    function addBusinessDays(date, businessDays) {
      let current = startOfDay(date);
      let remaining = businessDays;
      while (remaining > 0) {
        current = addDays(current, 1);
        if (current.getDay() !== 0 && current.getDay() !== 6) remaining -= 1;
      }
      return current;
    }

    function adjustDueDate(date, adjustmentRule) {
      const adjusted = startOfDay(date);
      if (adjustmentRule !== 'next_business_day_if_weekend') return adjusted;
      if (adjusted.getDay() === 6) return addDays(adjusted, 2);
      if (adjusted.getDay() === 0) return addDays(adjusted, 1);
      return adjusted;
      // Future phase: apply official Puerto Rico and federal holidays here.
    }

    function buildEvent(rule, year, month, day, options) {
      const rawDate = new Date(year, month - 1, day);
      // IVU: the ordinary next workday for March 20, 2027 is itself a PR holiday.
      // Hacienda SC 2915 filing guide and OATRH ME 12-2026. Do not apply to federal rules.
      const dueDate = rule.id === 'ivu-impuesto-sobre-ventas-y-uso' && year === 2027 && month === 3
        ? new Date(2027, 2, 23)
        : adjustDueDate(rawDate, rule.adjustmentRule);
      return Object.assign({
        id: rule.id + '-' + year + '-' + month + '-' + day,
        obligationId: rule.id,
        sourceKey: rule.sourceKey,
        title: rule.title,
        agency: rule.agency,
        appliesTo: rule.appliesTo,
        frequency: rule.frequency,
        ruleType: rule.ruleType,
        dueRuleText: rule.dueRuleText,
        adjustmentRule: rule.adjustmentRule,
        sourceConfirmed: rule.sourceConfirmed,
        sourceStatus: rule.sourceStatus,
        notes: rule.notes,
        requiresReview: rule.requiresReview,
        dueDate: dueDate,
      }, options || {});
    }

    function annualFilingRule(rule, year) {
      const overrides = filingDatesByYear[year];
      const official = overrides && overrides[rule.id];
      if (!official) return null;
      const dates = official.dates.map(function(date){
        return new Intl.DateTimeFormat(getCurrentLang() === 'en' ? 'en-US' : 'es-PR', {
          month: 'long', day: 'numeric',
        }).format(new Date(year, date[0] - 1, date[1]));
      });
      const conditional = official.conditional
        ? (getCurrentLang() === 'en' ? ', as applicable' : ', según aplique') : '';
      return Object.assign({}, rule, {
        title: official.title || rule.title,
        adjustmentRule: 'none',
        dueRuleText: dates.join(' / ') + ' (' + year + ')' + conditional,
        notes: official.notes || (getCurrentLang() === 'en'
          ? 'Filing date for tax year 2026 per Hacienda BI RI 26-06.'
          : 'Fecha de radicación del año contributivo 2026 según Hacienda BI RI 26-06.'),
        sourceConfirmed: true,
        sourceStatus: 'confirmed',
        requiresReview: !!official.conditional,
        officialDates: official.dates,
      });
    }

    function generateEventsForYear(year, rules) {
      return rules.flatMap(function(rule){
        const annual = annualFilingRule(rule, year);
        if (annual) {
          return annual.officialDates.map(function(date){
            return buildEvent(annual, year, date[0], date[1]);
          });
        }
        if (rule.ruleType === 'fixed_day_monthly') {
          return Array.from({ length: 12 }, function(_, monthIndex){
            return buildEvent(rule, year, monthIndex + 1, rule.day);
          });
        }
        if (rule.ruleType === 'fixed_annual') {
          return [buildEvent(rule, year, rule.month, rule.day)];
        }
        if (rule.ruleType === 'fixed_quarterly' || rule.ruleType === 'quarterly_specific_dates' || rule.ruleType === 'semiannual_specific_dates') {
          return (rule.dates || []).map(function(date){
            const eventYear = date.month === 1 && rule.frequency === 'quarterly' ? year + 1 : year;
            return buildEvent(rule, eventYear, date.month, date.day);
          });
        }
        if (rule.ruleType === 'date_window') {
          return [buildEvent(rule, year, rule.startMonth, rule.startDay, {
            windowEndDate: adjustDueDate(new Date(year, rule.endMonth - 1, rule.endDay), rule.adjustmentRule),
          })];
        }
        if (rule.ruleType === 'relative_to_date') {
          return [Object.assign(buildEvent(rule, year, rule.baseMonth, rule.baseDay), {
            dueDate: adjustDueDate(addBusinessDays(new Date(year, rule.baseMonth - 1, rule.baseDay), rule.businessDaysAfter || 0), rule.adjustmentRule),
          })];
        }
        if ((rule.ruleType === 'manual_review' || rule.ruleType === 'variable') && rule.approximateMonth) {
          return [buildEvent(rule, year, rule.approximateMonth, 1, { isApproximate: true })];
        }
        return [];
      }).sort(function(a, b){ return a.dueDate - b.dueDate; });
    }

    function getUpcomingDeadlines(events, currentDate) {
      const today = startOfDay(currentDate);
      return events
        .filter(function(event){ return startOfDay(event.dueDate) >= today; })
        .map(function(event){
          const daysRemaining = Math.round((startOfDay(event.dueDate) - today) / 86400000);
          return Object.assign({}, event, {
            daysRemaining: daysRemaining,
            urgency: getUrgency(daysRemaining),
          });
        })
        .sort(function(a, b){ return a.dueDate - b.dueDate; });
    }

    function getUrgency(daysRemaining) {
      if (daysRemaining < 0) return 'overdue';
      if (daysRemaining <= 7) return 'critical';
      if (daysRemaining <= 30) return 'soon';
      return 'normal';
    }

    function ruleMatchesFilter(rule, filter) {
      if (filter === 'all') return true;
      if (filter === 'source_confirmed') return rule.sourceStatus === 'confirmed';
      if (filter === 'pending_review') return rule.sourceStatus !== 'confirmed';
      if (filter === 'requires_review') return !!rule.requiresReview;
      return rule.agency === filter || rule.agency.indexOf(filter) !== -1 || rule.appliesTo.includes(filter);
    }

    function eventMatchesFilter(event, filter) {
      if (filter === 'all') return true;
      if (filter === 'source_confirmed') return event.sourceStatus === 'confirmed';
      if (filter === 'pending_review') return event.sourceStatus !== 'confirmed';
      if (filter === 'requires_review') return !!event.requiresReview;
      return event.agency === filter || event.agency.indexOf(filter) !== -1 || event.appliesTo.includes(filter);
    }

    function formatDate(date, options) {
      return new Intl.DateTimeFormat(getCurrentLang() === 'en' ? 'en-US' : 'es-PR', options || {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(date);
    }

    function labelForEvent(event) { return event.title; }
    function appliesLabel(item) { return item.appliesTo.join(' · '); }

    function reviewMark(item) {
      return '';
    }

    function frequencyLabel(frequency) {
      const labels = {
        mensual: ['Mensual', 'Monthly'],
        trimestral: ['Trimestral', 'Quarterly'],
        anual: ['Anual', 'Annual'],
        semestral: ['Semestral', 'Semiannual'],
        una_sola_vez: ['Una sola vez', 'One time'],
        por_transacción: ['Por transacción', 'Per transaction'],
        mensual___bisemanal: ['Mensual / Bisemanal', 'Monthly / semiweekly'],
      };
      const value = labels[frequency] || [frequency.replace(/_/g, ' '), frequency.replace(/_/g, ' ')];
      return getCurrentLang() === 'en' ? value[1] : value[0];
    }

    function daysLabel(days) {
      const lang = getCurrentLang();
      if (days < 0) {
        const elapsed = -days;
        return lang === 'en' ? (elapsed === 1 ? '1 day ago' : elapsed + ' days ago') :
          (elapsed === 1 ? 'Venció hace 1 día' : 'Venció hace ' + elapsed + ' días');
      }
      if (days === 0) return lang === 'en' ? 'Today' : 'Hoy';
      if (days === 1) return lang === 'en' ? '1 day left' : 'Falta 1 día';
      return lang === 'en' ? days + ' days left' : 'Faltan ' + days + ' días';
    }

    function urgencyLabel(urgency) {
      const labels = { overdue: ['Vencido', 'Overdue'], critical: ['Crítico', 'Critical'], soon: ['Pronto', 'Soon'], normal: ['Normal', 'Normal'] };
      const value = labels[urgency] || labels.normal;
      return getCurrentLang() === 'en' ? value[1] : value[0];
    }

    function sourceStatusLabel(item) {
      if (item.sourceStatus === 'confirmed') return getCurrentLang() === 'en' ? 'Source confirmed' : 'Fuente confirmada';
      return getCurrentLang() === 'en' ? 'Pending review' : 'Pendiente de revisión';
    }

    function automationLabel(item) {
      if (item.requiresReview) return getCurrentLang() === 'en' ? 'Requires review' : 'Requiere revisión';
      return getCurrentLang() === 'en' ? 'Automatic' : 'Automático';
    }

    function getFilteredRules() {
      return taxCalendarRules
        .map(function(rule){ return annualFilingRule(rule, state.viewDate.getFullYear()) || rule; })
        .filter(function(rule){ return ruleMatchesFilter(rule, state.taxpayer) && ruleMatchesFilter(rule, state.agency); });
    }

    function getFilteredEvents() {
      const year = state.viewDate.getFullYear();
      const years = [year - 1, year, year + 1];
      return years.flatMap(function(y){ return generateEventsForYear(y, taxCalendarRules); })
        .filter(function(event){ return eventMatchesFilter(event, state.taxpayer) && eventMatchesFilter(event, state.agency); });
    }

    function filterByAgendaRange(events) {
      if (state.agendaRange === 'year') {
        const year = state.viewDate.getFullYear();
        const today = startOfDay(state.today);
        return events.filter(function(event){ return event.dueDate.getFullYear() === year; })
          .map(function(event){
            const daysRemaining = Math.round((startOfDay(event.dueDate) - today) / 86400000);
            return Object.assign({}, event, { daysRemaining: daysRemaining, urgency: getUrgency(daysRemaining) });
          }).sort(function(a, b){ return a.dueDate - b.dueDate; });
      }
      const upcoming = getUpcomingDeadlines(events, state.today);
      if (state.agendaRange === '7') return upcoming.filter(function(event){ return event.daysRemaining <= 7; }).slice(0, 10);
      if (state.agendaRange === '30') return upcoming.filter(function(event){ return event.daysRemaining <= 30; }).slice(0, 10);
      if (state.agendaRange === 'month') {
        return upcoming.filter(function(event){
          return event.dueDate.getFullYear() === state.today.getFullYear() && event.dueDate.getMonth() === state.today.getMonth();
        }).slice(0, 10);
      }
      return [];
    }

    function renderDashboard(events, rules) {
      const upcoming = getUpcomingDeadlines(events, state.today).filter(function(event){ return !event.requiresReview || event.isApproximate; });
      const next = upcoming[0];
      const next7 = upcoming.filter(function(event){ return event.daysRemaining <= 7; }).length;
      const next30 = upcoming.filter(function(event){ return event.daysRemaining <= 30; }).length;
      const thisMonth = events.filter(function(event){ return event.dueDate.getFullYear() === state.today.getFullYear() && event.dueDate.getMonth() === state.today.getMonth(); });
      els.nextTitle.textContent = next ? labelForEvent(next) : (getCurrentLang() === 'en' ? 'No upcoming deadlines' : 'Sin próximos vencimientos');
      els.nextDate.textContent = next ? formatDate(next.dueDate) + ' · ' + daysLabel(next.daysRemaining) : '—';
      els.next7.textContent = next7;
      els.next30.textContent = next30;
      els.thisMonth.textContent = thisMonth.length;
      if (els.requiresReview) els.requiresReview.textContent = rules.filter(function(rule){ return rule.requiresReview; }).length;
      if (els.pendingSources) els.pendingSources.textContent = rules.filter(function(rule){ return rule.sourceStatus !== 'confirmed'; }).length;
      if (els.nextAgency) {
        els.nextAgency.hidden = !next;
        els.nextAgency.textContent = next ? next.agency : '';
      }
    }

    function renderMonth(events) {
      const year = state.viewDate.getFullYear();
      const month = state.viewDate.getMonth();
      els.monthLabel.textContent = new Intl.DateTimeFormat(getCurrentLang() === 'en' ? 'en-US' : 'es-PR', { month: 'long', year: 'numeric' }).format(state.viewDate);
      const firstDay = new Date(year, month, 1);
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const leadingDays = firstDay.getDay();
      const cells = [];
      for (let i = 0; i < leadingDays; i++) cells.push({ muted: true });
      for (let day = 1; day <= daysInMonth; day++) cells.push({ day: day, date: new Date(year, month, day) });
      while (cells.length % 7 !== 0) cells.push({ muted: true });
      const lang = getCurrentLang();
      const focusedDay = els.monthGrid.contains(document.activeElement) ? document.activeElement.getAttribute('data-calendar-day') : null;
      const fragment = document.createDocumentFragment();
      cells.forEach(function(cell){
        if (cell.muted) {
          const empty = document.createElement('div');
          empty.className = 'calendar-cell';
          empty.style.background = 'var(--paper)';
          empty.setAttribute('aria-hidden', 'true');
          fragment.appendChild(empty);
          return;
        }
        const count = events.filter(function(event){ return event.dueDate.getFullYear() === year && event.dueDate.getMonth() === month && event.dueDate.getDate() === cell.day; }).length;
        const dayKey = year + '-' + (month + 1) + '-' + cell.day;
        const selected = state.selectedDayKey === dayKey;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'calendar-cell' + (cell.date.getTime() === state.today.getTime() ? ' is-today' : '') + (selected ? ' is-selected' : '');
        button.setAttribute('data-calendar-day', dayKey);
        button.setAttribute('aria-controls', 'calendarDayDetail');
        button.setAttribute('aria-pressed', String(selected));
        if (cell.date.getTime() === state.today.getTime()) button.setAttribute('aria-current', 'date');
        const obligationLabel = lang === 'en' ? (count === 1 ? 'deadline' : 'deadlines') : (count === 1 ? 'vencimiento' : 'vencimientos');
        button.setAttribute('aria-label', formatDate(cell.date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) + ' · ' + count + ' ' + obligationLabel);
        const number = document.createElement('strong');
        number.textContent = cell.day;
        button.appendChild(number);
        if (count) {
          const dot = document.createElement('span');
          dot.className = 'calendar-dot';
          dot.setAttribute('aria-hidden', 'true');
          button.appendChild(dot);
        }
        fragment.appendChild(button);
      });
      els.monthGrid.replaceChildren(fragment);
      if (focusedDay) {
        const nextFocus = els.monthGrid.querySelector('[data-calendar-day="' + focusedDay + '"]');
        if (nextFocus) nextFocus.focus({ preventScroll: true });
      }
      renderDayDetail(events);
    }

    function renderDayDetail(events) {
      if (!els.dayDetail) return;
      state.exportDayEvents = [];
      if (!state.selectedDayKey) {
        els.dayDetail.hidden = true;
        els.dayDetail.innerHTML = '';
        return;
      }
      const parts = state.selectedDayKey.split('-').map(Number);
      const selectedDate = new Date(parts[0], parts[1] - 1, parts[2]);
      const dayEvents = events.filter(function(event){
        return event.dueDate.getFullYear() === parts[0] && event.dueDate.getMonth() === parts[1] - 1 && event.dueDate.getDate() === parts[2];
      });
      els.dayDetail.hidden = false;
      state.exportDayEvents = dayEvents;
      const empty = getCurrentLang() === 'en'
        ? 'No deadlines for this day and these filters.'
        : 'No hay vencimientos para este día con estos filtros.';
      els.dayDetail.innerHTML = '<div class="calendar-day-detail-head">' +
        '<div><span class="section-tag">' + (getCurrentLang() === 'en' ? 'Day detail' : 'Detalle del día') + '</span><h3>' + formatDate(selectedDate, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) + '</h3></div>' +
        '<button type="button" id="calendarCloseDayDetail">' + (getCurrentLang() === 'en' ? 'Close' : 'Cerrar') + '</button>' +
      '</div>' +
      (!dayEvents.length ? '<p>' + empty + '</p>' : '<div class="calendar-day-detail-list">' + dayEvents.map(function(event, index){
        return '<article class="calendar-day-detail-item">' +
          '<h4>' + labelForEvent(event) + reviewMark(event) + '</h4>' +
          '<div class="deadline-meta"><span>' + event.agency + '</span><span>' + appliesLabel(event) + '</span><span>' + frequencyLabel(event.frequency) + '</span></div>' +
          '<p>' + event.dueRuleText + '</p>' +
          (ics && ics.isExportable(event) ? '<button type="button" class="calendar-ics-single" data-calendar-export-day-event="' + index + '">' +
            (getCurrentLang() === 'en' ? 'Download .ics' : 'Descargar .ics') + '</button>' : '') +
        '</article>';
      }).join('') + '</div>');
      els.dayDetail.querySelectorAll('[data-calendar-export-day-event]').forEach(function(button){
        const event = dayEvents[Number(button.getAttribute('data-calendar-export-day-event'))];
        button.setAttribute('aria-label', button.textContent + ': ' + event.title);
      });
      const close = document.getElementById('calendarCloseDayDetail');
      if (close) {
        close.addEventListener('click', function(){
          const dayKey = state.selectedDayKey;
          state.selectedDayKey = '';
          renderCalendar();
          const previous = els.monthGrid.querySelector('[data-calendar-day="' + dayKey + '"]');
          if (previous) previous.focus({ preventScroll: true });
        });
      }
    }

    function renderAgenda(events) {
      const selected = filterByAgendaRange(events).filter(function(event){ return !event.requiresReview || event.isApproximate; });
      if (!selected.length) {
        const lang = getCurrentLang();
        const message = state.agendaRange === 'year'
          ? (lang === 'en' ? 'No deadlines for this year and filter.' : 'No hay vencimientos para este año y filtro.')
          : (lang === 'en' ? 'No upcoming deadlines for this range.' : 'No hay próximos vencimientos para este rango.');
        els.deadlineList.innerHTML = '<div class="deadline-empty">' + message + '</div>';
        return;
      }
      els.deadlineList.innerHTML = selected.map(function(event){
        return '<article class="deadline-card">' +
          '<div class="deadline-card-head">' +
            '<div><div class="deadline-date">' + formatDate(event.dueDate) + (event.isApproximate ? ' · ' + (getCurrentLang() === 'en' ? 'Approx.' : 'Aprox.') : '') + '</div><h3>' + labelForEvent(event) + reviewMark(event) + '</h3></div>' +
            '<span class="urgency-badge ' + event.urgency + '">' + daysLabel(event.daysRemaining) + '</span>' +
          '</div>' +
          '<div class="deadline-meta">' +
            '<span>' + event.agency + '</span>' +
            '<span>' + appliesLabel(event) + '</span>' +
            '<span>' + frequencyLabel(event.frequency) + '</span>' +
            '<span class="urgency-badge ' + event.urgency + '">' + urgencyLabel(event.urgency) + '</span>' +
          '</div>' +
        '</article>';
      }).join('');
    }

    function renderReviewList(rules) {
      if (!els.reviewList) return;
      const reviewRules = rules.filter(function(rule){ return rule.requiresReview; });
      if (!reviewRules.length) {
        els.reviewList.innerHTML = '<div class="deadline-empty">' + (getCurrentLang() === 'en' ? 'No obligations require review for this filter.' : 'No hay obligaciones que requieran revisión para este filtro.') + '</div>';
        return;
      }
      els.reviewList.innerHTML = reviewRules.map(function(rule){
        return '<article class="review-card">' +
          '<span class="source-badge review">' + automationLabel(rule) + '</span>' +
          '<h3>' + rule.title + '</h3>' +
          '<div class="deadline-meta"><span>' + rule.agency + '</span><span>' + appliesLabel(rule) + '</span><span>' + frequencyLabel(rule.frequency) + '</span><span class="source-badge ' + (rule.sourceStatus === 'confirmed' ? 'confirmed' : 'review') + '">' + sourceStatusLabel(rule) + '</span></div>' +
          '<p>' + rule.dueRuleText + '</p>' +
        '</article>';
      }).join('');
    }

    function renderTechnicalRows(rules) {
      if (!els.technicalRows) return;
      const query = state.tableSearch.trim().toLowerCase();
      const visible = rules.filter(function(item){
        if (!query) return true;
        return [item.title, item.agency, item.dueRuleText, item.notes, item.ruleType].join(' ').toLowerCase().includes(query);
      });
      els.technicalRows.innerHTML = visible.map(function(item){
        return '<tr>' +
          '<td><strong>' + item.title + '</strong></td>' +
          '<td>' + item.appliesTo.join(' · ') + '</td>' +
          '<td>' + item.agency + '</td>' +
          '<td>' + frequencyLabel(item.frequency) + '</td>' +
          '<td>' + item.dueRuleText + '</td>' +
          '<td><span class="source-badge auto">' + item.ruleType + '</span></td>' +
          '<td><span class="source-badge ' + (item.sourceStatus === 'confirmed' ? 'confirmed' : 'review') + '">' + sourceStatusLabel(item) + '</span></td>' +
          '<td><span class="source-badge ' + (item.requiresReview ? 'review' : 'auto') + '">' + automationLabel(item) + '</span></td>' +
          '<td>' + item.notes + '</td>' +
        '</tr>';
      }).join('');
    }

    function renderValidationStatus() {
      if (!els.validationStatus) return;
      const items = [
        ['Total fuente', validation.sourceCount],
        ['Total cargadas', validation.loadedCount],
        ['Faltantes', validation.missingCount],
        ['Duplicadas', validation.duplicateCount],
        ['Requiere revisión', validation.requiresReviewCount],
        ['Fuente confirmada', validation.confirmedSourceCount],
        ['Fuente pendiente', validation.pendingSourceCount],
        ['Sin campos críticos', validation.withoutRuleType.length + validation.withoutAgency.length + validation.withoutFrequency.length + validation.withoutDueRuleText.length],
      ];
      els.validationStatus.innerHTML = items.map(function(item){
        return '<div class="validation-item"><span>' + item[0] + '</span><strong>' + item[1] + '</strong></div>';
      }).join('');
    }

    function renderExport(events) {
      if (!ics || !els.exportMonth) return;
      const year = state.viewDate.getFullYear(), month = state.viewDate.getMonth();
      state.exportMonthEvents = events.filter(function(event){
        return event.dueDate.getFullYear() === year && event.dueDate.getMonth() === month && ics.isExportable(event);
      });
      const count = state.exportMonthEvents.length;
      els.exportMonth.disabled = !count;
      if (els.exportCount) {
        const monthLabel = formatDate(state.viewDate, { month: 'long', year: 'numeric' });
        els.exportCount.textContent = monthLabel + ' · ' + count + (getCurrentLang() === 'en'
          ? (count === 1 ? ' confirmed deadline' : ' confirmed deadlines')
          : (count === 1 ? ' vencimiento confirmado' : ' vencimientos confirmados'));
      }
    }

    function renderCalendar() {
      const rules = getFilteredRules();
      const events = getFilteredEvents();
      renderDashboard(events, rules);
      renderMonth(events);
      renderAgenda(events);
      renderExport(events);
      renderReviewList(rules);
      renderTechnicalRows(rules);
      renderValidationStatus();
    }

    [els.taxpayer, els.agency].forEach(function(select){
      if (!select) return;
      select.addEventListener('change', function(){
        state.taxpayer = els.taxpayer.value;
        state.agency = els.agency.value;
        saveDisplayPreferences();
        renderCalendar();
      });
    });

    const calmMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let panelMotion;
    function animatePanel(target, direction) {
      if (!target || calmMotion.matches || typeof target.animate !== 'function') return;
      if (panelMotion) panelMotion.cancel();
      panelMotion = target.animate([
        { opacity: .72, transform: direction ? 'translateX(' + (direction * 7) + 'px)' : 'translateY(3px)' },
        { opacity: 1, transform: 'none' },
      ], { duration: 155, easing: 'cubic-bezier(.23,.68,.35,1)' });
    }
    function setCalendarView(view, animate) {
      root.setAttribute('data-calendar-view', view);
      els.views.forEach(function(button){
        const selected = button.getAttribute('data-calendar-view-button') === view;
        button.setAttribute('aria-pressed', String(selected));
      });
      if (animate && window.matchMedia('(max-width: 820px)').matches) {
        animatePanel(document.getElementById(view === 'agenda' ? 'proximos-vencimientos' : 'calendario-mensual'), 0);
      }
    }
    function revealCalendarAnchor() {
      if (location.hash === '#proximos-vencimientos') setCalendarView('agenda');
      if (location.hash === '#calendario-mensual') setCalendarView('calendar');
      if (location.hash === '#proximos-vencimientos' || location.hash === '#calendario-mensual') {
        const panel = document.getElementById(location.hash.slice(1));
        if (panel) panel.scrollIntoView();
      }
    }
    els.views.forEach(function(button){
      button.addEventListener('click', function(){
        viewPreference = button.getAttribute('data-calendar-view-button');
        setCalendarView(viewPreference, true);
        saveDisplayPreferences();
      });
    });
    window.addEventListener('hashchange', revealCalendarAnchor);

    els.rangeButtons.forEach(function(button){
      button.addEventListener('click', function(){
        state.agendaRange = button.getAttribute('data-agenda-range');
        markAgendaRange();
        saveDisplayPreferences();
        renderCalendar();
      });
    });

    if (els.tableSearch) {
      els.tableSearch.addEventListener('input', function(){
        state.tableSearch = els.tableSearch.value || '';
        renderCalendar();
      });
    }

    if (els.monthGrid) {
      els.monthGrid.addEventListener('click', function(e){
        const target = e.target.closest('[data-calendar-day]');
        if (!target) return;
        state.selectedDayKey = target.getAttribute('data-calendar-day');
        renderCalendar();
      });
    }

    if (ics && els.exportMonth) {
      els.exportMonth.addEventListener('click', function(){
        const key = state.viewDate.getFullYear() + '-' + String(state.viewDate.getMonth() + 1).padStart(2, '0');
        ics.download(state.exportMonthEvents, 'sl-accounting-' + key + '.ics');
      });
      els.dayDetail.addEventListener('click', function(e){
        const button = e.target.closest('[data-calendar-export-day-event]');
        if (!button) return;
        const event = state.exportDayEvents[Number(button.getAttribute('data-calendar-export-day-event'))];
        if (event) ics.download([event], 'sl-accounting-' + state.selectedDayKey + '.ics');
      });
    }

    if (els.today) {
      els.today.addEventListener('click', function(){
        state.viewDate = startOfDay(state.today);
        state.selectedDayKey = state.today.getFullYear() + '-' + (state.today.getMonth() + 1) + '-' + state.today.getDate();
        renderCalendar();
      });
    }

    els.prevMonth.addEventListener('click', function(){
      state.viewDate = startOfDay(new Date(state.viewDate.getFullYear(), state.viewDate.getMonth() - 1, 1));
      state.selectedDayKey = '';
      renderCalendar();
      animatePanel(els.monthGrid, -1);
    });
    els.nextMonth.addEventListener('click', function(){
      state.viewDate = startOfDay(new Date(state.viewDate.getFullYear(), state.viewDate.getMonth() + 1, 1));
      state.selectedDayKey = '';
      renderCalendar();
      animatePanel(els.monthGrid, 1);
    });

    state.selectedDayKey = state.today.getFullYear() + '-' + (state.today.getMonth() + 1) + '-' + state.today.getDate();
    setCalendarView(viewPreference);
    revealCalendarAnchor();
    document.addEventListener('sl:langchange', renderCalendar);
    renderCalendar();
  })();

  // -------- HEADER SCROLL STATE --------
  // Adds .scrolled class when user has scrolled past 10px —
  // triggers stronger background + subtle shadow via CSS.
  (function(){
    var header = document.querySelector('header.site');
    if (!header) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // On reduced-motion, just always show the solid state
      header.classList.add('scrolled');
      return;
    }
    var scrolled = false;
    var raf = null;
    function update() {
      var should = window.scrollY > 10;
      if (should !== scrolled) {
        scrolled = should;
        header.classList.toggle('scrolled', scrolled);
      }
      raf = null;
    }
    window.addEventListener('scroll', function() {
      if (!raf) raf = requestAnimationFrame(update);
    }, { passive: true });
    update();
  })();

  // -------- HOVER LIGHT TRACKING — Solo elementos clickeables (desktop) --------
  // Fase 1: eliminado de .pq-item y .proc (elementos informativos, no clickeables).
  // Mantenido únicamente en .ct y .case que son tarjetas de clientes/casos.
  (function(){
    if (!window.matchMedia('(hover: hover)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var GOLD_GRADIENT = 'rgba(200,169,106,.07)';
    var selectors = '.ct, .case';

    document.querySelectorAll(selectors).forEach(function(card) {
      card.addEventListener('mousemove', function(e) {
        var rect = card.getBoundingClientRect();
        var x = ((e.clientX - rect.left) / rect.width) * 100;
        var y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.background = 'radial-gradient(circle at ' + x + '% ' + y + '%, ' + GOLD_GRADIENT + ', transparent 65%)';
      });
      card.addEventListener('mouseleave', function() {
        card.style.background = '';
      });
    });
  })();

  // -------- DATA-REVEAL OBSERVER (complementa data-anim para nuevos elementos) --------
  (function(){
    var reveals = document.querySelectorAll('[data-reveal]');
    if (!reveals.length) return;
    var revealObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    reveals.forEach(function(el) { revealObserver.observe(el); });
  })();

  // -------- GA4 EVENT TRACKING --------
  // Conecta todos los data-track-event existentes con GA4 y añade eventos de
  // adquisición dedicados (whatsapp_click, phone_click, email_click,
  // contact_form_submit) que se pueden marcar como Key Events en GA4.
  // Nunca se envía informacion personal: solo ruta, ubicacion del CTA y la
  // intencion de la pagina de origen (landing_intent).
  (function(){
    function send(name, params){
      if (typeof gtag === 'undefined') return;
      var base = { page_path: location.pathname };
      for (var k in params) { if (params[k]) base[k] = params[k]; }
      gtag('event', name, base);
    }

    // landing_intent: intencion de la PAGINA desde la que ocurre la conversion,
    // deducida solo de la ruta. NO es el servicio que el prospecto pide: es el
    // contexto de contenido donde convirtio. El servicio solicitado, si algun dia
    // se mide, seria un parametro aparte (requested_service).
    function landingIntent(){
      var p = location.pathname;
      if (/^\/planillas-puerto-rico(?:\/|$)/.test(p)) return 'tax_preparation';
      if (p.indexOf('/contabilidad-mensual-corporaciones') === 0) return 'monthly_accounting';
      if (p.indexOf('/clientes-atrasados') === 0)                 return 'back_filings';
      if (p.indexOf('/contable-en-') === 0)                       return 'accounting_services';
      if (p.indexOf('/servicios') === 0)                          return 'services_overview';
      if (p.indexOf('/blog/') === 0){
        if (p.indexOf('nomina') > -1)   return 'payroll';
        if (p.indexOf('ivu') > -1)      return 'ivu_compliance';
        if (p.indexOf('retencion') > -1)return 'withholding';
        if (p.indexOf('estimada') > -1) return 'estimated_tax';
        if (p.indexOf('registro-negocio') > -1 || p.indexOf('llc-vs') > -1 || p.indexOf('entidad-conducto') > -1) return 'business_setup';
        if (p.indexOf('atrasad') > -1 || p.indexOf('carta') > -1) return 'back_filings';
        return 'content';
      }
      if (p.indexOf('/herramientas/') === 0) return 'tools';
      return 'general';
    }

    var LANDING_INTENT = landingIntent();

    // cta_location normalizado. El HTML acumula 24 valores distintos para
    // describir las mismas zonas (hero, caguas_hero, contable_hero...). Se
    // traducen aqui a un conjunto cerrado para poder comparar entre paginas.
    // El evento historico cta_click conserva su event_category sin tocar.
    var CTA_LOCATION_MAP = {
      header:              'navigation',
      footer:              'footer',
      float:               'floating_button',
      hero:                'hero',
      caguas_hero:         'hero',
      contable_hero:       'hero',
      corporaciones_hero:  'hero',
      cta_final:           'final_cta',
      caguas_cta:          'final_cta',
      contable_footer:     'final_cta',
      corporaciones_final: 'final_cta',
      calendario_cta:      'final_cta',
      blog_article:        'article_cta',
      blog_sidebar:        'sidebar',
      blog_index:          'article_cta',
      faq:                 'faq',
      contable_form:       'form_section',
      servicios_paquetes:  'pricing',
      contable_mensual:    'pricing',
      situaciones_comunes: 'service_card',
      recursos_populares:  'service_card',
      caguas_problemas:    'service_card',
      satisfaccion:        'social_proof',
      nosotros:            'about',
      clientes_atrasados:  'service_card',
      hoja_cliente:        'tools'
    };

    // Muchos enlaces de contacto (sobre todo de WhatsApp) no llevan
    // data-track-section. En vez de tocar ~97 elementos del HTML, se deduce la
    // zona por su clase o su contenedor. Asi cta_location deja de ser
    // 'unclassified' y se puede comparar entre paginas.
    function inferLocation(el){
      if (!el) return 'unclassified';
      if (el.classList){
        if (el.classList.contains('wa-float'))        return 'floating_button';
        if (el.classList.contains('blog-sidebar-wa')) return 'sidebar';
        if (el.classList.contains('calc-wa'))         return 'tools';
      }
      if (el.closest){
        if (el.closest('footer'))                     return 'footer';
        if (el.closest('header, nav'))                return 'navigation';
        if (el.closest('.contact-block'))             return 'contact_details';
        if (el.closest('.blog-sidebar'))              return 'sidebar';
        if (el.closest('.blog-body, article'))        return 'article_cta';
        if (el.closest('.hero'))                      return 'hero';
      }
      return 'unclassified';
    }

    function ctaLocation(el){
      var raw = el && el.getAttribute('data-track-section');
      if (!raw) return inferLocation(el);
      return CTA_LOCATION_MAP[raw] || raw;
    }

    // Closed vocabulary only; no referrer string, query, or user input.
    function contentGroup(path){
      if (path === '/') return 'home';
      if (/^\/blog(?:\/|$)/.test(path)) return 'editorial';
      if (/^\/herramientas\/(?:calendario-contributivo-pr|calculadora-alivio-contributivo-2025)(?:\/|$)/.test(path)) return 'tools';
      if (/^\/(?:servicios|contabilidad-mensual-corporaciones|planillas-puerto-rico|clientes-atrasados|contable-en-(?:caguas|puerto-rico))(?:\/|$)/.test(path)) return 'commercial';
      return '';
    }

    var SOURCE_GROUP = contentGroup(location.pathname);
    var PREVIOUS_GROUP = '';
    try {
      var previous = new URL(document.referrer);
      if (previous.origin === location.origin) PREVIOUS_GROUP = contentGroup(previous.pathname);
    } catch (err) { /* direct or unavailable */ }

    function commercialParams(payload){
      payload.content_group = SOURCE_GROUP;
      payload.previous_content_group = PREVIOUS_GROUP;
      return payload;
    }

    document.querySelectorAll('a[data-sl-package]').forEach(function(el){
      el.addEventListener('click', function(e){
        if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var selected = el.getAttribute('data-sl-package');
        if (['basic','intermediate','premium'].indexOf(selected) < 0) return;
        send('service_package_select', commercialParams({
          package_tier: selected, cta_location: 'pricing', landing_intent: LANDING_INTENT
        }));
      });
    });

    var contactIntents = ['general','monthly','tax','late'];
    var contactLocations = ['navigation','header','hero','service_card','services','routes','situations','final_cta','pricing','sidebar',
      'article_cta','contact_details','contact','footer','unclassified'];
    function commercialTier(selected){
      return ['basic','intermediate','premium'].indexOf(selected.tier) >= 0 ? selected.tier : '';
    }
    document.addEventListener('sl:contact-open', function(event){
      var selected = event.detail || {};
      if (contactIntents.indexOf(selected.intent) < 0 || contactLocations.indexOf(selected.location) < 0) return;
      send('contact_chooser_open', commercialParams({
        cta_location: selected.location, landing_intent: LANDING_INTENT, requested_service: selected.intent, package_tier: commercialTier(selected)
      }));
    });

    // 1) Se conserva el evento generico existente para no romper el historico.
    document.querySelectorAll('[data-track-event]').forEach(function(el){
      el.addEventListener('click', function(){
        if (typeof gtag === 'undefined') return;
        gtag('event', el.getAttribute('data-track-event'), {
          event_category: el.getAttribute('data-track-section') || '',
          event_label:    el.getAttribute('data-track-label')   || ''
        });
      });
    });

    // 2) WhatsApp — evento dedicado, sin duplicar por enlaces anidados.
    document.querySelectorAll('a[href*="wa.me"], a[href*="api.whatsapp.com"]').forEach(function(el){
      el.addEventListener('click', function(){
        const label = el.getAttribute('data-track-label');
        // Only the three service cards identify a customer category.
        const category = LANDING_INTENT === 'tax_preparation' && el.getAttribute('data-track-section') === 'service_card'
          && ['individuos', 'cuenta_propia', 'negocios'].includes(label) ? label : '';
        send('whatsapp_click', {
          contact_method:   'whatsapp',
          cta_location:     ctaLocation(el),
          landing_intent:   LANDING_INTENT,
          customer_category: category
        });
      });
    });

    // 3) Telefono.
    document.querySelectorAll('a[href^="tel:"]').forEach(function(el){
      el.addEventListener('click', function(){
        send('phone_click', {
          contact_method:   'phone',
          cta_location:     ctaLocation(el),
          landing_intent:   LANDING_INTENT
        });
      });
    });

    // 4) Email.
    document.querySelectorAll('a[href^="mailto:"]').forEach(function(el){
      el.addEventListener('click', function(){
        send('email_click', {
          contact_method:   'email',
          cta_location:     ctaLocation(el),
          landing_intent:   LANDING_INTENT
        });
      });
    });

    // A commercial CTA has an ordinary Contacto href; it does not match the
    // direct channel listeners above. Log the selected channel only when the
    // router actually opens it, never for simply opening the chooser.
    document.addEventListener('sl:contact-method', function(event){
      var selected = event.detail || {};
      var methodEvents = { email:'email_click', whatsapp:'whatsapp_click', phone:'phone_click', form:'contact_form_open' };
      var methods = ['email','whatsapp','phone','form'];
      if (methods.indexOf(selected.method) < 0 || contactIntents.indexOf(selected.intent) < 0 ||
          contactLocations.indexOf(selected.location) < 0) return;
      send(methodEvents[selected.method], {
        contact_method: selected.method,
        cta_location: selected.location,
        landing_intent: LANDING_INTENT,
        requested_service: selected.intent,
        package_tier: commercialTier(selected)
      });
    });

    // 5) Envio del formulario. El formulario vive en un iframe de Tally, asi que
    //    no hay evento submit local: Tally publica un postMessage al enviarse.
    //    Solo se lee el tipo de evento; nunca las respuestas.
    var submittedForms = new WeakSet();

    // Only recognize the configured Tally embed, not other frames or origins.
    function tallyFormFromMessage(e){
      if (!e || !e.source || e.origin !== 'https://tally.so') return null;
      var frames = document.querySelectorAll('iframe[data-tally-src], iframe[src^="https://tally.so/embed/"]');
      for (var i = 0; i < frames.length; i++){
        var frame = frames[i];
        if (frame.contentWindow !== e.source) continue;
        var raw = frame.getAttribute('data-tally-src') || frame.getAttribute('src') || '';
        var url;
        try { url = new URL(raw, location.href); } catch (err) { return null; }
        var id = url.pathname.match(/^\/embed\/([A-Za-z0-9]+)\/?$/);
        if (url.origin === e.origin && id) return {frame:frame,id:id[1]};
      }
      return null;
    }

    window.addEventListener('message', function(e){
      var form = tallyFormFromMessage(e);
      if (!form || !e.data || submittedForms.has(form.frame)) return;
      var message = e.data;
      if (typeof message === 'string'){
        try { message = JSON.parse(message); } catch (err) { return; }
      }
      if (!message || message.event !== 'Tally.FormSubmitted') return;
      // Read the optional form identifier only; never forward answers.
      var id = message.payload && message.payload.formId;
      if (id && id !== form.id) return;
      if (typeof window.gtag !== 'function') return;
      send('contact_form_submit', {
        contact_method: 'form',
        form_name: 'contact',
        form_id: form.id,
        cta_location: 'tally_embed',
        landing_intent: LANDING_INTENT
      });
      submittedForms.add(form.frame);
    });

    // ---- Observador comun para "visto de verdad" -----------------------------
    // Dispara una sola vez por carga de pagina cuando el elemento estuvo al
    // menos al 50% visible durante 1 segundo continuo. Volver a hacer scroll
    // sobre el mismo bloque no vuelve a disparar.
    function observeOnce(el, onSeen){
      if (!el || typeof IntersectionObserver === 'undefined') return;
      var timer = null, done = false;
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if (done) return;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5){
            if (timer) return;
            timer = setTimeout(function(){
              if (done) return;
              done = true;
              io.disconnect();
              onSeen();
            }, 1000);
          } else {
            if (timer){ clearTimeout(timer); timer = null; }
          }
        });
      }, { threshold: [0, 0.5, 1] });
      io.observe(el);
    }

    // ---- 6) pricing_view -----------------------------------------------------
    // Solo en paginas con una seccion de precios real, marcada con
    // data-pricing-section. Mide si el visitante llego a ver los planes.
    (function(){
      var block = document.querySelector('[data-pricing-section]');
      if (!block) return;
      observeOnce(block, function(){
        send('pricing_view', {
          pricing_section: block.getAttribute('data-pricing-section'),
          cta_location:    'pricing',
          landing_intent:  LANDING_INTENT
        });
      });
    })();

    // ---- 7) form_view --------------------------------------------------------
    // Tally no expone ningun evento de "el usuario empezo a llenar": lo mas
    // temprano que publica es Tally.FormLoaded, que es renderizado, no
    // interaccion. Por eso NO existe form_start. Esto mide que el formulario
    // estuvo realmente delante del visitante, que es lo que si se puede saber.
    (function(){
      var frame = document.querySelector('iframe[data-tally-src], iframe[src*="tally.so"]');
      if (!frame) return;
      observeOnce(frame, function(){
        send('form_view', {
          cta_location:   'form_section',
          landing_intent: LANDING_INTENT
        });
      });
    })();

    // ---- 8) monthly_service_click -------------------------------------------
    // Senal de intencion hacia el servicio recurrente. Excluye header y footer,
    // donde el mismo enlace es navegacion repetida en todas las paginas y no
    // significa interes comercial.
    (function(){
      var MONTHLY_PATH = '/contabilidad-mensual-corporaciones/';
      var LABELS = [
        [/paquete/i,                'view_plans'],
        [/plan(es|s)?\b/i,          'view_plans'],
        [/bookkeeping/i,            'bookkeeping'],
        [/n(o|ó)mina/i,             'payroll_service'],
        [/contabilidad mensual/i,   'monthly_accounting'],
        [/monthly accounting/i,     'monthly_accounting'],
        [/mensual/i,                'monthly_accounting']
      ];
      function normalizeLabel(txt){
        var t = (txt || '').replace(/\s+/g, ' ').trim();
        for (var i = 0; i < LABELS.length; i++){
          if (LABELS[i][0].test(t)) return LABELS[i][1];
        }
        return 'other';
      }
      document.querySelectorAll('a[href="' + MONTHLY_PATH + '"]').forEach(function(el){
        if (el.closest('header, footer, nav')) return;   // navegacion, no intencion
        el.addEventListener('click', function(){
          send('monthly_service_click', {
            cta_location:         ctaLocation(el),
            landing_intent:       LANDING_INTENT,
            destination_path:     MONTHLY_PATH,
            cta_label_normalized: normalizeLabel(el.textContent)
          });
        });
      });
    })();
  })();

  // -------- BLOG: Tabla de contenidos + scroll tracking --------
  (function(){
    var tocList = document.getElementById('toc-list');
    var content = document.getElementById('blog-content');
    if (!tocList || !content) return;

    var headings = content.querySelectorAll('h2');
    if (!headings.length) {
      var tocBox = document.getElementById('blog-toc');
      if (tocBox) tocBox.style.display = 'none';
      return;
    }

    headings.forEach(function(h, i){
      if (!h.id) h.id = 'seccion-' + (i + 1);
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent.replace(/\s+/g, ' ').trim();
      a.addEventListener('click', function(e){
        e.preventDefault();
        h.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      li.appendChild(a);
      tocList.appendChild(li);
    });

    var links = tocList.querySelectorAll('a');
    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting) {
          var id = entry.target.id;
          links.forEach(function(l){
            l.classList.toggle('toc-active', l.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-10% 0px -80% 0px', threshold: 0 });

    headings.forEach(function(h){ observer.observe(h); });
  })();

  // Archived relief tool remains reachable by its public URL, without an interruptive promotion.

  // -------- BLOG: Checklist accionable --------
  (function(){
    document.querySelectorAll('[data-action-checklist]').forEach(function(root){
      var id = root.getAttribute('data-action-checklist');
      if (!id) return;

      var storageKey = 'sl_checklist_' + id;
      var inputs = root.querySelectorAll('input[type="checkbox"][data-check-id]');
      var progressLabel = root.querySelector('.blog-action-checklist-progress-label');
      var progressTrack = root.querySelector('.blog-action-checklist-progress-track');
      var progressFill = root.querySelector('.blog-action-checklist-progress-fill');
      var doneMessage = root.querySelector('.blog-action-checklist-done');
      var resetBtn = root.querySelector('.blog-action-checklist-reset');

      function getStored(){
        try {
          return JSON.parse(localStorage.getItem(storageKey) || '{}');
        } catch(e) {
          return {};
        }
      }

      function saveStored(data){
        try { localStorage.setItem(storageKey, JSON.stringify(data)); } catch(e) {}
      }

      function updateProgress(){
        var total = inputs.length;
        var done = 0;
        inputs.forEach(function(input){
          if (input.checked) done++;
        });
        var pct = total ? Math.round((done / total) * 100) : 0;

        if (progressLabel) {
          progressLabel.textContent = done + ' de ' + total + ' completados';
        }
        if (progressFill) {
          progressFill.style.width = pct + '%';
        }
        if (progressTrack) {
          progressTrack.setAttribute('aria-valuenow', String(pct));
        }
        root.classList.toggle('is-complete', done === total && total > 0);
        if (doneMessage) {
          doneMessage.hidden = !(done === total && total > 0);
        }
      }

      function loadState(){
        var stored = getStored();
        inputs.forEach(function(input){
          var checkId = input.getAttribute('data-check-id');
          input.checked = !!stored[checkId];
        });
        updateProgress();
      }

      inputs.forEach(function(input){
        input.addEventListener('change', function(){
          var stored = getStored();
          stored[input.getAttribute('data-check-id')] = input.checked;
          saveStored(stored);
          updateProgress();
        });
      });

      if (resetBtn) {
        resetBtn.addEventListener('click', function(){
          inputs.forEach(function(input){ input.checked = false; });
          saveStored({});
          updateProgress();
        });
      }

      loadState();
    });
  })();
