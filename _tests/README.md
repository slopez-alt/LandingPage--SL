# Pruebas de regresión de accountingsl.com

El sitio sigue siendo estático, sin dependencias de ejecución. Los tests no envían consultas, clics de WhatsApp ni datos a Analytics. Para las pruebas en navegador se bloquean conexiones a terceros; se comprueban los eventos con una captura local.

## Validación rápida

Desde la raíz, con Node 20 o posterior:

```sh
node --test _tests/regression-static.test.cjs
```

Valida las reglas publicadas frente a la fuente, retención de servicios, concordancia de FAQ visible/JSON-LD, integridad de fechas y variantes del blog, y los controles de Planillas.

## Navegador: 390 y 1440 px

Instala Playwright fuera del repositorio y sirve el sitio. En dos terminales:

```sh
python3 -m http.server 4185 --bind 127.0.0.1
```

```sh
TEST_DEPS="$(mktemp -d)"
npm install --prefix "$TEST_DEPS" playwright@1.62.1
"$TEST_DEPS/node_modules/.bin/playwright" install chromium
NODE_PATH="$TEST_DEPS/node_modules" node _tests/regression-browser.cjs
```

El recorrido cubre el calendario completo, sus filtros y navegación de año, el idioma de la página de Planillas y sus enlaces, las categorías de WhatsApp las traducciones reales de los artículos, el archivo del popup, el teclado del menú móvil y los enlaces de captación. No valida feriados ni reglas de ajustes, ni presenta un clic como un mensaje enviado.

## Réplica contra producción

Después de cada despliegue, repite contra lo que sirve el dominio público:

```sh
NODE_PATH="$TEST_DEPS/node_modules" SL_ORIGIN=https://accountingsl.com \
  SL_VERIFY=<sha-corto> node _tests/regression-browser.cjs
```

Usa `SL_GROUPS=calendar,agenda,analytics,landing,blog,promo,menu,links` para acotar el recorrido. Si Chromium no puede alcanzar el proxy, `SL_CURL_REPLAY=1` ejecuta en Chromium las respuestas HTTP obtenidas directamente del dominio. No sustituye archivos de producción por copias locales. También se pueden comparar por SHA o byte a byte los archivos publicados con el commit probado.

Estos archivos son evidencia reproducible en GitHub. No se modificaron la configuración de despliegue, los permisos de Actions ni la configuración de Analytics.

## Calendario: validación de la interfaz y de fechas exportadas

```sh
node --test _tests/*.test.cjs
python3 _tests/sitemap.test.py
SL_WIDTHS=390,768,1440 SL_GROUPS=calendar,agenda,ics,prefs \
  NODE_PATH="$TEST_DEPS/node_modules" node _tests/regression-browser.cjs
```

`SL_ENGINE=webkit` permite repetir el recorrido con el WebKit de Playwright, después de instalarlo. No es Safari de iOS/macOS. Con Chrome o Edge instalados, se puede usar `SL_CHANNEL=chrome` o `SL_CHANNEL=msedge`. El recorrido cubre navegación y enfoque, cuadrícula de siete columnas, proporción de escritorio, filtros combinados, movimiento reducido, agenda anual, descargas ICS y su fecha de día completo, preferencias estrictamente visuales y ausencia de desplazamiento horizontal.

Los tests de ICS verifican UTF-8, escape de texto y exclusión de fechas aproximadas o pendientes. El test de sitemap compara fecha editorial, canónica, alternates y enlaces entrantes del conjunto publicado. Las pruebas no necesitan instalar una PWA, modificar GitHub Actions ni enviar datos a servicios externos.

## Sistema de diseño global (asignación 01)

Con el mismo servidor y Playwright del recorrido anterior:

```sh
NODE_PATH="$TEST_DEPS/node_modules" node _tests/design-system-browser.cjs
```

Verifica el ancho y enfoque en Inicio, Calendario, Servicios, Planillas y Contacto a 390 y 1440 px, así como la cuadrícula del calendario y la iconografía funcional. Para generar PNG, pasa un directorio existente en `SL_SCREENSHOTS`; usa `SL_DESIGN_BASELINE=1` solo si pruebas el sitio anterior a la asignación. `SL_ORIGIN` y `SL_CHROMIUM` se pueden ajustar al entorno.

## Inicio (asignación 02)

Con Playwright y el mismo servidor estático:

```sh
NODE_PATH="$TEST_DEPS/node_modules" node _tests/home-browser.cjs
```

Verifica el Home restaurado a 320, 390, 768 y 1440 px: portada original, enlaces comerciales, precios existentes, FAQ con teclado, cambio de idioma y navegación a Contacto sin revertir el menú global. Se puede indicar `SL_ORIGIN=https://accountingsl.com` para ejecutar contra el sitio publicado. `SL_CURL_REPLAY=1` utiliza las respuestas públicas cuando el navegador no puede acceder directamente al dominio.

## Navegación global (asignación 03)

```sh
python3 scripts/build-site-navigation.py --check
NODE_PATH="$TEST_DEPS/node_modules" node _tests/navigation-browser.cjs
```

Se comprueban tamaños táctiles, Escape, orden de enfoque, cambio de orientación, grupos sin JavaScript, versión inglesa y acceso a WhatsApp sin cubrir elementos ni imprimirse. `SL_ENGINE=webkit` utiliza el motor de Playwright. `SL_ORIGIN=https://accountingsl.com` permite probar las rutas publicadas; `SL_CURL_REPLAY=1` ejecuta en navegador los archivos públicos obtenidos por HTTP.

## Contacto comercial adaptable

```sh
python3 scripts/build-commercial-contact.py --check
NODE_PATH="$TEST_DEPS/node_modules" node _tests/commercial-contact-browser.cjs
```

Simula agentes de escritorio, teléfono, iPadOS, híbrido y desconocido. Comprueba el contexto del borrador, la opción de correo/WhatsApp/formulario, el foco, el CTA explícito de atrasos en Inicio, el enlace tradicional sin JS, el formulario sin cambio y que cada elección emita un solo evento de canal. El paso que abre una aplicación se sustituye únicamente en el fixture; el resto se prueba contra archivos reales. `SL_ORIGIN`, `SL_CURL_REPLAY=1`, `SL_VERIFY` y `SL_ENGINE=webkit` permiten reproducir en otras máquinas o contra producción.
