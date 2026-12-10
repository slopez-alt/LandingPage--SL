# 03 · Navegación y encabezado global

## Estado inicial

Servicios, Atrasos, Nosotros, Herramientas, Blog y Contacto competían en una sola fila. El menú móvil reutilizaba el desplegable de escritorio, con objetivos pequeños y varias capas de CSS. El botón flotante de WhatsApp ocupaba parte del contenido y podía quedar sobre campos o enlaces.

## Diseño elegido

Se evaluaron un megamenú, una columna móvil permanente y tres grupos compactos. Se eligieron grupos compactos con controles de expansión nativos: **Servicios**, **Recursos** y **Firma**. Inicio y Contacto conservan accesos directos. La barra usa papel opaco, filetes y texto. La única señal gráfica nueva es una flecha funcional para cada grupo desplegable.

El panel móvil dispone de controles de al menos 44 px y desplazamiento propio cuando lo requiere la altura. En teclado, abrir el panel lleva a Inicio; Tab entra en las opciones; Escape cierra primero el grupo y regresa el foco a su rótulo, o cierra el panel y devuelve el foco al botón Menú. Los enlaces se conservan en el HTML y cada grupo funciona sin JavaScript. La ruta actual se indica tanto visualmente como con `aria-current` donde existe coincidencia exacta. Se mantiene una sola opción de idioma visible tanto en escritorio como en móvil.

WhatsApp se presenta antes del pie, en el flujo natural, sin cubrir contenido. Se conservaron sus rutas, parámetros de idioma y medición histórica por compatibilidad, aunque el elemento ya no flota. Sus acciones contextuales existentes no cambian. La fila está oculta al imprimir, como estaba el elemento anterior en la Hoja de Información del Cliente.

## Mantenimiento y pruebas

- `scripts/build-site-navigation.py` reconstruye solo el bloque compartido. Al crear o regenerar un HTML se puede pasar su ruta al script. Antes de publicar, `python3 scripts/build-site-navigation.py --check` comprueba que no haya diferencias por generar. Los enlaces no requieren solicitudes para generar el menú en cliente.
- Archivos compartidos: `assets/css/site-navigation.css`, `assets/js/main.js`, su minificado y 55 documentos ya publicados. El JavaScript anterior solo responde al HTML anterior para evitar fallos de navegación con cachés mixtas.
- Se compararon exactamente los bloques `main`, los metadatos, los datos estructurados y los formularios de los 55 documentos. Permanecen sin alteración los atributos de 529 elementos medidos y los destinos de 209 enlaces de WhatsApp, contando las variantes de idioma como atributo del enlace.
- Validaciones: Chrome y WebKit mediante Playwright a 320, 390, 430 y 1440 px, cambio de orientación simulado a 852 × 390, navegación por teclado, idioma, estado activo, enlaces reales, alternativa sin JavaScript, impresión y ausencia de botón fijo. No se enviaron mensajes ni datos de formulario. WebKit automatizado no equivale a Safari nativo ni sustituye una prueba con VoiceOver en un iPhone.
- Sin cambios en Analytics, datos personales o su tratamiento, reglas contributivas, precios, hosting o credenciales. Costo adicional: **$0**.
