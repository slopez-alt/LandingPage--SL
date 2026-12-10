#!/usr/bin/env python3
"""Mark authored conversion links; never infer a service from visitor input."""
import argparse
from collections import Counter
from html import unescape
from pathlib import Path
import re
import subprocess
import unicodedata

ROOT = Path(__file__).resolve().parent.parent
A = re.compile(r'<a\b((?:[^"\'<>]|"[^"]*"|\'[^\']*\')*)>(.*?)</a>', re.S)
ATTR = re.compile(r'''([:\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')''')
SAVED = re.compile(r' data-sl-contact(?:-location)?="[^"]*"')
ALT = re.compile(r'(<span class="sl-contact-alternative-wrap"> \()?<a class="sl-contact-alternative(?: sl-contact-alternative-inline)?" href="/contacto/" data-sl-contact="choose" [^>]+>[^<]+</a>(\)</span>)?')
CSS = '<link rel="stylesheet" href="/assets/css/contact-routing.css?v=2">'
JS = '<script defer src="/assets/js/contact-routing.js?v=2"></script>'
CONTACT = re.compile(r'^(?:https://accountingsl\.com)?/contacto/?(?:#solicitud)?$')
CTA_TEXT = re.compile(
    r'evalu(?:ar|a|acion|ate|ation)|cumplimiento|compliance|consulta|consultation|'
    r'quiero (?:este paquete|ponerme)|propuesta mensual|monthly proposal|'
    r'ponerme al dia|get current|catch up|habla con nosotros|talk to us|'
    r'revisar mi|review my|organizar mis|organize my|conta?ctanos para|contact us for|'
    r'^(?:contactanos|contact us) →$'
)
# Never intercept a named alternate or a link whose stated action is opening the form.
EXPLICIT = re.compile(r'\bformulario\b|\bform\b|\bwhatsapp\b|\bcorreo\b|\bemail\b|\btally\b')
SECTIONS = {
    'header':'navigation','hero':'hero','caguas_hero':'hero','contable_hero':'hero',
    'corporaciones_hero':'hero','cta_final':'final_cta','caguas_cta':'final_cta',
    'contable_footer':'final_cta','corporaciones_final':'final_cta','calendario_cta':'final_cta',
    'blog_article':'article_cta','blog_sidebar':'sidebar','blog_index':'article_cta',
    'servicios_paquetes':'pricing','contable_mensual':'pricing','situaciones_comunes':'service_card',
    'recursos_populares':'service_card','caguas_problemas':'service_card','clientes_atrasados':'service_card',
    'contact_block':'contact_details','footer':'footer',
}

def words(html):
    text = unescape(re.sub(r'<[^>]+>', ' ', html))
    text = unicodedata.normalize('NFKD', text.lower())
    return ' '.join(''.join(ch for ch in text if not unicodedata.combining(ch)).split())

def group(path, label, section):
    if section in ('servicios_paquetes','contable_mensual','corporaciones_hero','corporaciones_final') or re.search(r'paquete|propuesta_mensual', label):
        return 'monthly'
    if 'clientes-atrasados/' in path or section in ('situaciones_comunes','clientes_atrasados') or re.search(r'atrasad|regularizar|recibi-carta|ponerme.al.dia',path + ' ' + label):
        return 'late'
    if 'contabilidad-mensual-corporaciones/' in path:
        return 'monthly'
    if 'planillas-puerto-rico/' in path or re.search(r'planilla-senior|prorroga-planilla|planillas?_evaluacion',path + ' ' + label):
        return 'tax'
    return 'general'

def build(path, raw):
    if not re.search(r'/assets/js/main\.min\.js', raw):
        return raw, Counter()
    # Re-render generated siblings without changing authored anchor text or destinations.
    base = ALT.sub('', raw)
    base = re.sub(r'<link rel="stylesheet" href="/assets/css/contact-routing\.css(?:\?v=\d+)?">', CSS, base)
    base = re.sub(r'<script defer src="/assets/js/contact-routing\.js(?:\?v=\d+)?"></script>', JS, base)
    labels = Counter()
    first_header_end = base.find('</header>')
    def anchor(m):
        opening, inner = m.groups()
        clean = SAVED.sub('', opening)
        attrs = {k: unescape(d or s) for k,d,s in ATTR.findall(clean)}
        href, class_name = attrs.get('href',''), attrs.get('class','')
        text = words(inner)
        # Authored Home and closing-guide CTAs pin their service; only Contacto
        # fallbacks may use these author-controlled, closed-set annotations.
        pinned = attrs.get('data-sl-contact-authored')
        is_close_article = (
            re.fullmatch(r'blog/(?:en/)?cierre-contable-negocios-puerto-rico-2026/index\.html', path)
            and attrs.get('data-track-label') == 'evaluacion_cierre'
            and attrs.get('data-track-section') in ('blog_sidebar', 'blog_article')
            and pinned == 'monthly'
        )
        if (path != 'index.html' and not is_close_article) or not CONTACT.match(href) or pinned not in ('general','monthly','tax','late'):
            pinned = None
        authored = '<a' + clean + '>' + inner + '</a>'
        home_catchup = (path == 'index.html' and href == '/clientes-atrasados/' and
                        attrs.get('data-track-section') == 'hero' and attrs.get('data-track-label') == 'ponerme_al_dia')
        if ((not CONTACT.match(href) and not home_catchup) or (not pinned and not CTA_TEXT.search(text)) or EXPLICIT.search(text)
                or attrs.get('data-track-event') == 'nav_click' or 'download' in attrs):
            return authored if clean != opening else m[0]
        if re.search(r'/contacto/(?:index\.html)$', '/' + path):
            return authored if clean != opening else m[0]
        order = m.start()
        section = attrs.get('data-track-section','')
        label = attrs.get('data-track-label','')
        is_header = order < first_header_end
        is_aside = base.rfind('<aside',0,order) > base.rfind('</aside>',0,order)
        loc = SECTIONS.get(section)
        if not loc:
            if is_header: loc='navigation'
            elif is_aside: loc='sidebar'
            elif path.startswith('blog/'): loc='article_cta'
            elif re.search(r'\bbtn\b',class_name): loc='service_card'
            else: loc='unclassified'
        intent = pinned or group(path,label,section)
        labels[intent] += 1
        # This authored CTA is the launch point; no repeated alternative link
        # is needed, because the selector always exposes all four channels.
        return '<a' + clean + f' data-sl-contact="{intent}" data-sl-contact-location="{loc}">' + inner + '</a>'

    result=A.sub(anchor,base)
    direct_page=path=='contacto/index.html'
    if labels or direct_page:
        if CSS not in result:
            result = result.replace('</head>', CSS+'\n</head>',1)
    if labels and JS not in result:
        result = result.replace('</body>', JS+'\n</body>',1)
    return result,labels

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--check',action='store_true')
    parser.add_argument('pages',nargs='*')
    args=parser.parse_args()
    paths=args.pages or subprocess.check_output(['git','ls-files','*.html'],cwd=ROOT,text=True).splitlines()
    changed=[]
    pages=0
    intents=Counter()
    for path in paths:
        file=ROOT/path
        raw=file.read_text(encoding='utf-8')
        result,labels=build(path,raw)
        if labels: pages+=1
        intents.update(labels)
        if result!=raw:
            changed.append(path)
            if not args.check:
                file.write_text(result,encoding='utf-8')
    print(f'{sum(intents.values())} CTAs; {pages} documents; {dict(sorted(intents.items()))}')
    if changed:
        print('\n'.join(changed))
    return 1 if args.check and changed else 0

if __name__=='__main__':
    raise SystemExit(main())
