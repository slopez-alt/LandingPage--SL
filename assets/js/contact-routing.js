/* SL contact: explicit opt-in links, with no network operation before user action. */
(() => {
  'use strict';
  const toggleSelector = 'a[href][data-sl-contact]';
  const requests = {
    general: {
      es: ['Consulta inicial', 'Hola, quisiera solicitar una evaluación inicial.'],
      en: ['Initial consultation', 'Hi, I would like to request an initial consultation.'],
    },
    monthly: {
      es: ['Consulta de contabilidad mensual', 'Hola, quisiera orientación sobre contabilidad mensual.'],
      en: ['Monthly accounting inquiry', 'Hi, I would like to ask about monthly accounting.'],
    },
    tax: {
      es: ['Consulta de preparación de planillas', 'Hola, quisiera orientación sobre la preparación de planillas.'],
      en: ['Tax preparation inquiry', 'Hi, I would like to ask about tax return preparation.'],
    },
    late: {
      es: ['Consulta sobre obligaciones atrasadas', 'Hola, quisiera coordinar una evaluación de obligaciones atrasadas.'],
      en: ['Overdue filing inquiry', 'Hi, I would like to request a review of overdue filings.'],
    },
  };
  const intents = new Set([...Object.keys(requests), 'services', 'choose']);
  const locations = new Set([
    'navigation', 'hero', 'service_card', 'final_cta', 'pricing', 'sidebar',
    'article_cta', 'contact_details', 'footer', 'unclassified',
  ]);
  const copy = {
    es: {
      title: 'Elige cómo comunicarte',
      description: 'Abre tu correo o WhatsApp para iniciar la conversación.',
      close: 'Cerrar',
      email: 'Correo electrónico',
      whatsapp: 'WhatsApp',
      secondary: 'Otra opción',
      form: 'Usar el formulario de contacto',
    },
    en: {
      title: 'Choose how to get in touch',
      description: 'Open your email app or WhatsApp to start the conversation.',
      close: 'Close',
      email: 'Email',
      whatsapp: 'WhatsApp',
      secondary: 'Another option',
      form: 'Use the contact form',
    },
  };
  let current = null;

  function deviceKind() {
    const ua = navigator.userAgent || '';
    const touch = navigator.maxTouchPoints || 0;
    const mobileHint = navigator.userAgentData?.mobile;
    if (/Windows Phone|iPhone|iPod/i.test(ua)) return 'phone';
    // iPadOS Safari can identify itself as macOS. A Mac UA alone is not enough.
    if (/iPad|Tablet|Kindle|Silk|PlayBook/i.test(ua) ||
        ((/Macintosh|Mac OS X/i.test(ua) || navigator.platform === 'MacIntel') && touch > 1)) {
      return 'tablet';
    }
    if (/Android/i.test(ua)) {
      const shortSide = Math.min(screen.width || 0, screen.height || 0);
      return !/Mobile/i.test(ua) || (shortSide >= 600 && touch > 0) ? 'tablet' : 'phone';
    }
    // Contradictory desktop and mobile signals must not force an app.
    const fine = typeof matchMedia === 'function' && matchMedia('(pointer: fine)').matches;
    if (/Windows NT|Macintosh|X11|Linux x86_64|CrOS/i.test(ua)) {
      return touch === 0 && fine && mobileHint !== true ? 'desktop' : 'unknown';
    }
    if (/Mobi/i.test(ua) && (touch > 0 || mobileHint === true)) return 'phone';
    return 'unknown';
  }

  function locale() {
    return /^en(?:-|$)/i.test(document.documentElement.lang) ? 'en' : 'es';
  }

  function destinations(language, intent) {
    const data = document.body.dataset;
    const email = /^[a-z0-9._+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/i.test(data.slContactEmail || '')
      ? data.slContactEmail : 's.lopez@accountingsl.com';
    const number = /^\d{8,15}$/.test(data.slContactWhatsapp || '')
      ? data.slContactWhatsapp : '17879617041';
    const publicForm = 'https://accountingsl.com/contacto/#solicitud';
    let form = publicForm;
    try {
      if (data.slContactForm) {
        const url = new URL(data.slContactForm, window.location.origin);
        if ((url.origin === window.location.origin || url.origin === 'https://accountingsl.com') &&
            url.pathname === '/contacto/' && !url.search && (!url.hash || url.hash === '#solicitud') &&
            !url.username && !url.password) form = url.href;
      }
    } catch (error) { /* Keep the published form route. */ }
    // The only draft text comes from these strings, never from the page, URL or form.
    const [subject, message] = (requests[intent] || requests.general)[language];
    return {
      email: 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message),
      whatsapp: 'https://wa.me/' + number + '?text=' + encodeURIComponent(message),
      form,
    };
  }

  function notify(method, intent, location) {
    document.dispatchEvent(new CustomEvent('sl:contact-method', {
      detail: { method, intent, location },
    }));
  }

  function el(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
  }

  function restore() {
    if (!current) return;
    const old = current;
    current = null;
    old.root.remove();
    document.body.classList.remove('sl-contact-modal-open');
    if (old.trigger.isConnected) old.trigger.focus({ preventScroll: true });
  }

  function end() {
    if (!current) return;
    if (current.native && current.panel.open) current.panel.close();
    restore();
  }

  function show(trigger, intent, location, language, links) {
    if (current) end();
    const strings = copy[language];
    const native = typeof HTMLDialogElement === 'function' &&
      typeof HTMLDialogElement.prototype.showModal === 'function';
    const panel = el(native ? 'dialog' : 'div', 'sl-contact-dialog');
    const root = native ? panel : el('div', 'sl-contact-backdrop');
    if (!native) {
      root.append(panel);
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-modal', 'true');
    }
    const title = el('h2', 'sl-contact-dialog-title', strings.title);
    title.id = 'sl-contact-dialog-title';
    title.tabIndex = -1;
    const description = el('p', 'sl-contact-dialog-description', strings.description);
    description.id = 'sl-contact-dialog-description';
    panel.setAttribute('aria-labelledby', title.id);
    panel.setAttribute('aria-describedby', description.id);
    const close = el('button', 'sl-contact-dialog-close', strings.close);
    close.type = 'button';
    close.addEventListener('click', end);
    const heading = el('div', 'sl-contact-dialog-heading');
    heading.append(title, close);
    panel.append(heading, description);

    const methodLink = (method, className) => {
      const a = el('a', className, strings[method]);
      a.href = links[method];
      a.addEventListener('click', () => notify(method, intent, location));
      return a;
    };
    const choices = el('div', 'sl-contact-dialog-options');
    const order = deviceKind() === 'phone' ? ['whatsapp', 'email'] : ['email', 'whatsapp'];
    for (const method of order) choices.append(methodLink(method, 'sl-contact-dialog-method'));
    const other = el('div', 'sl-contact-dialog-secondary');
    const secondary = el('p', null, strings.secondary);
    other.append(secondary, methodLink('form', 'sl-contact-dialog-form'));
    panel.append(choices, other);

    function outside(event) {
      if ((!native && event.target === root) || (native && event.target === panel &&
          (() => {
            const box = panel.getBoundingClientRect();
            return event.clientX < box.left || event.clientX > box.right ||
              event.clientY < box.top || event.clientY > box.bottom;
          })())) end();
    }
    root.addEventListener('click', outside);
    if (native) panel.addEventListener('close', () => { if (current?.panel === panel) restore(); });
    root.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        end();
      } else if (!native && event.key === 'Tab') {
        const nodes = [...panel.querySelectorAll('a[href],button')];
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === title)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    current = { root, panel, trigger, native };
    document.body.append(root);
    document.body.classList.add('sl-contact-modal-open');
    if (native) panel.showModal();
    title.focus({ preventScroll: true });
  }

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const a = event.target.closest?.(toggleSelector);
    const action = a?.dataset.slContact;
    if (!intents.has(action) || a.hasAttribute('download')) return;
    const requested = action === 'choose' ? a.dataset.slContactIntent : action;
    const intent = Object.prototype.hasOwnProperty.call(requests, requested) ? requested : 'general';
    const location = locations.has(a.dataset.slContactLocation) ? a.dataset.slContactLocation : 'unclassified';
    const language = locale();
    const links = destinations(language, intent);
    const device = deviceKind();
    event.preventDefault();
    if (action === 'choose' || device === 'tablet' || device === 'unknown') {
      show(a, intent, location, language, links);
      return;
    }
    const method = device === 'phone' ? 'whatsapp' : 'email';
    notify(method, intent, location);
    window.location.assign(links[method]);
  });
})();
