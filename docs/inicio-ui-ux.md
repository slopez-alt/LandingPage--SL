# 02 · Página principal

> Registro histórico del cambio fd8d3e5. Se restauró el contenido principal anterior por solicitud del propietario, sin revertir la navegación global. La hoja de estilos específica queda sin cargar para que las copias en caché del rediseño no pierdan sus estilos. Las propuestas nuevas quedan fuera de producción.

## Punto de partida

El encabezado ocupaba aproximadamente una pantalla completa. Después venía un bloque de recursos de ocho tarjetas y recién más abajo aparecían los servicios de mayor interés comercial. Había animaciones de entrada y trazos luminosos que competían con la propuesta, varios botones con casi el mismo texto y dos secciones que repetían el proceso de atrasos.

## Decisión de diseño

Se evaluaron tres direcciones: portada centrada con una franja lateral de servicios, índice comercial con tres accesos iguales y portada editorial con una columna de contexto. Se eligió la última para dar peso a una sola acción de entrada, responder qué sucede en la primera conversación y mostrar los servicios sin convertirlos en tarjetas promocionales. En móvil las columnas se organizan en el orden natural de lectura.

- La portada anuncia contabilidad y planillas en Puerto Rico y describe los servicios y perfiles, con un botón principal y un enlace secundario específico.
- Una franja de confianza usa información existente y enlaza al perfil de Google. No muestra una calificación o conteo cuya vigencia no se verificó, ni se destaca un plazo de respuesta sin corroborar.
- Los tres servicios principales son renglones con nombre y resumen: contabilidad mensual, preparación de planillas y atrasos. Se conservaron sus rutas de destino y los anclajes de Inicio.
- Los perfiles y situaciones permanecen accesibles, pero se combinó la repetición de “negocios” y “dueños de negocio”, y se eliminó el segundo esquema del proceso.
- Los tres precios existentes siguen visibles en una lista, no como tres tarjetas iguales. La comparación completa sigue en su página. No se hicieron cambios de precios, alcance o condiciones.
- Se usa la fotografía profesional original, las credenciales ya publicadas y los tres testimonios atribuidos. Los recursos, las preguntas frecuentes con controles nativos y el siguiente paso comercial cierran la página.
- Estilos limitados a Inicio. Se conservaron el SEO de cabecera, los datos estructurados, los 20 enlaces medidos en el contenido con sus mismos destinos y parámetros y el identificador de la sección de precios. No se introdujo código de Analytics.

## Validación reproducible

`_tests/home-browser.cjs` revisa la jerarquía visible, rutas, llamadas de medición interceptadas localmente, los tres precios, teclado en preguntas frecuentes, ambas lenguas y la navegación a Contacto en 320, 390, 768 y 1440 px. Las solicitudes a terceros se bloquean durante las pruebas. Chrome automatizado no sustituye una validación física de Safari en iPhone.

El botón flotante de WhatsApp no cambia en esta asignación. Aunque el botón de evaluación quedó fuera de su área, el flotante puede cubrir contenido cerca del borde inferior derecho. Se revisa globalmente en la asignación 03.

Archivos: `index.html`, `assets/css/home-sl.css`, esta guía y pruebas. Costo adicional: **$0**.
