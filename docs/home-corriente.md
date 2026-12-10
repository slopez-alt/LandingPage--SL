# Home Corriente

La portada aprobada usa únicamente Corriente refinada. Se conserva la figura ondulada y el trazo animado, sin controles de comparación ni imágenes del prototipo privado. El WebP transparente reutiliza el fondo de la portada y pesa cerca de 19 KB; no se carga un motor 3D en el navegador. La animación y el desplazamiento al mover el cursor respetan la preferencia de movimiento reducido.

La integración mantiene los encabezados y el pie de producción, los destinos de servicios y recursos, el SEO, los datos estructurados, los precios publicados y la medición existente. La vista en inglés conserva las rutas correspondientes del blog. Los tres servicios y las vías de contacto siguen disponibles con JavaScript desactivado. La página reutiliza el selector universal; no instala configuración nueva de Analytics ni modifica Tally.

## Validación

Tras servir la raíz con `python3 scripts/dev-server.py 4185`, ejecutar `node _tests/home-browser.cjs` con Playwright en el entorno de pruebas. `SL_ORIGIN` y `SL_CURL_REPLAY=1` permiten repetir el recorrido con las respuestas del dominio publicado. La verificación incluye contraste de la introducción frente a las reglas compartidas, ausencia de desbordamiento, tres servicios, FAQ por teclado, idioma, foto, tres testimonios en escritorio, enlaces sin JavaScript y selector por dispositivo. Chrome y WebKit son motores automatizados, no pruebas en equipos físicos.

Sin proveedores, dependencias de producción ni costo adicional.
