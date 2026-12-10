# Control SEO público de accountingsl.com

## Prueba desde el repositorio

Con Python 3.10 o posterior y cURL:

```sh
python3 _tests/check-public-seo.test.py
python3 scripts/check-public-seo.py --output auditoria-seo.json
```

Guarda cada corrida con su fecha y compara señales entre resultados: estado HTTP y destino final, canónica, noindex / robots, metadatos repetidos, equivalencia y reciprocidad hreflang, enlaces rotos, fragmentos y páginas del sitemap sin enlaces entrantes. La validación de datos estructurados prueba la sintaxis JSON-LD, no la elegibilidad para resultados enriquecidos de Google. Los fragmentos se buscan en HTML estático; si un destino se crea solo con JavaScript, confírmalo en el navegador antes de clasificarlo como roto.

El script solo solicita URLs públicas del sitio, limita la cantidad de peticiones y no escribe al sitio. No visita enlaces externos ni envía formularios. No captura términos de clientes o datos de Analytics. No necesita credenciales, GitHub Actions ni una API pagada.

## Lo que sí exige Search Console

La comprobación técnica **no** muestra indexación real, canónica elegida por Google, exclusiones, avisos de seguridad, acciones manuales o último rastreo. Consulta «Indexación de páginas» e inspecciona la versión indexada de cada URL relevante. No archives la prueba publicada como si fuera una indexación confirmada y no pidas indexación a ciegas.

Compara períodos de igual duración y conserva Clics, Impresiones, CTR, Posición y dimensiones pertinentes. Usa totales de propiedad para la serie, sin sumar títulos, URLs con anclas o consultas que se superponen. Usa tablas por página y consulta para encontrar cambios, no para reconstruir el total. Distingue tráfico informativo, intención comercial, clics de WhatsApp y solicitudes efectivamente completadas.

Empieza con una línea base al desplegar y luego revisa con menor frecuencia cuando el sitio esté estable. Investiga antes de actuar sobre caídas de búsqueda; verifica HTTP primero. No cambies permisos, perfiles, configuraciones de Analytics, privacidad ni reglas contributivas a raíz de un resultado automático.
