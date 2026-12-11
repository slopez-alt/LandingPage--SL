#!/usr/bin/env python3
"""Render the shared navigation into the static pages. No runtime template or request."""
import argparse
from html import escape
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parent.parent
NAV = re.compile(r'<nav class="nav-links"[^>]*>.*?</nav>', re.S)
HEADER = re.compile(r'<header class="site"(?: data-sl-nav)?>.*?</header>', re.S)
ANCHOR = re.compile(r'<a\b((?:[^"\'<>]|"[^"]*"|\'[^\']*\')*)>.*?</a>', re.S)
NAV_STYLE = '<link rel="stylesheet" href="/assets/css/site-navigation.css">'
SCRIPT = re.compile(r'(/assets/js/main(?:\.min)?\.js)(?:\?v=[^"\']+)?(?=["\'])')

LINKS = {
    '/': ('Inicio', 'Home'),
    '/servicios/': ('Todos los servicios', 'All services'),
    '/contabilidad-mensual-corporaciones/': ('Contabilidad mensual', 'Monthly accounting'),
    '/planillas-puerto-rico/': ('Preparación de planillas', 'Tax return preparation'),
    '/clientes-atrasados/': ('Clientes atrasados', 'Overdue filings'),
    '/herramientas/calendario-contributivo-pr/': ('Calendario contributivo', 'Puerto Rico tax calendar'),
    '/herramientas/hoja-informacion-cliente/': ('Hoja de Información del Cliente', 'Client Information Sheet'),
    '/herramientas/calculadora-alivio-contributivo-2025/': ('Calculadora de Alivio Contributivo 2025', '2025 Tax Relief Calculator'),
    '/blog/': ('Blog y guías', 'Blog and guides'),
    '/blog/en/': ('Blog y guías', 'Blog and guides'),
    '/nosotros/': ('Sobre nosotros', 'About us'),
    '/nosotros/#nosotros': ('Perfil profesional', 'Professional profile'),
    '/contacto/': ('Contacto', 'Contact'),
}

GROUPS = [
    ('services', 'Servicios', 'Services', [
        '/contabilidad-mensual-corporaciones/', '/planillas-puerto-rico/',
        '/clientes-atrasados/', '/servicios/',
    ]),
    ('resources', 'Recursos', 'Resources', [
        '/herramientas/calendario-contributivo-pr/', '/herramientas/hoja-informacion-cliente/',
        '/herramientas/calculadora-alivio-contributivo-2025/', '/blog/',
    ]),
    ('firm', 'Firma', 'Firm', ['/nosotros/', '/nosotros/#nosotros']),
]

def state_for(href, route):
    if href == route:
        return ' aria-current="page"'
    if href.startswith('/blog/') and route.startswith(href) and route not in ('/blog/', '/blog/en/'):
        return ' data-section-current'
    return ''

def update(path, raw):
    """Transform a document without replacing any non-navigation content."""
    header = HEADER.search(raw)
    if not header:
        return raw
    oldnav = NAV.search(header[0])
    if not oldnav:
        return raw
    rel = path.resolve().relative_to(ROOT)
    route = '/' + str(rel).removesuffix('index.html')
    english = bool(re.search(r'<html\s+lang="en(?:-[^"]+)?"', raw))
    blog = '/blog/en/' if english else '/blog/'
    old_links = {}
    for match in ANCHOR.finditer(oldnav[0]):
        href = re.search(r'\bhref="([^"]+)"', match[1])
        if href:
            old_links[href[1]] = match[1]
    if blog not in old_links:
        other = '/blog/' if english else '/blog/en/'
        if other in old_links:
            old_links[blog] = old_links[other].replace(f'href="{other}"', f'href="{blog}"')
    def link(href):
        es, en = LINKS[href]
        attrs = old_links.get(href, f' href="{href}"')
        attrs = re.sub(r'\s+(?:data-en(?:-html)?|class|aria-current)="[^"]*"|\s+data-section-current\b','',attrs)
        return f'<a{attrs}{state_for(href,route)} data-en="{escape(en)}">{escape(en if english else es)}</a>'
    def group(key, es, en, hrefs):
        urls = [blog if href=='/blog/' else href for href in hrefs]
        current = ' data-section-current' if any(state_for(href,route) for href in urls) else ''
        return (
            f'      <details class="sl-nav-group" name="sl-primary-nav" data-nav-group="{key}"{current}>\n'
            f'        <summary data-en="{escape(en)}">{escape(en if english else es)}</summary>\n'
            '        <div class="sl-nav-submenu">\n'
            + ''.join(f'          {link(href)}\n' for href in urls) +
            '        </div>\n      </details>'
        )
    name = 'Main navigation' if english else 'Navegación principal'
    # Keep traditional links and disclosures functional with scripts disabled.
    newnav = f'<nav class="nav-links" id="site-primary-navigation" aria-label="{name}">\n'
    newnav += f'      {link("/")}\n' + '\n'.join(group(*item) for item in GROUPS)
    newnav += f'\n      {link("/contacto/")}\n    </nav>'
    # Keep a single language toggle in the header utility row, visible in mobile.
    new_header = header[0].replace(oldnav[0], newnav, 1)
    new_header = new_header.replace('<header class="site">', '<header class="site" data-sl-nav>',1)
    button = (
        '<button class="menu-toggle" type="button" aria-controls="site-primary-navigation"'
        ' aria-expanded="false">'
        f'<span data-en="Menu">{"Menu" if english else "Menú"}</span>'
        '</button>'
    )
    new_header = re.sub(r'<button class="menu-toggle"[^>]*>.*?</button>',button,new_header,count=1,flags=re.S)
    raw = raw[:header.start()]+new_header+raw[header.end():]
    if NAV_STYLE not in raw:
        raw = raw.replace('</head>', f'{NAV_STYLE}\n</head>',1)
    # A calculator-only bump expires the older contact message without refreshing unrelated pages.
    version = 'relief-contact-01' if route == '/herramientas/calculadora-alivio-contributivo-2025/' else 'universal-contact-02'
    raw = SCRIPT.sub(f'/assets/js/main.min.js?v={version}',raw)

    if 'class="sl-whatsapp-row"' not in raw:
        for found in ANCHOR.finditer(raw):
            if not re.search(r'\bclass="wa-float"',found[1]):
                continue
            attrs=found[1]
            text='Write via WhatsApp' if english else 'Escribir por WhatsApp'
            row=(
                '<div class="sl-whatsapp-row">\n'
                f'  <div class="container"><a{attrs} data-en="Write via WhatsApp">{text}</a></div>\n'
                '</div>\n\n'
            )
            raw=raw[:found.start()]+raw[found.end():]
            raw=re.sub(r'<!-- ============ WHATSAPP FLOATING ============ -->\s*','',raw,count=1)
            marker='<footer class="site">'
            if marker not in raw:
                raise ValueError(f'No footer for in-flow contact: {path}')
            raw=raw.replace(marker,row+marker,1)
            break
    return raw

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--check',action='store_true')
    parser.add_argument('pages',nargs='*')
    args=parser.parse_args()
    paths=args.pages or subprocess.check_output(
        ['git','ls-files','*.html'],cwd=ROOT,text=True
    ).splitlines()
    changed=[]
    for item in paths:
        path=ROOT/item
        old=path.read_text(encoding='utf-8')
        rendered=update(path,old)
        if rendered!=old:
            changed.append(item)
            if not args.check:
                path.write_text(rendered,encoding='utf-8')
    if changed:
        print('\n'.join(changed))
    return 1 if args.check and changed else 0

if __name__=='__main__':
    raise SystemExit(main())
