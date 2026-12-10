# Enrutamiento de contacto comercial

## Qué cambia

Los llamados comerciales de evaluación o consulta se distinguen de los enlaces de navegación. En un teléfono reconocido abren un borrador de WhatsApp; en una computadora reconocida, uno de correo. Una tableta, un dispositivo híbrido o un perfil ambiguo ve un selector bilingüe. Un navegador de escritorio en una ventana estrecha no se clasifica como teléfono solo por su tamaño. El selector también se puede abrir por «Otro medio de contacto». En el encabezado no se duplica el control: el enlace directo **Contacto** permanece inmediatamente disponible en la navegación.

Los borradores en español e inglés utilizan únicamente textos preescritos según la intención del enlace: general, contabilidad mensual, preparación de planillas y obligaciones atrasadas. No incorporan nombres, campos, direcciones, documentos, valores de herramientas o parámetros de la URL. Abrir un borrador no envía el mensaje. Los enlaces que nombran WhatsApp, correo, teléfono o formulario de manera explícita siguen abriendo ese canal; no se adaptan menús, contenido informativo, descargas ni herramientas. En Inicio, «Ponerme al día» es la excepción explícita: activa contacto por atrasos, pero conserva su enlace a Clientes atrasados sin JavaScript. «Ver casos de atrasos» sigue siendo informativo.

El formulario se mantiene como alternativa en el selector. Contacto muestra primero las rutas de correo y WhatsApp. El iframe, la URL, los campos, la configuración y la lógica de recepción de Tally se conservan sin modificación.

## Medición

Al abrir un canal adaptado, la página entrega **un** evento a la implementación de Analytics existente: `email_click`, `whatsapp_click` o `contact_form_open`. Se incluyen método, posición normalizada, intención solicitada y la intención de la página que ya existía. No se registran el texto del borrador, su destinatario o datos de la URL que sigan al signo de interrogación. El selector abierto sin elegir no se registra como un canal elegido. Un clic no representa un envío, y elegir el formulario no representa una radicación. Los eventos históricos de navegación, del CTA original y la clasificación de las opciones explícitas de Planillas siguen intactos.

## Alcance, mantenimiento y pruebas

- Inventario inicial: 178 CTA comerciales en 53 documentos. Contacto es el documento adicional con los accesos directos, sin cambiar su formulario.
- Regenera los atributos y opciones desde el HTML con `python3 scripts/build-commercial-contact.py`. `--check` detecta archivos que requieren regeneración. Para una nueva página estática corre también el generador de navegación antes. Los nombres de sección y solicitudes salen de listas predefinidas.
- Pruebas en Chrome y WebKit mediante Playwright, con perfiles de escritorio, iPhone, iPadOS, híbrido y desconocido. Incluyen ambos idiomas, apertura y cierre por teclado, CTA expresamente exceptuados, enlaces sin JavaScript y conteo de eventos interceptados. No se invocó ningún cliente de correo ni se envió WhatsApp o Tally. WebKit no valida una prueba en un iPhone físico.
- El HTML original sigue vinculando a Contacto si el script no está disponible. Un usuario puede usar el método alternativo aun si no tiene instaladas las aplicaciones preferidas.
- No se añade un proveedor ni una dependencia. **Costo adicional: $0.**
