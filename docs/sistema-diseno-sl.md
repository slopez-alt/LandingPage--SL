# Sistema visual de SL Accounting Services PR

## 01 · Fundamentos compartidos

El sitio conserva tres voces: **firma** (editorial y comercial), **herramientas** (datos, claridad y precisión) y **conocimiento** (lectura sostenida). Comparten fundamentos, no una sola estructura.

### Decisión de diseño

Se evaluaron tres enfoques: sustituir la capa visual, añadir un tema encima de los estilos existentes y consolidar las piezas compartidas dentro de la hoja actual. Se adoptó el tercero: evita crear otra capa que compita con CSS local y conserva el comportamiento y el render inicial de las páginas. Además, permite migrar y revertir por separado.

| Fundamento | Regla |
| --- | --- |
| Tipografía | Instrument Serif para jerarquía editorial, Geist para texto e interfaz y JetBrains Mono para fechas y cifras cuando ayude a compararlas. Mantener la escala flexible y el cuerpo en unidades que respeten las preferencias del navegador. |
| Colores | Papel y tinta (`--paper`, `--ink`), azul marino (`--navy`) y filetes `--line`. El dorado `--gold` es un acento o un fondo; usar `--gold-text` para texto dorado sobre papel (5.38:1, frente a 2.67:1 con el acento). |
| Botones | Acción principal con peso visual claro, secundaria con contorno y enlaces de texto para navegación contextual. Radio compartido de 2 px. En el botón dorado, texto oscuro con contraste 6.75:1 en reposo y 5.24:1 sobre el fondo al pasar el puntero. Sin brillos decorativos. |
| Separación | Usar filetes y proximidad antes que cajas o sombras. Márgenes existentes de 32, 24 y 20 px como referencia; conservar las excepciones y valores de primera carga hasta revisarlos por sección. |
| Formularios | Etiquetas persistentes y mensajes cercanos al campo; asociarlos cuando se cambie el marcado. No depender del placeholder como etiqueta. Esta etapa no modifica campos, formatos ni comportamiento. |
| Enfoque | Doble contorno claro/oscuro al navegar con teclado. En el calendario queda dentro de la celda para no cortarse. En colores forzados se conserva un contorno del sistema. |
| Movimiento | Respuesta de 160 ms en controles compartidos, sin cambiar sus dimensiones. Respetar el modo de movimiento reducido. No introducir animaciones de entrada repetitivas. |
| Iconos | Solo cuando aporten información o ayuden a reconocer una acción que no tiene texto visible. Las marcas de fecha indican obligaciones; las flechas permiten cambiar de mes. Una llamada a la acción cuyo texto explica el destino no necesita una flecha al lado. |

### Estado encontrado y tratamiento

- Tipografía y márgenes: la familia del cuerpo se repetía y los márgenes se repartían en bloques adaptativos y CSS crítico en cada página. Se introducen tokens; se conserva el CSS crítico para evitar cambios en la primera carga.
- CSS: se eliminan un doble reset, una regla de fuentes vacía, dos definiciones contradictorias del botón dorado y una animación de ancho que se neutralizaba más adelante con `!important`. Se retiran el brillo y las flechas redundantes de los botones con texto.
- Accesibilidad: varios controles usaban el contorno nativo o bordes locales. El foco compartido mantiene contraste sobre papel, dorado y azul marino. No cambia el orden de foco, el teclado ni las validaciones de formularios.
- Calendario: se retiran el folio, el dibujo junto a «Próximo vencimiento» y otros adornos sin información. Se conservan los controles, las marcas de fecha, los filtros, la agenda y las descargas.
- Migración progresiva: el contraste de subtítulos, estilos de formularios, encabezados y adornos de otras páginas se revisan en su etapa. Esto no certifica conformidad completa en accesibilidad ni elimina todo el CSS legado.

### Revisión y reproducción

El flujo estático no añade dependencias de ejecución ni cambia precios, servicios, credenciales, Analytics, SEO técnico, privacidad, cálculos o reglas contributivas. Costo adicional: **$0**.

[Instrucciones reproducibles](../_tests/README.md). En pruebas de navegador se bloquean solicitudes a terceros y no se envían consultas. Chrome automatizado con tamaños de móvil y escritorio no equivale a Safari en un iPhone.
