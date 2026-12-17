/* Contact selector. Opens no external application until the visitor chooses a channel. */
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
  // All translations are fixed commercial requests, never visitor input.
  const topics = {
    payroll: ['Consulta de nómina','Hola, quisiera orientación sobre la nómina de mi negocio.','Payroll inquiry','Hi, I’d like to discuss payroll for my business.'],
    ivu: ['Consulta sobre IVU','Hola, quisiera orientación sobre el IVU de mi negocio.','Puerto Rico sales tax inquiry','Hi, I’d like help reviewing my business’s Puerto Rico sales tax (IVU) needs.'],
    startup: ['Consulta para un negocio nuevo','Hola, estoy comenzando un negocio y quisiera orientación sobre la contabilidad y los servicios que podría necesitar.','New business inquiry','Hi, I’m starting a business and would like to discuss what accounting support I may need.'],
    closing: ['Consulta de cierre contable','Hola, quisiera identificar qué falta para cerrar los libros de mi negocio.','Bookkeeping close inquiry','Hi, I’d like to review what’s needed to close my business’s books.'],
    entity: ['Consulta sobre estructura del negocio','Hola, quisiera revisar cómo la estructura de mi negocio afecta los servicios contables que necesito.','Business structure inquiry','Hi, I’d like to discuss how my business structure affects the accounting services I need.'],
    'late-letter': ['Consulta sobre un aviso oficial','Hola, recibí un aviso y quisiera saber cómo coordinar una evaluación.','Agency notice inquiry','Hi, I received a notice and would like to arrange an initial review.'],
    contractor: ['Consulta de trabajo por cuenta propia','Hola, trabajo por cuenta propia y quisiera orientación sobre mis necesidades contables.','Self-employed accounting inquiry','Hi, I’m self-employed and would like to discuss my accounting needs.'],
    transition: ['Consulta para cambiar de contable','Hola, estoy considerando cambiar de contable. ¿Podemos evaluar cómo haríamos la transición?','Changing accountants','Hi, I’m considering changing accountants. Could we discuss how the transition would work?'],
    calendar: ['Consulta sobre obligaciones recurrentes','Hola, vi el calendario contributivo y quisiera hablar sobre el seguimiento mensual de las obligaciones de mi negocio.','Business compliance inquiry','Hi, I saw your tax calendar and would like to discuss monthly support for my business.'],
    tool: ['Consulta después de usar una herramienta','Hola, usé una herramienta del sitio y quisiera coordinar una evaluación.','Website tool follow-up','Hi, I used a tool on your website and would like to arrange an assessment.'],
    local: ['Consulta de servicios en Puerto Rico','Hola, busco un contable en Puerto Rico y quisiera coordinar una evaluación.','Puerto Rico accounting inquiry','Hi, I’m looking for an accountant in Puerto Rico and would like to request an assessment.'],
    withholding: ['Consulta sobre retenciones','Hola, quisiera revisar el manejo de las retenciones de mi negocio.','Puerto Rico withholding inquiry','Hi, I’d like to review how my business handles Puerto Rico tax withholding.'],
    estimate: ['Consulta de contribución estimada','Hola, quisiera orientación sobre la contribución estimada.','Estimated tax inquiry','Hi, I’d like guidance on Puerto Rico estimated tax payments.'],
    suri: ['Consulta sobre SURI','Hola, necesito orientación para revisar un asunto en SURI.','SURI inquiry','Hi, I’d like guidance with a matter in Puerto Rico’s SURI tax portal.'],
    compliance: ['Consulta de cumplimiento mensual','Hola, quisiera orientación sobre el seguimiento mensual del IVU o las obligaciones de nómina de mi negocio.','Monthly compliance inquiry','Hi, I’d like to discuss monthly support with IVU or payroll obligations for my business.'],
    advisory: ['Consulta para mi negocio','Hola, quisiera orientación contable para tomar una decisión sobre mi negocio.','Business advisory inquiry','Hi, I’d like accounting guidance on a decision for my business.'],
    basic: ['Paquete Básico','Hola, me interesa el paquete Básico desde $275 al mes. ¿Podemos evaluar si le conviene a mi negocio?','Basic plan','Hi, I’m interested in the Basic plan, starting at $275 a month. Could we discuss whether it fits my business?'],
    intermediate: ['Paquete Intermedio','Hola, me interesa el paquete Intermedio desde $425 al mes. Quisiera saber si cubre lo que necesita mi negocio.','Intermediate plan','Hi, I’m interested in the Intermediate plan, starting at $425 a month. I’d like to see if it covers what my business needs.'],
    premium: ['Paquete Premium','Hola, me interesa el paquete Premium desde $695 al mes. Quisiera conversar sobre el alcance para mi negocio.','Premium plan','Hi, I’m interested in the Premium plan, starting at $695 a month. I’d like to discuss the scope for my business.'],
  };
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  const valid = key => own(topics,key) || own(service,key) ? key : '';
  const tiers = new Set(['basic','intermediate','premium']);
  const broad = {withholding:'monthly', payroll:'monthly', ivu:'monthly', closing:'monthly',
    compliance:'monthly', calendar:'monthly', transition:'monthly', basic:'monthly', intermediate:'monthly', premium:'monthly',
    estimate:'tax', 'late-letter':'late'};
  const lang = () => /^en(?:-|$)/i.test(document.documentElement.lang) ? 'en' : 'es';
  function copyFor(key, language) {
    if (!topics[key]) return service[key][language];
    return topics[key].slice(language === 'en' ? 2 : 0, language === 'en' ? 4 : 2);
  }
  const publicMethods = (subject,message) => ({
    whatsapp: 'https://wa.me/17879617041?text=' + encodeURIComponent(message),
    email: 'mailto:s.lopez@accountingsl.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message)
  });
  const onContact = /^\/contacto(?:\/|$)/.test(location.pathname);
  function destinationContext() {
    if (!onContact || !location.hash.startsWith('#solicitud?')) return '';
    const query = new URLSearchParams(location.hash.slice('#solicitud?'.length));
    return query.getAll('context').length === 1 ? valid(query.get('context')) : '';
  }
  function formContext() {
    const key = destinationContext();
    const box = document.getElementById('sl-contact-selection');
    if (!box) return;
    box.hidden = !key;
    if (!key) {
      for (const a of document.querySelectorAll('[data-sl-context-channel]')) {
        if (a.dataset.slContextChannel === 'whatsapp') a.href = 'https://wa.me/17879617041';
        if (a.dataset.slContextChannel === 'email') a.href = 'mailto:s.lopez@accountingsl.com';
      }
      return;
    }
    const [subject,message] = copyFor(key,lang());
    const body = box.querySelector('[data-sl-shown-context]');
    if (body) body.textContent = message;
    const methods = publicMethods(subject,message);
    for (const a of document.querySelectorAll('[data-sl-context-channel]')) {
      if (own(methods,a.dataset.slContextChannel)) a.href = methods[a.dataset.slContextChannel];
    }
  }
  function scrollForm() {
    if (!destinationContext()) return;
    document.getElementById('solicitud')?.scrollIntoView({block:'start'});
  }
  if (onContact) {
    formContext();
    document.addEventListener('sl:langchange',formContext);
    window.addEventListener('hashchange', () => {formContext(); scrollForm();});
    if (destinationContext()) {
      if (document.readyState === 'complete') scrollForm();
      else window.addEventListener('load',scrollForm,{once:true});
    }
  }
  function pageContext(a) {
    const area = a.dataset.slContactLocation;
    if (['navigation','footer','header'].includes(area) && location.pathname.startsWith('/blog/')) return '';
    const p = location.pathname;
    if (p.startsWith('/contable-en-')) return 'local';
    if (p.startsWith('/herramientas/calendario-contributivo-pr/')) return 'calendar';
    if (p.startsWith('/herramientas/calculadora-')) return 'tool';
    if (!p.startsWith('/blog/')) return '';
    const slug = p.replace(/^\/blog\/(?:en\/)?/,'');
    const parts = [['registro-negocio','startup'],['contribucion-estimada','estimate'],['entidad-conducto','entity'],
      ['retencion-en-el-origen','withholding'],['ivu-atrasad','late'],['suri','suri']];
    return parts.find(([fragment]) => slug.startsWith(fragment))?.[1] || '';
  }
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

  function show(trigger, context, location) {
    const intent = broad[context] || (own(service,context) ? context : "general");
    const tier = tiers.has(context) ? context : "";
    if (active) close(true);
    const language = lang();
    const t = strings[language];
    const [subject,message] = copyFor(context,language);
    const links = {
      ...publicMethods(subject,message),
      phone: 'tel:+17879617041',
      form: context === 'general' ? '/contacto/#solicitud' : '/contacto/#solicitud?context=' + context + '&lang=' + language,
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
      a.addEventListener('click', () => emit('sl:contact-method', { intent, location, method, tier }));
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
    emit('sl:contact-open', { intent, location, device, tier });
  }

  document.querySelectorAll(anchorSelector).forEach(a => a.setAttribute('aria-haspopup','dialog'));
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const a = event.target.closest?.(anchorSelector);
    const action = a?.dataset.slContact;
    if (!a || a.hasAttribute('download') || !(action === 'choose' || action === 'services' ||
        valid(action))) return;
    const requested = action === 'choose' ? a.dataset.slContactIntent : action;
    const context = (tiers.has(a.dataset.slPackage) ? a.dataset.slPackage : "") || valid(a.dataset.slContactContext) || pageContext(a) || valid(requested) || 'general';
    const location = locations.has(a.dataset.slContactLocation) ? a.dataset.slContactLocation : 'unclassified';
    event.preventDefault();
    show(a,context,location);
  });
})();
