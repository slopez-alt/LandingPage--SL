# Mantenimiento editorial contributivo

## Inventario y frecuencia

- **Permanente con partes regulatorias**: revisa enlace/autor y datos de trámite por trimestre; antes si una fuente anuncia cambios.
- **Legislación o procedimiento**: revisa al aparecer ley promulgada, instrucción o carta administrativa. Una noticia, un proyecto o una breve respuesta automatizada no sustituye la fuente aplicable.
- **Temporada contributiva**: verifica la edición del año, instrucciones y alcance antes de promoverla. Distingue año contributivo de año de presentación.
- **Incentivos temporeros**: confirma que se acepta la solicitud y que la convocatoria sigue disponible antes de presentarla como abierta. Una página activa no confirma fondos.
- **Histórico y expirado**: conserva como archivo con año visible; no reutilices su plazo para la temporada nueva. No cambies el año en un título sin releer el contenido.

## Fuentes oficiales

1. [Hacienda: publicaciones de Rentas Internas](https://hacienda.pr.gov/sobre-hacienda/publicaciones/area-de-rentas-internas-y-area-de-politica-contributiva) e instrucciones del formulario aplicable.
2. [IRS: avisos para profesionales](https://www.irs.gov/tax-professionals/tax-pro-news-and-resources) y [SSA: reportes patronales](https://www.ssa.gov/employer/).
3. [DDEC: ayudas e incentivos](https://www.desarrollo.pr.gov/ayudas-e-incentivos?tab=pymes), [CRIM: referencia oficial en PR.gov](https://www.pr.gov/directorio-de-agencias/centro-de-recaudaciones-de-ingresos-municipales-crim-5), y [Departamento de Estado: Corporaciones](https://www.estado.pr.gov/corporaciones). Verifica también la fuente municipal para asuntos del municipio.
 
## Control antes de publicar

1. Registra documento, URL, fecha de publicación (o fecha del documento si es lo único disponible), vigencia, alcance por año y personas afectadas. Anota la incertidumbre si no aparece un dato.
2. Identifica texto, servicio y páginas ES/EN que dependen del tema. Separa el cambio operativo de un cambio de ley, fecha, fórmula o regla.
3. Si corresponde, redacta una nota con el enlace oficial cerca de lo que afirma. No publiques credenciales, requisitos o plazos sin comprobarlo. Las fórmulas, reglas, feriados y fechas de herramientas están fuera de este procedimiento hasta autorización.
4. Actualiza `dateModified` solo cuando cambie sustancialmente el contenido; no lo actualices por haberlo releído o por cambiar únicamente enlaces editoriales de navegación. Mantén metadatos coincidentes y ejecuta `python3 scripts/build-sitemap.py` y `python3 _tests/sitemap.test.py`.
5. Haz un commit acotado, compara versiones, revisa el contenido bilingüe y verifica la URL pública. Si la fuente es nueva pero la realidad operativa no está confirmada, documenta el estado y espera la verificación.

Antes de regenerar un artículo con un script antiguo, trabaja en copia, inspecciona el diff y aplica el generador de navegación actual. No sobrescribas correcciones editoriales más recientes, datos de autor, destinos comerciales o fechas.
