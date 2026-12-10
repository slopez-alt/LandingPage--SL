# Control periódico de accountingsl.com

La rutina detecta problemas y deja evidencia; no edita el sitio ni cambia cuentas por su cuenta. La cadencia periódica empieza al cerrar las intervenciones y confirmar la dirección visual. Mientras tanto, aplicar las comprobaciones de publicación a los commits autorizados.

| Cuándo | Qué comprobar | Qué amerita actuar |
| --- | --- | --- |
| Cada despliegue aprobado | Pruebas estáticas. Comprobar la URL publicada y comparar el HTML/CSS/JS esperado; revisar Inicio, Contacto, Planillas, herramientas afectadas y el idioma opuesto. | Si el cambio específico falla, revertir con un commit nuevo y verificar la recuperación. No revertir trabajo ajeno al fallo. |
| Semanal con el sitio estable | Disponibilidad, sitemap, robots, canónicas, hreflang, metadatos, enlaces, fragmentos y páginas sin enlace. Comparar el SHA de main con el último cambio autorizado. | Error que se repite con una segunda comprobación, ruta crítica fuera, cambio inesperado o caída clara de rutas comerciales. No alarmar por un tiempo de red aislado. |
| Semanal en temporada; al recibir avisos oficiales | Revisar Hacienda, IRS, SSA, DDEC, CRIM, Estado y municipio según el tema. Separar cambios de normativa, avisos operativos y recordatorios. | Documento aplicable a un artículo o a un cliente tipo. Registrar país, año, fecha de vigencia y alcance. No cambiar por automatización fórmulas, fechas, feriados o lógica contributiva. |
| Mensual | Search Console por ventana comparable cuando haya acceso, con Planillas, Caguas y servicios como prioridades. Revisar Tally solo en agregado y distinguir clics de conversaciones o solicitudes efectivas. | Exclusión nueva confirmada por Google, descenso sostenido de intención comercial, o señal real de que un paso del formulario se está perdiendo. |
| Después de un rediseño aprobado | Teclado, contraste, lector, navegadores y dispositivos. Lighthouse y Core Web Vitals en condiciones comparables. Documentar motor y hardware. | Funciones que dejan de operar o deterioro medible. WebKit no sustituye Safari y VoiceOver nativos. LCP/CLS de laboratorio no sustituyen INP o datos reales de campo. |
| Con periodicidad razonable / ante aviso | Buscar uso del nombre y teléfono públicos, revisar cambios en marcas parecidas y preservar evidencia sin interactuar con formularios ajenos. | Nuevo uso, nueva confusión de clientes o cambio de estado que justifique avisar. No contactar sitios, directorios o proveedores sin autorización. |

## Qué puede automatizarse por $0

- El [script público de SEO](monitoreo-seo.md) y los tests del repositorio. Usar un límite de peticiones y ejecutar el comprobador en modo de lectura. No requiere API pagada ni permisos de GitHub Actions.
- Comprobar HTML y JS sin enviar un formulario o abrir WhatsApp real. Para validar señales y errores, usar navegador automatizado, terceros bloqueados, datos ficticios y entorno local cuando sea posible.
- Guardar resultado fechado, alcance, tamaño de pantalla, commit, error exacto y estado. Reportar solo cambios nuevos o accionables; si nada cambia, actualizar el registro sin repetir la notificación.

La indexación real y la canónica elegida por un buscador requieren sus informes oficiales. Las pruebas de presencia pública no los sustituyen. Una prueba local no valida Tally de verdad, GA4 de producción, recuperación de cuentas ni el estado de un servicio externo.

**Límites permanentes:** sin presupuestos adicionales, cambios a Analytics, ajustes críticos, DNS, hosting, permisos, fórmulas ni datos de clientes. Cuando el diseño ya sea estable, conservarlo; un reporte que solo encuentra otra opción estética no justifica otro despliegue.
