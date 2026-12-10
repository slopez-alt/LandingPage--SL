# Selector universal de contacto comercial

## Comportamiento

Los 178 CTA comerciales de 53 documentos abren el mismo selector sin lanzar una aplicación automáticamente. Se eliminó «Otro medio de contacto» junto a esos CTA: todas las opciones quedan en un solo lugar. Los enlaces explícitos de correo, WhatsApp y teléfono, el enlace normal a Contacto, las herramientas y la navegación informativa siguen funcionando directamente. Los enlaces alternativos originales de los CTA se conservan cuando no hay JavaScript.

El selector ofrece WhatsApp, correo, llamada y formulario en español e inglés. En teléfonos reconocidos se sugiere WhatsApp; en computadoras reconocidas, correo. Tabletas, híbridos y dispositivos ambiguos no tienen un canal resaltado. La sugerencia solo cambia la presentación. El número está visible, se puede seleccionar y tiene opción de copia. El formulario se ofrece al final; el iframe, los campos, integración y configuración de Tally no cambiaron.

Correo y WhatsApp preparan un borrador con texto fijo para la intención general, contabilidad mensual, planillas u obligaciones atrasadas. No incluyen datos ingresados en formularios, valores de calculadoras, parámetros de la URL ni documentos. Abrir el selector, copiar el número o abrir un borrador no envía ningún mensaje.

En móvil el panel se ancla al borde inferior; en escritorio se centra. Escape, el botón Cerrar y tocar fuera cierran el selector. Se devuelve el foco al CTA original y se respeta la preferencia de movimiento reducido.

## Medición y pruebas

El selector reutiliza `email_click`, `whatsapp_click`, `phone_click` y `contact_form_open` para la opción elegida, sin cambiar la configuración de Analytics. Abrir el selector no registra un evento adicional en Analytics. `phone_click` solo indica que se pulsó el enlace telefónico; no prueba que el dispositivo haya iniciado o conectado una llamada. Las señales del CTA original y las categorías de los enlaces explícitos de Planillas permanecen intactas. Véase la [propuesta de medición](contacto-medicion-propuesta.md), que no activa cambios en la configuración.

Regenera los atributos y versiones de los archivos con `python3 scripts/build-commercial-contact.py` después del generador de navegación. `--check` detecta divergencias. Los tests verifican enlace real, navegación sin JavaScript, una sola señal de canal, elección por dispositivo, teclado y copia con perfiles simulados en Chrome y WebKit, sin contactar servicios externos. WebKit automatizado no sustituye una prueba en Safari nativo.

Sin servicios, dependencias ni costo adicional.
