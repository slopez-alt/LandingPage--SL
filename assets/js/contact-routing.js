/* Private-prototype contact selector. No network, analytics or application launch on open. */
(() => {
  'use strict';
  const anchorSelector = 'a[href][data-sl-contact]';
  const service = {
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
  const locations = new Set([
    'navigation','header','hero','service_card','services','routes','situations','pricing','sidebar',
    'article_cta','final_cta','contact_details','contact','footer','unclassified',
  ]);
  const strings = {
    es: {
      title: '¿Cómo prefieres comunicarte?', help: 'Escoge el medio que te resulte más cómodo.', close: 'Cerrar',
      whatsapp: 'Escribir por WhatsApp', email: 'Enviar un correo electrónico', phone: 'Llamar',
      form: 'Usar el formulario', copy: 'Copiar', copyLabel: 'Copiar el número de teléfono',
      copied: 'Número copiado.', copyFailed: 'Selecciona y copia el número.',
      preferred: 'Sugerido para este dispositivo',
    },
    en: {
      title: 'How would you like to get in touch?', help: 'Choose the channel that works best for you.', close: 'Close',
      whatsapp: 'Write via WhatsApp', email: 'Send an email', phone: 'Call',
      form: 'Use the contact form', copy: 'Copy', copyLabel: 'Copy the phone number',
      copied: 'Number copied.', copyFailed: 'Select and copy the number.',
      preferred: 'Suggested for this device',
    },
  };
  let active = null;

  function classify() {
    const ua = navigator.userAgent || '';
    const touch = navigator.maxTouchPoints || 0;
    const hint = navigator.userAgentData?.mobile;
    if (/Windows Phone|iPhone|iPod/i.test(ua)) return 'phone';
    if (/iPad|Tablet|Silk|Kindle|PlayBook/i.test(ua) ||
        ((/Macintosh/i.test(ua) || navigator.platform === 'MacIntel') && touch > 1)) return 'tablet';
    if (/Android/i.test(ua)) {
      const short = Math.min(screen.width || 0, screen.height || 0);
      return /Mobile/i.test(ua) && !(short >= 600 && touch > 0) ? 'phone' : 'tablet';
    }
    if (/Windows NT|Macintosh|X11|Linux x86_64|CrOS/i.test(ua)) {
      return touch === 0 && hint !== true && matchMedia('(pointer: fine)').matches ? 'desktop' : 'other';
    }
    if (/Mobi/i.test(ua) && (touch > 0 || hint === true)) return 'phone';
    return 'other';
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function emit(name, payload) {
    document.dispatchEvent(new CustomEvent(name, { detail: payload }));
  }

  function cleanup(state) {
    if (active !== state) return;
    active = null;
    state.root.remove();
    state.restoreInert();
    document.body.classList.remove('sl-universal-contact-open');
    if (state.trigger.isConnected) state.trigger.focus({ preventScroll: true });
  }

  function close(immediate = false) {
    const state = active;
    if (!state) return;
    const finish = () => {
      if (active !== state) return;
      if (state.native && state.panel.open) state.panel.close();
      cleanup(state);
    };
    if (immediate === true || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return;
    }
    if (state.panel.classList.contains('is-closing')) return;
    state.panel.classList.add('is-closing');
    state.panel.addEventListener('animationend', event => {
      if (event.target === state.panel && event.animationName === 'sl-universal-contact-disappear') finish();
    });
    // Keep escape reliable even if the style is absent or animation is interrupted.
    setTimeout(finish, 150);
  }

  function shieldPage(root) {
    const siblings = Array.from(document.body.children).filter(node => node !== root && !node.matches('script,style'));
    const previous = siblings.map(node => [node, node.inert, node.getAttribute('aria-hidden')]);
    for (const [node] of previous) {
      if ('inert' in node) node.inert = true;
      else node.setAttribute('aria-hidden','true');
    }
    return () => {
      for (const [node,inert,aria] of previous) {
        if ('inert' in node) node.inert = inert;
        else if (aria === null) node.removeAttribute('aria-hidden');
        else node.setAttribute('aria-hidden',aria);
      }
    };
  }

  async function copyPhone(display, button, status, t, panel) {
    const number = '+17879617041';
    try {
      if (!navigator.clipboard?.writeText) throw new Error('No Clipboard API');
      await navigator.clipboard.writeText(number);
    } catch (_) {
      const input = el('textarea', 'sl-universal-contact-copy-field');
      input.value = number;
      input.readOnly = true;
      input.setAttribute('aria-hidden','true');
      panel.append(input);
      input.select();
      input.setSelectionRange(0, number.length);
      let copied = false;
      try { copied = document.execCommand('copy'); } catch (_) { /* select displayed number instead */ }
      input.remove();
      button.focus({ preventScroll: true });
      if (!copied) {
        const selection = window.getSelection?.();
        if (selection) {
          const range = document.createRange();
          range.selectNodeContents(display);
          selection.removeAllRanges();
          selection.addRange(range);
        }
        status.textContent = t.copyFailed;
        return;
      }
    }
    status.textContent = t.copied;
  }

  function show(trigger, intent, location) {
    if (active) close(true);
    const language = /^en(?:-|$)/i.test(document.documentElement.lang) ? 'en' : 'es';
    const t = strings[language];
    const [subject, message] = service[intent][language];
    const links = {
      whatsapp: 'https://wa.me/17879617041?text=' + encodeURIComponent(message),
      email: 'mailto:s.lopez@accountingsl.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message),
      phone: 'tel:+17879617041',
      form: 'https://accountingsl.com/contacto/#solicitud',
    };
    const device = classify();
    const preferred = device === 'phone' ? 'whatsapp' : device === 'desktop' ? 'email' : null;
    const order = preferred === 'email' ? ['email','whatsapp','phone','form'] : ['whatsapp','email','phone','form'];
    const native = typeof HTMLDialogElement === 'function' &&
      typeof HTMLDialogElement.prototype.showModal === 'function';
    const panel = el(native ? 'dialog' : 'div','sl-universal-contact');
    const root = native ? panel : el('div','sl-universal-contact-fallback');
    if (!native) {
      root.append(panel);
      panel.setAttribute('role','dialog');
      panel.setAttribute('aria-modal','true');
    }
    const title = el('h2','sl-universal-contact-title',t.title);
    title.id = 'sl-universal-contact-title';
    title.tabIndex = -1;
    const help = el('p','sl-universal-contact-help',t.help);
    help.id = 'sl-universal-contact-help';
    panel.setAttribute('aria-labelledby',title.id);
    panel.setAttribute('aria-describedby',help.id);
    const closeButton = el('button','sl-universal-contact-close',t.close);
    closeButton.type = 'button';
    closeButton.addEventListener('click', close);
    const head = el('div','sl-universal-contact-head');
    head.append(title, closeButton);
    panel.append(head, help);
    const list = el('ul','sl-universal-contact-list');
    const status = el('p','sl-universal-contact-status');
    status.setAttribute('role','status');

    for (const method of order) {
      const item = el('li');
      item.dataset.contactMethod = method;
      const a = el('a','sl-universal-contact-action',t[method]);
      a.href = links[method];
      if (method === 'whatsapp' || method === 'form') a.rel = 'noreferrer';
      a.addEventListener('click', () => emit('sl:contact-method', { intent, location, method }));
      if (method === preferred) {
        item.classList.add('sl-universal-contact-preferred');
        const note = el('span','sl-universal-contact-preference',t.preferred);
        note.id = 'sl-universal-contact-preference';
        note.setAttribute('aria-hidden','true');
        a.setAttribute('aria-describedby',note.id);
        a.append(note);
      }
      if (method === 'phone') {
        item.classList.add('sl-universal-contact-phone');
        a.setAttribute('aria-label', t.phone + ' +1 (787) 961-7041');
        const display = el('span','sl-universal-contact-number','+1 (787) 961-7041');
        const copy = el('button','sl-universal-contact-copy',t.copy);
        copy.type = 'button';
        copy.setAttribute('aria-label', t.copyLabel);
        copy.addEventListener('click', () => copyPhone(display,copy,status,t,panel));
        const detail = el('div','sl-universal-contact-phone-detail');
        detail.append(display,copy);
        item.append(a,detail);
      } else item.append(a);
      list.append(item);
    }
    panel.append(list,status);

    const state = { root, panel, native, trigger, restoreInert:() => {} };
    root.addEventListener('click', event => {
      if (!native && event.target === root) { close(); return; }
      if (native && event.target === panel) {
        const box = panel.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close();
      }
    });
    if (native) {
      panel.addEventListener('cancel', e => { e.preventDefault(); close(); });
      panel.addEventListener('close', () => cleanup(state));
    }
    root.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        close();
        return;
      }
      if (!native && event.key === 'Tab') {
        const nodes = Array.from(panel.querySelectorAll('a[href],button'));
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === title)) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first.focus();
        }
      }
    });

    active = state;
    document.body.append(root);
    document.body.classList.add('sl-universal-contact-open');
    if (native) panel.showModal();
    else state.restoreInert = shieldPage(root);
    title.focus({ preventScroll: true });
    emit('sl:contact-open', { intent, location, device });
  }

  document.querySelectorAll(anchorSelector).forEach(a => a.setAttribute('aria-haspopup','dialog'));
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const a = event.target.closest?.(anchorSelector);
    const action = a?.dataset.slContact;
    if (!a || a.hasAttribute('download') || !(action === 'choose' || action === 'services' ||
        Object.prototype.hasOwnProperty.call(service,action))) return;
    const requested = action === 'choose' ? a.dataset.slContactIntent : action;
    const intent = Object.prototype.hasOwnProperty.call(service,requested) ? requested : 'general';
    const location = locations.has(a.dataset.slContactLocation) ? a.dataset.slContactLocation : 'unclassified';
    event.preventDefault();
    show(a,intent,location);
  });
})();
