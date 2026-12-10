#!/usr/bin/env python3
"""Build IVU Municipal SURI blog pages (ES + EN)."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SLUG = "ivu-municipal-suri-comerciantes-puerto-rico-2026"
BASE = "https://accountingsl.com"

ES_BODY = r'''<p>Desde la <strong>Planilla Mensual de IVU correspondiente al mes de julio de 2026</strong>, el Departamento de Hacienda integra en <a href="/blog/suri-guia-practica-duenos-negocio-puerto-rico/">SURI</a> la radicación y el pago del <strong>IVU Municipal</strong> para los municipios participantes.</p>
<p>En arroz y habichuelas: para la mayoría de los municipios, el comerciante ya no va a radicar una planilla municipal separada fuera de SURI. Ahora la información municipal se reporta dentro de la <strong>Planilla Mensual de IVU</strong> en SURI. Pero cuidado: eso no significa que el proceso se volvió automático ni que el comerciante puede dejar de revisar sus números.</p>
<p>El cambio puede ayudar a simplificar el cumplimiento, pero también puede crear errores si el negocio no tiene sus localidades bien registradas, si no separa las ventas correctamente o si piensa que con radicar la planilla ya pagó todo. Si necesitas apoyo, consulta nuestros <a href="/contable-en-puerto-rico/">servicios de contable en Puerto Rico</a> o <a href="/contacto/">solicita una evaluación</a>.</p>
<div class="blog-callout">
  <span class="blog-callout-label">Resumen directo</span>
  <p>Desde julio de 2026, el IVU Municipal de los municipios participantes se maneja en SURI. La planilla se radica desde la cuenta de <strong>Ventas y Uso - Estatal</strong>, pero el pago municipal se realiza aparte desde la cuenta de <strong>Ventas y Uso - Municipal</strong>.</p>
</div>
<hr>
<h2>Qué cambió con el IVU Municipal en SURI</h2>
<p>Antes, muchos comerciantes tenían que manejar la parte estatal del IVU en SURI y la parte municipal mediante COFIM o mediante procesos municipales separados. Con la integración, Hacienda recibe y procesa en SURI la información y los pagos del IVU Municipal de los <strong>73 municipios participantes</strong>.</p>
<p>La intención es hacer el proceso más uniforme. Pero el comerciante sigue siendo responsable de reportar correctamente sus ventas, validar sus localidades y pagar el IVU estatal y municipal que corresponda.</p>
<hr>
<h2>Fechas importantes</h2>
<table>
<thead><tr><th>Fecha o periodo</th><th>Qué ocurre</th></tr></thead>
<tbody>
<tr><td><strong>1 de julio de 2026</strong></td><td>SURI refleja cuentas separadas de Ventas y Uso: una estatal y una municipal.</td></tr>
<tr><td><strong>Periodo de julio de 2026</strong></td><td>Primer periodo al que aplica la integración del IVU Municipal en SURI para municipios participantes.</td></tr>
<tr><td><strong>1 de agosto de 2026</strong></td><td>La nueva Planilla Mensual de IVU y la cuenta municipal estarán disponibles para transacciones del periodo de julio de 2026.</td></tr>
<tr><td><strong>20 de agosto de 2026</strong></td><td>Fecha límite general para radicar y pagar la Planilla Mensual de IVU de julio de 2026. Consulta el <a href="/herramientas/calendario-contributivo-pr/">calendario contributivo</a>.</td></tr>
</tbody>
</table>
<hr>
<h2>A quién le aplica este cambio</h2>
<p>Este cambio le aplica principalmente a comerciantes que:</p>
<ul>
<li>Radican la <strong>Planilla Mensual de IVU</strong> en SURI.</li>
<li>Tienen una o más localidades comerciales en Puerto Rico.</li>
<li>Cobran IVU en ventas de bienes, servicios tributables o admisiones.</li>
<li>Tienen ventas exentas que deben reportarse.</li>
<li>Manejan inventario, autoconsumo o uso de inventario.</li>
<li>Tienen localidades en más de un municipio.</li>
<li>Operan en municipios participantes y no participantes.</li>
</ul>
<p>También puede afectar a negocios con ventas por internet, ventas no atribuibles a una localidad específica, negocios multinivel, importaciones para uso y comerciantes revendedores.</p>
<hr>
<h2>Municipios no participantes: estos no entran igual en SURI</h2>
<p>No todos los municipios participan en el proceso consolidado. Hacienda identificó como municipios no participantes a:</p>
<ul>
<li><strong>Bayamón</strong></li>
<li><strong>Carolina</strong></li>
<li><strong>Guaynabo</strong></li>
<li><strong>Mayagüez</strong></li>
<li><strong>San Juan</strong></li>
</ul>
<p>Si tienes una localidad en uno de esos municipios, no asumas que SURI resolvió todo. Esa localidad se reporta en SURI para propósitos estatales, pero el IVU Municipal de ese municipio debe manejarse directamente con el municipio correspondiente, según su formulario, plataforma o procedimiento.</p>
<h3>Ejemplo sencillo</h3>
<p>Un comerciante tiene una localidad en <strong>Ponce</strong> y otra en <strong>San Juan</strong>.</p>
<p>La localidad de Ponce entra en el proceso consolidado de SURI porque Ponce es municipio participante. La localidad de San Juan se reporta en la Planilla Mensual de IVU para propósitos estatales, pero el IVU Municipal de San Juan se tiene que cumplir directamente con San Juan.</p>
<p>Ese detalle es importante porque un comerciante con varias localidades podría creer que ya cumplió con todo al radicar en SURI, cuando realmente todavía le falta la parte municipal de un municipio no participante.</p>
<hr>
<h2>Las dos cuentas nuevas de Ventas y Uso en SURI</h2>
<p>A partir de este cambio, la cuenta de Ventas y Uso en SURI se separa en dos:</p>
<h3>1. Ventas y Uso - Estatal</h3>
<p>Esta es la cuenta principal. Desde aquí el comerciante continuará realizando la mayoría de los trámites de IVU, incluyendo:</p>
<ul>
<li>Radicar la Planilla Mensual de IVU.</li>
<li>Enmendar la Planilla Mensual de IVU.</li>
<li>Obtener copia de planillas sometidas.</li>
<li>Pagar el IVU estatal.</li>
<li>Actualizar el Registro de Comerciante.</li>
<li>Añadir, corregir o cerrar localidades.</li>
</ul>
<h3>2. Ventas y Uso - Municipal</h3>
<p>Esta cuenta se usa para reflejar y pagar el balance correspondiente al IVU Municipal de los municipios participantes.</p>
<p>Punto clave: esta cuenta <strong>no se usa para radicar ni enmendar</strong> la Planilla Mensual de IVU. La planilla se radica desde la cuenta estatal. Luego, el balance municipal se paga desde la cuenta municipal.</p>
<hr>
<h2>La trampa más común: radicar no es pagar</h2>
<p>Este es probablemente el error más peligroso.</p>
<p>El comerciante puede radicar la Planilla Mensual de IVU correctamente y aun así quedar con deuda si no hace los pagos correspondientes. Desde julio de 2026, el pago del IVU estatal y el pago del IVU Municipal se hacen por separado.</p>
<p>Después de radicar, debes verificar:</p>
<ol>
<li>El balance estatal en la cuenta de <strong>Ventas y Uso - Estatal</strong>.</li>
<li>El balance municipal en la cuenta de <strong>Ventas y Uso - Municipal</strong>.</li>
<li>Que ambos pagos se hayan realizado para el periodo correcto.</li>
<li>Que guardaste la evidencia de radicación y de pago.</li>
</ol>
<p>Si no pagas el IVU Municipal completo, el balance pendiente seguirá reflejándose en SURI y puede acumular intereses, recargos y penalidades. Para entender las consecuencias de atrasos, lee nuestra guía sobre <a href="/blog/consecuencias-ivu-atrasado-puerto-rico/">IVU atrasado en Puerto Rico</a>.</p>
<div class="blog-callout">
  <span class="blog-callout-label">Revisión antes de radicar</span>
  <p>¿Tienes varias localidades o municipios no participantes? Podemos revisar tu cuenta de SURI, validar localidades y preparar la reconciliación mensual de IVU antes de la fecha límite.</p>
  <p style="margin-top:16px;margin-bottom:0"><a href="/contacto/" class="btn btn-primary" data-track-event="cta_click" data-track-section="blog_article" data-track-label="cta_ivu_municipal_mid">Revisar mi IVU en SURI <span class="arr"></span></a></p>
</div>
<hr>
<h2>Cómo se paga el IVU Municipal ahora</h2>
<p>El IVU Municipal de los municipios participantes se paga como una sola deuda total en SURI. No tienes que hacer pagos individuales por municipio participante.</p>
<p>Por ejemplo, si el sistema determina $400 de IVU Municipal para el periodo, ese balance se reflejará en la cuenta de <strong>Ventas y Uso - Municipal</strong>. El comerciante realiza un solo pago por el total, y SURI hace internamente la distribución correspondiente entre los municipios participantes.</p>
<p>Tampoco puedes escoger que un pago parcial se aplique a un municipio específico. Si pagas parcialmente, SURI aplica ese pago proporcionalmente entre los municipios participantes incluidos en la planilla.</p>
<hr>
<h2>La nueva Planilla Mensual de IVU</h2>
<p>La nueva versión de la Planilla Mensual de IVU incluye información municipal adicional. Hacienda añadió tres anejos importantes:</p>
<table>
<thead><tr><th>Anejo</th><th>Propósito</th></tr></thead>
<tbody>
<tr><td><strong>Anejo 7 IVU</strong></td><td>Resumen de Ventas por Municipio.</td></tr>
<tr><td><strong>Anejo 8 IVU</strong></td><td>Uso de Inventario y Autoconsumo.</td></tr>
<tr><td><strong>Anejo 9 IVU</strong></td><td>Reconciliación de Ventas de Propiedad Mueble Tangible y Exentas a Nivel Municipal.</td></tr>
</tbody>
</table>
<p>La planilla se sigue radicando electrónicamente en SURI. La versión disponible en la página de Hacienda es informativa; la radicación real se hace por SURI.</p>
<hr>
<h2>Por qué tus localidades en SURI son tan importantes</h2>
<p>SURI va a usar la información del <strong>Registro de Comerciante</strong> para atribuir las ventas al municipio correcto. Si una localidad está mal registrada, falta una localidad o el municipio está incorrecto, el IVU Municipal puede quedar mal reportado.</p>
<p>Antes de radicar el IVU de julio de 2026, revisa:</p>
<ul>
<li>Que todas tus localidades activas estén registradas.</li>
<li>Que el municipio de cada localidad esté correcto.</li>
<li>Que las localidades cerradas hayan sido actualizadas.</li>
<li>Que las nuevas localidades estén añadidas antes de radicar.</li>
<li>Que tus ventas estén separadas por localidad cuando aplique.</li>
</ul>
<p>Este punto no es burocracia. Si la localidad está mal, el reporte municipal sale mal.</p>
<hr>
<h2>Guía rápida: qué revisar en SURI antes de radicar</h2>
<p>Usa esto como checklist práctico:</p>
<h3>Antes de preparar la planilla</h3>
<ul>
<li>Entra a SURI y revisa tu cuenta de <strong>Ventas y Uso - Estatal</strong>.</li>
<li>Verifica el Registro de Comerciante.</li>
<li>Confirma las localidades activas.</li>
<li>Identifica si alguna localidad está en Bayamón, Carolina, Guaynabo, Mayagüez o San Juan.</li>
<li>Separa ventas tributables, ventas exentas y ventas a revendedores.</li>
<li>Revisa si hubo uso de inventario o autoconsumo.</li>
<li>Verifica si hubo importaciones para uso.</li>
</ul>
<h3>Al preparar la planilla</h3>
<ul>
<li>Usa la nueva versión de la Planilla Mensual de IVU aplicable desde julio de 2026.</li>
<li>Reporta la información por localidad.</li>
<li>Completa los anejos que apliquen.</li>
<li>Si usas el <strong>Return Template</strong>, descarga la versión más reciente desde SURI para ese periodo.</li>
<li>No uses plantillas viejas.</li>
</ul>
<h3>Después de radicar</h3>
<ul>
<li>Guarda la confirmación de radicación.</li>
<li>Revisa el balance estatal.</li>
<li>Revisa el balance municipal.</li>
<li>Paga el IVU estatal desde <strong>Ventas y Uso - Estatal</strong>.</li>
<li>Paga el IVU Municipal desde <strong>Ventas y Uso - Municipal</strong>.</li>
<li>Guarda evidencia de ambos pagos.</li>
<li>Verifica si aún debes radicar o pagar directamente a algún municipio no participante.</li>
</ul>
<hr>
<h2>Errores comunes que pueden costarle dinero al comerciante</h2>
<h3>1. Creer que SURI lo calcula todo sin revisar</h3>
<p>SURI puede agrupar información, pero depende de que el comerciante tenga bien registradas sus localidades y entre los datos correctamente.</p>
<h3>2. Radicar la planilla y olvidarse del pago municipal</h3>
<p>La radicación no sustituye el pago. El comerciante debe pagar la parte estatal y la parte municipal por separado.</p>
<h3>3. Ignorar municipios no participantes</h3>
<p>Bayamón, Carolina, Guaynabo, Mayagüez y San Juan requieren atención aparte para IVU Municipal. No lo dejes para después.</p>
<h3>4. Usar un Return Template viejo</h3>
<p>Una plantilla vieja puede causar errores de carga o impedir que la planilla se complete correctamente.</p>
<h3>5. No reconciliar ventas por localidad</h3>
<p>Si tienes más de una localidad, necesitas una reconciliación clara. No basta con saber cuánto vendiste en total. Para entender las tasas aplicables, revisa <a href="/blog/ivu-4-por-ciento-vs-11-5-puerto-rico/">IVU 4% vs 11.5%</a>.</p>
<h3>6. No guardar evidencia</h3>
<p>Guarda copia de la planilla radicada y evidencia de pago estatal y municipal. Si luego aparece una diferencia, esos documentos son tu defensa inicial.</p>
<hr>
<h2>Qué pasa con créditos, ajustes y pagos en exceso</h2>
<p>Para la parte estatal, la Planilla Mensual de IVU puede continuar reconociendo ciertos créditos estatales cuando el comerciante cumple con los requisitos aplicables.</p>
<p>Pero para el IVU Municipal, Hacienda indicó que la Ley 72-2025 no le concede autoridad para reconocer, aprobar u otorgar créditos contra esa porción del impuesto. En términos simples: el IVU Municipal determinado en la planilla debe pagarse según resulte.</p>
<p>Si hay pagos en exceso en la cuenta municipal, podrían aplicarse contra balances municipales de periodos posteriores a julio de 2026, conforme al funcionamiento de SURI y los procedimientos aplicables.</p>
<p>Para periodos anteriores a julio de 2026, cualquier reclamación, ajuste o beneficio relacionado con IVU Municipal se maneja directamente con el municipio correspondiente o bajo el procedimiento previo aplicable.</p>
<hr>
<h2>Preguntas frecuentes sobre el IVU Municipal en SURI</h2>
<details class="q" style="border-top:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">¿El IVU Municipal desapareció?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">No. El IVU Municipal sigue existiendo. Lo que cambió fue el proceso para reportarlo y pagarlo en los municipios participantes.</p>
</details>
<details class="q" style="border-top:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">¿Cuál es la tasa del IVU Municipal?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">La tasa municipal general es de <strong>1%</strong>. En ventas tributables ordinarias, esta porción se suma a la parte estatal del IVU.</p>
</details>
<details class="q" style="border-top:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">¿Tengo que radicar una planilla municipal separada ante COFIM para municipios participantes?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">Para periodos desde julio de 2026, no. La información municipal de los municipios participantes se reporta dentro de la Planilla Mensual de IVU en SURI.</p>
</details>
<details class="q" style="border-top:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">¿Dónde radico la Planilla Mensual de IVU?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">Desde la cuenta de <strong>Ventas y Uso - Estatal</strong> en SURI.</p>
</details>
<details class="q" style="border-top:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">¿Dónde pago el IVU Municipal?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">Desde la cuenta de <strong>Ventas y Uso - Municipal</strong> en SURI.</p>
</details>
<details class="q" style="border-top:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">¿Puedo pagar por municipio separado?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">No para municipios participantes. El IVU Municipal se paga como una sola deuda total. SURI hace la distribución interna.</p>
</details>
<details class="q" style="border-top:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">¿Qué hago si tengo una localidad en San Juan?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">Reportas la localidad en SURI para propósitos estatales, pero el IVU Municipal de San Juan se cumple directamente con el Municipio de San Juan bajo su procedimiento.</p>
</details>
<details class="q" style="border-top:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">¿Los créditos estatales reducen el IVU Municipal?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">No. Los créditos estatales aplican contra la porción estatal. El IVU Municipal debe pagarse según se determine en la planilla.</p>
</details>
<details class="q" style="border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">¿Qué pasa si no pago completo el IVU Municipal?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">El balance pendiente continuará en la cuenta de Ventas y Uso - Municipal y puede acumular intereses, recargos y penalidades. También puede aparecer en la Certificación de Deuda de Hacienda.</p>
</details>
<hr>
<h2>Recomendación para comerciantes</h2>
<p>No esperes al día 20 para descubrir que una localidad está mal registrada o que tienes que manejar aparte un municipio no participante.</p>
<p>Este cambio puede simplificar la radicación, pero solo si tu información está limpia. Si tus ventas no están separadas por localidad, si tienes registros viejos en SURI o si operas en más de un municipio, revisa antes de radicar.</p>
<p>Una buena reconciliación mensual debe conectar:</p>
<ul>
<li>Ventas del POS o sistema de facturación.</li>
<li>Ventas tributables.</li>
<li>Ventas exentas.</li>
<li>Ventas por localidad.</li>
<li>IVU cobrado estatal.</li>
<li>IVU Municipal.</li>
<li>Pagos realizados en SURI.</li>
<li>Evidencia de radicación y pago.</li>
</ul>
<hr>
<h2>¿Necesitas ayuda con IVU, SURI o tu Registro de Comerciante?</h2>
<p>En <strong>SL Accounting Services PR</strong> podemos ayudarte a revisar tu cuenta de SURI, validar tus localidades, preparar la reconciliación mensual de IVU y radicar correctamente bajo el nuevo proceso.</p>
<p>Si tienes varias localidades, ventas exentas, inventario, importaciones o municipios no participantes, es mejor revisarlo antes de radicar. Un error pequeño en SURI puede convertirse en deuda, penalidades o diferencias municipales.</p>
<p><strong>Coordina una consulta y revisamos tu caso antes de la próxima fecha límite.</strong> <a href="/contacto/">Solicita una evaluación</a>.</p>
<hr>
<div class="blog-fuentes">
  <span class="blog-fuentes-label" data-en="Verified sources">Fuentes verificadas</span>
  <ul>
    <li>· Departamento de Hacienda de Puerto Rico, <strong>Carta Circular de Rentas Internas Núm. 26-13</strong>, Integración del IVU Municipal en SURI.</li>
    <li>· Departamento de Hacienda de Puerto Rico, <strong>Planilla Mensual de IVU</strong>, Modelo SC 2915.</li>
    <li>· Departamento de Hacienda de Puerto Rico, <strong>Boletín Informativo de Rentas Internas Núm. 26-02</strong>.</li>
    <li>· Departamento de Hacienda de Puerto Rico, <strong>Determinación Administrativa Núm. 14-25</strong>.</li>
  </ul>
</div>'''

FAQ_ES = [
    ("¿El IVU Municipal desapareció?", "No. El IVU Municipal sigue existiendo. Lo que cambió fue el proceso para reportarlo y pagarlo en los municipios participantes."),
    ("¿Cuál es la tasa del IVU Municipal?", "La tasa municipal general es de 1%. En ventas tributables ordinarias, esta porción se suma a la parte estatal del IVU."),
    ("¿Tengo que radicar una planilla municipal separada ante COFIM para municipios participantes?", "Para periodos desde julio de 2026, no. La información municipal de los municipios participantes se reporta dentro de la Planilla Mensual de IVU en SURI."),
    ("¿Dónde radico la Planilla Mensual de IVU?", "Desde la cuenta de Ventas y Uso - Estatal en SURI."),
    ("¿Dónde pago el IVU Municipal?", "Desde la cuenta de Ventas y Uso - Municipal en SURI."),
    ("¿Puedo pagar por municipio separado?", "No para municipios participantes. El IVU Municipal se paga como una sola deuda total. SURI hace la distribución interna."),
    ("¿Qué hago si tengo una localidad en San Juan?", "Reportas la localidad en SURI para propósitos estatales, pero el IVU Municipal de San Juan se cumple directamente con el Municipio de San Juan bajo su procedimiento."),
    ("¿Los créditos estatales reducen el IVU Municipal?", "No. Los créditos estatales aplican contra la porción estatal. El IVU Municipal debe pagarse según se determine en la planilla."),
    ("¿Qué pasa si no pago completo el IVU Municipal?", "El balance pendiente continuará en la cuenta de Ventas y Uso - Municipal y puede acumular intereses, recargos y penalidades. También puede aparecer en la Certificación de Deuda de Hacienda."),
]

def faq_json_ld(faqs):
    items = []
    for q, a in faqs:
        items.append(json.dumps({
            "@type": "Question",
            "name": q,
            "acceptedAnswer": {"@type": "Answer", "text": a},
        }, ensure_ascii=False))
    return ",\n".join(f"    {item}" for item in items)

def render_es():
    faq_ld = faq_json_ld(FAQ_ES)
    return f'''<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>IVU Municipal en SURI 2026: guía para comerciantes en Puerto Rico | SL Accounting</title>
<meta name="description" content="Desde julio de 2026, el IVU Municipal de los municipios participantes se radica y paga en SURI. Conoce qué cambió, quiénes deben tener cuidado y cómo evitar errores costosos.">
<link rel="canonical" href="{BASE}/blog/{SLUG}/">
<link rel="alternate" hreflang="es-PR" href="{BASE}/blog/{SLUG}/" />
<link rel="alternate" hreflang="en" href="{BASE}/blog/en/{SLUG}/" />
<link rel="alternate" hreflang="x-default" href="{BASE}/blog/{SLUG}/" />
<meta property="og:title" content="IVU Municipal en SURI 2026: guía para comerciantes en Puerto Rico | SL Accounting">
<meta property="og:description" content="Desde julio de 2026, el IVU Municipal de los municipios participantes se radica y paga en SURI. Conoce qué cambió, quiénes deben tener cuidado y cómo evitar errores costosos.">
<meta property="og:type" content="article">
<meta property="og:locale" content="es_PR">
<meta property="og:url" content="{BASE}/blog/{SLUG}/">
<meta property="og:image" content="{BASE}/assets/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{BASE}/assets/og-image.png">
<link rel="icon" type="image/svg+xml" href="/assets/favicon-sl.svg">
<link rel="icon" type="image/png" href="/assets/favicon-v2.png?v=2" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/favicon-v2.png?v=2">
<script type="application/ld+json">
{{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Hacienda movió el IVU Municipal a SURI: lo que todo comerciante debe revisar antes del 20 de agosto",
  "description": "Desde julio de 2026, el IVU Municipal de los municipios participantes se radica y paga en SURI. Conoce qué cambió, quiénes deben tener cuidado y cómo evitar errores costosos.",
  "author": {{"@type": "Person", "name": "Steven López Díaz", "url": "{BASE}/nosotros/"}},
  "publisher": {{"@type": "Organization", "name": "SL Accounting Services PR", "logo": {{"@type": "ImageObject", "url": "{BASE}/assets/logo.png"}}}},
  "url": "{BASE}/blog/{SLUG}/",
  "mainEntityOfPage": "{BASE}/blog/{SLUG}/",
  "inLanguage": "es-PR",
  "datePublished": "2026-07-02",
  "dateModified": "2026-07-02"
}}
</script>
<script type="application/ld+json">
{{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {{"@type": "ListItem", "position": 1, "name": "Inicio", "item": "{BASE}/"}},
    {{"@type": "ListItem", "position": 2, "name": "Blog", "item": "{BASE}/blog/"}},
    {{"@type": "ListItem", "position": 3, "name": "IVU Municipal en SURI 2026", "item": "{BASE}/blog/{SLUG}/"}}
  ]
}}
</script>
<script type="application/ld+json">
{{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
{faq_ld}
  ]
}}
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"></noscript>
<link rel="preload" href="/assets/css/styles.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="/assets/css/styles.css"></noscript>
<style>*,*::before,*::after{{box-sizing:border-box}} html{{scroll-behavior:smooth}} body{{margin:0;font-family:sans-serif;background:#F5F1E8;color:#1a2540}} .site-header{{position:sticky;top:0;z-index:200;background:#fff}} .container{{width:100%;max-width:1200px;margin:0 auto;padding:0 24px}} img{{max-width:100%;height:auto}} .brand-mark img{{display:block}}</style>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-NQFQZD4KT0"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag('js',new Date());gtag('config','G-NQFQZD4KT0',{{page_title:document.title,page_location:window.location.href}});</script>
</head>
<body>
<header class="site">
  <div class="container nav">
    <a href="/" class="brand" aria-label="SL Accounting Services PR">
      <div class="brand-mark"><picture><source srcset="/assets/logo.webp" type="image/webp"><img src="/assets/logo.png" alt="SL monogram" width="80" height="132" loading="eager" fetchpriority="high"></picture></div>
      <div class="brand-name"><span class="nm">SL Accounting</span><span class="sub" data-en="PUERTO RICO">PUERTO RICO</span></div>
    </a>
    <nav class="nav-links" aria-label="Principal">
      <a href="/" data-en="Home">Inicio</a>
      <a href="/servicios/" data-en="Services">Servicios</a>
      <a href="/clientes-atrasados/" data-en="Late filings">Clientes atrasados</a>
      <a href="/nosotros/" data-en="About Us">Nosotros</a>
      <div class="nav-dropdown">
        <button class="nav-drop-toggle" type="button" aria-expanded="false" data-en="Tools">Herramientas</button>
        <div class="nav-dropdown-menu">
          <a href="/herramientas/calculadora-alivio-contributivo-2025/" data-en="2025 Tax Relief Calculator">Calculadora de Alivio Contributivo 2025</a>
          <a href="/herramientas/calendario-contributivo-pr/" data-en="PR Tax Calendar">Calendario Contributivo PR</a>
        </div>
      </div>
      <a href="/blog/" data-en="Blog">Blog</a>
      <a href="/contacto/" data-en="Contact">Contacto</a>
      <button class="lang lang-mob-only" type="button" aria-label="Toggle language" onclick="document.getElementById('langToggle').click()"><span data-l="es" class="on">ES</span><span class="sep">/</span><span data-l="en">EN</span></button>
    </nav>
    <div class="nav-cta">
      <button class="lang" id="langToggle" type="button" aria-label="Toggle language"><span data-l="es" class="on">ES</span><span class="sep">/</span><span data-l="en">EN</span></button>
      <a href="/contacto/" class="btn btn-primary" data-en-html="Review my compliance <span class=&quot;arr&quot;></span>">Revisar mi cumplimiento <span class="arr"></span></a>
      <button class="menu-toggle" aria-label="Menu"><svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.5"><path d="M4 8h16M4 16h16"/></svg></button>
    </div>
  </div>
</header>
<main id="main-content">
<section style="padding:60px 0 48px;background:var(--ivory);border-bottom:1px solid var(--line)">
  <div class="container"><div data-anim>
      <nav class="blog-breadcrumb" aria-label="Breadcrumb"><a href="/">Inicio</a><span>›</span><a href="/blog/">Blog</a><span>›</span><span>IVU</span></nav>
      <p class="blog-lang-switch"><a href="/blog/en/{SLUG}/" hreflang="en" lang="en">Read in English</a></p>
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:18px">
        <span style="font-family:var(--mono);font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold)">IVU · SURI · Comerciantes</span>
        <span style="font-family:var(--mono);font-size:10px;color:var(--muted);opacity:.7">11 min</span>
      </div>
      <h1 style="font-family:var(--serif);font-size:clamp(28px,3.8vw,50px);color:var(--navy);line-height:1.1;margin:0 0 28px;max-width:820px;font-weight:400">Hacienda movió el IVU Municipal a SURI: lo que todo comerciante debe revisar antes del 20 de agosto</h1>
      <div style="height:1px;background:var(--line);margin-bottom:24px"></div>
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
        <div style="display:flex;align-items:center;gap:12px">
          <img src="/assets/images/steven-lopez-diaz.jpg" alt="Steven López Díaz" width="40" height="40" loading="lazy" style="border-radius:50%;object-fit:cover;border:2px solid var(--line)">
          <div><div style="font-size:14px;font-weight:500;color:var(--ink)">Steven López Díaz</div>
          <div style="font-family:var(--mono);font-size:10px;color:var(--muted);letter-spacing:.04em;margin-top:2px">SL Accounting Services PR · Julio 2026</div></div>
        </div>
        <div class="blog-article-tags"><span class="blog-article-tag">IVU</span><span class="blog-article-tag">IVU Municipal</span><span class="blog-article-tag">SURI</span></div>
      </div>
  </div></div>
</section>
<section style="background:var(--paper)"><div class="container"><div class="blog-layout">
      <article class="blog-body" id="blog-content" data-anim>
{ES_BODY}
      </article>
      <aside class="blog-sidebar">
        <nav class="blog-toc" id="blog-toc" aria-label="Tabla de contenidos"><span class="blog-toc-label" data-en="In this article">En este artículo</span><ul id="toc-list"></ul></nav>
        <div class="blog-sidebar-cta">
          <p data-en="Questions about your situation?">¿Tienes dudas sobre tu situación?</p>
          <a href="/contacto/" class="btn btn-gold" data-track-event="cta_click" data-track-section="blog_sidebar" data-track-label="cta_sidebar" data-en-html='Evaluate my case <span class="arr"></span>'>Evaluar mi caso <span class="arr"></span></a>
          <a href="https://wa.me/17879617041?text=Hola%2C%20necesito%20ayuda%20con%20IVU%20Municipal%20en%20SURI." target="_blank" rel="noopener" class="blog-sidebar-wa" data-en="or write via WhatsApp">o escribe por WhatsApp</a>
        </div>
      </aside>
</div></div></section>
<section style="padding:64px 0;background:var(--navy);text-align:center"><div class="container">
    <h2 style="font-family:var(--serif);font-size:clamp(22px,2.8vw,36px);color:#fff;line-height:1.25;margin:0 0 16px;font-weight:400" data-en-html="Do you have questions about your situation?<br><em>Request a free initial evaluation.</em>">¿Tienes dudas sobre tu situación?<br><em>Solicita una evaluación inicial gratuita.</em></h2>
    <p style="font-size:15px;color:rgba(255,255,255,.55);max-width:400px;margin:0 auto 28px;font-weight:300" data-en="No commitment. The first conversation is to understand your case.">Sin compromiso. La primera conversación es para entender tu caso.</p>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      <a href="/contacto/" class="btn btn-gold" data-track-event="cta_click" data-track-section="blog_article" data-track-label="cta_articulo_contacto" data-en-html='Review my compliance <span class="arr"></span>'>Revisar mi cumplimiento <span class="arr"></span></a>
      <a href="https://wa.me/17879617041?text=Hola%2C%20necesito%20ayuda%20con%20IVU%20Municipal%20en%20SURI." target="_blank" rel="noopener" class="btn btn-on-dark" data-track-event="cta_click" data-track-section="blog_article" data-track-label="cta_articulo_whatsapp" data-en-html='Write via WhatsApp <span class="arr"></span>'>Escribir por WhatsApp <span class="arr"></span></a>
    </div>
</div></section>
<section style="padding:56px 0;background:var(--paper)"><div class="container">
    <p style="font-family:var(--mono);font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-bottom:24px" data-en="More articles">Más artículos</p>
    <div class="blog-grid" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">
      <article class="blog-card"><a href="/blog/suri-guia-practica-duenos-negocio-puerto-rico/" class="blog-card-link"><div class="blog-card-meta"><span class="blog-cat">IVU · SURI</span><span class="blog-time">8 min</span></div><h2 class="blog-card-title" style="font-size:17px">SURI Puerto Rico: guía práctica para dueños de negocio</h2><span class="blog-card-cta">Leer artículo <span class="arr"></span></span></a></article>
      <article class="blog-card"><a href="/blog/consecuencias-ivu-atrasado-puerto-rico/" class="blog-card-link"><div class="blog-card-meta"><span class="blog-cat">IVU · Cumplimiento</span><span class="blog-time">6 min</span></div><h2 class="blog-card-title" style="font-size:17px">¿Qué pasa si no radicas el IVU a tiempo en Puerto Rico?</h2><span class="blog-card-cta">Leer artículo <span class="arr"></span></span></a></article>
      <article class="blog-card"><a href="/blog/ivu-4-por-ciento-vs-11-5-puerto-rico/" class="blog-card-link"><div class="blog-card-meta"><span class="blog-cat">IVU · Comerciantes</span><span class="blog-time">7 min</span></div><h2 class="blog-card-title" style="font-size:17px">IVU 4% vs 11.5% en Puerto Rico: cuándo aplica cada tasa</h2><span class="blog-card-cta">Leer artículo <span class="arr"></span></span></a></article>
    </div>
</div></section>
</main>
<footer class="site"><div class="container"><div class="foot-grid">
      <div class="foot-brand"><div class="top"><div class="mark"><picture><source srcset="/assets/logo.webp" type="image/webp"><img src="/assets/logo.png" alt="SL monogram" width="80" height="132" loading="lazy"></picture></div><div class="nm">SL Accounting Services PR</div></div>
        <p data-en="Accounting, tax and compliance services for Puerto Rico — monthly bookkeeping, returns, sales tax, payroll, advisory and agency representation.">Servicios contables, contributivos y de cumplimiento para Puerto Rico — bookkeeping mensual, planillas, IVU, nómina, consultoría y respuestas a agencias.</p></div>
      <div class="foot-col"><h5 data-en="Services">Servicios</h5><ul><li><a href="/servicios/#alcance-bookkeeping-mensual" data-en="Monthly bookkeeping">Bookkeeping mensual</a></li><li><a href="/planillas-puerto-rico/" data-en="Individual & business returns">Planillas individuos y negocios</a></li><li><a href="/servicios/" data-en="Sales tax & compliance">IVU y cumplimiento</a></li><li><a href="/servicios/" data-en="Payroll & quarterly">Nómina y trimestrales</a></li><li><a href="/servicios/">Act 60 / Act 14</a></li><li><a href="/servicios/" data-en="Agency notices">Cartas y agencias</a></li></ul></div>
      <div class="foot-col"><h5 data-en="Firm">Firma</h5><ul><li><a href="/nosotros/" data-en="About Us">Nosotros</a></li><li><a href="/servicios/" data-en="Compliance">Cumplimiento</a></li><li><a href="/clientes-atrasados/" data-en="Late filings">Clientes atrasados</a></li><li><a href="/contacto/" data-en="Contact">Contacto</a></li><li><a href="/privacy/" data-en="Privacy Policy">Política de Privacidad</a></li><li><a href="/terms/" data-en="Terms">Términos</a></li></ul></div>
      <div class="foot-col"><h5 data-en="Contact">Contacto</h5><ul><li class="mono"><a href="mailto:s.lopez@accountingsl.com" style="color:inherit;text-decoration:none">EMAIL · s.lopez@accountingsl.com</a></li><li class="mono"><a href="https://wa.me/17879617041" target="_blank" rel="noopener" style="color:inherit;text-decoration:none">WHATSAPP · +1 (787) 961-7041</a></li><li class="mono" data-en="LOCATION · Puerto Rico">UBICACIÓN · Puerto Rico</li><li class="mono" data-en="HOURS · MON–FRI · 9AM–5PM AST">HORARIO · L–V · 9AM–5PM AST</li></ul></div>
    </div>
    <div class="foot-disclaimer"><p data-en="The information presented on this site is general in nature and does not constitute specific tax, legal, or financial advice.">La información presentada en esta página es de carácter general y no constituye asesoría contributiva, legal o financiera específica.</p></div>
    <div class="foot-bot"><div data-en="© 2026 SL Accounting Services PR · All rights reserved">© 2026 SL Accounting Services PR · Todos los derechos reservados</div><div>Caguas · Puerto Rico</div></div>
</div></footer>
<a href="https://wa.me/17879617041?text=Hola%2C%20necesito%20ayuda%20con%20IVU%20Municipal%20en%20SURI." target="_blank" rel="noopener" class="wa-float" aria-label="WhatsApp" data-track-event="cta_click" data-track-section="float" data-track-label="whatsapp_flotante"><span class="ico"><svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.15-1.7-.85-2-.95-.27-.1-.46-.15-.66.15-.2.3-.76.95-.93 1.15-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.34.46-.51.15-.17.2-.29.3-.49.1-.2.05-.37-.02-.52-.07-.15-.66-1.58-.9-2.17-.24-.58-.49-.5-.66-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.03 1-1.03 2.44 0 1.44 1.06 2.83 1.21 3.03.15.2 2.09 3.18 5.06 4.46.71.3 1.26.48 1.69.62.71.22 1.35.19 1.86.12.57-.08 1.7-.69 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.27-.2-.57-.35z" fill="#fff"/><path d="M20.5 3.5C18.3 1.3 15.3.1 12.1.1 5.5.1.2 5.5.2 12.1c0 2.1.55 4.16 1.6 5.97L0 24l6.1-1.6c1.75.95 3.72 1.45 5.73 1.45h.01c6.59 0 11.97-5.36 11.97-11.95 0-3.2-1.24-6.2-3.31-8.4zm-8.4 18.4h-.01c-1.8 0-3.56-.48-5.1-1.4l-.36-.22-3.79.99 1.01-3.7-.24-.38c-1-1.6-1.54-3.45-1.54-5.34 0-5.55 4.52-10.06 10.07-10.06 2.7 0 5.22 1.05 7.13 2.96 1.9 1.9 2.95 4.43 2.94 7.12 0 5.55-4.52 10.04-10.1 10.04z" fill="#fff"/></svg></span><span class="lbl-long" data-en="Chat on WhatsApp">Escríbenos por WhatsApp</span><span class="lbl-short">WhatsApp</span></a>
<script src="/assets/js/main.js"></script>
</body>
</html>'''

EN_BODY = r'''<p>Starting with the <strong>Monthly IVU Return for July 2026</strong>, the Puerto Rico Department of the Treasury integrates <strong>Municipal IVU</strong> filing and payment in <a href="/blog/suri-guia-practica-duenos-negocio-puerto-rico/">SURI</a> for participating municipalities.</p>
<p>In plain terms: for most municipalities, merchants no longer file a separate municipal return outside SURI. Municipal information is now reported inside the <strong>Monthly IVU Return</strong> in SURI. But be careful: that does not mean the process became automatic or that you can stop reviewing your numbers.</p>
<p>The change can simplify compliance, but it can also create errors if your business does not have locations properly registered, does not separate sales correctly, or assumes that filing the return means everything is paid. If you need support, see our <a href="/contable-en-puerto-rico/">accounting services in Puerto Rico</a> or <a href="/contacto/">request an evaluation</a>.</p>
<div class="blog-callout">
  <span class="blog-callout-label">Bottom line</span>
  <p>Starting July 2026, Municipal IVU for participating municipalities is handled in SURI. The return is filed from the <strong>Sales and Use - State</strong> account, but the municipal payment is made separately from the <strong>Sales and Use - Municipal</strong> account.</p>
</div>
<hr>
<h2>What changed with Municipal IVU in SURI</h2>
<p>Before, many merchants handled the state portion of IVU in SURI and the municipal portion through COFIM or separate municipal processes. With the integration, Treasury receives and processes Municipal IVU information and payments in SURI for <strong>73 participating municipalities</strong>.</p>
<p>The goal is a more uniform process. But the merchant remains responsible for correctly reporting sales, validating locations, and paying the state and municipal IVU that applies.</p>
<hr>
<h2>Important dates</h2>
<table>
<thead><tr><th>Date or period</th><th>What happens</th></tr></thead>
<tbody>
<tr><td><strong>July 1, 2026</strong></td><td>SURI shows separate Sales and Use accounts: one state and one municipal.</td></tr>
<tr><td><strong>July 2026 period</strong></td><td>First period to which Municipal IVU integration in SURI applies for participating municipalities.</td></tr>
<tr><td><strong>August 1, 2026</strong></td><td>The new Monthly IVU Return and municipal account will be available for July 2026 transactions.</td></tr>
<tr><td><strong>August 20, 2026</strong></td><td>General deadline to file and pay the July 2026 Monthly IVU Return. See the <a href="/herramientas/calendario-contributivo-pr/">tax calendar</a>.</td></tr>
</tbody>
</table>
<hr>
<h2>Who this change applies to</h2>
<p>This mainly applies to merchants who:</p>
<ul>
<li>File the <strong>Monthly IVU Return</strong> in SURI.</li>
<li>Have one or more business locations in Puerto Rico.</li>
<li>Collect IVU on sales of goods, taxable services, or admissions.</li>
<li>Have exempt sales that must be reported.</li>
<li>Handle inventory, self-consumption, or inventory use.</li>
<li>Have locations in more than one municipality.</li>
<li>Operate in both participating and non-participating municipalities.</li>
</ul>
<p>It may also affect businesses with internet sales, sales not attributable to a specific location, multilevel businesses, imports for use, and reseller merchants.</p>
<hr>
<h2>Non-participating municipalities: these do not work the same in SURI</h2>
<p>Not all municipalities participate in the consolidated process. Treasury identified these as non-participating:</p>
<ul>
<li><strong>Bayamón</strong></li>
<li><strong>Carolina</strong></li>
<li><strong>Guaynabo</strong></li>
<li><strong>Mayagüez</strong></li>
<li><strong>San Juan</strong></li>
</ul>
<p>If you have a location in one of these municipalities, do not assume SURI resolved everything. That location is reported in SURI for state purposes, but Municipal IVU for that municipality must be handled directly with the municipality under its form, platform, or procedure.</p>
<h3>Simple example</h3>
<p>A merchant has a location in <strong>Ponce</strong> and another in <strong>San Juan</strong>.</p>
<p>The Ponce location enters SURI's consolidated process because Ponce is a participating municipality. The San Juan location is reported on the Monthly IVU Return for state purposes, but San Juan Municipal IVU must be fulfilled directly with San Juan.</p>
<p>This matters because a merchant with multiple locations might think they are fully compliant after filing in SURI, when they still owe the municipal portion for a non-participating municipality.</p>
<hr>
<h2>The two new Sales and Use accounts in SURI</h2>
<p>With this change, the Sales and Use account in SURI splits into two:</p>
<h3>1. Sales and Use - State</h3>
<p>This is the main account. From here the merchant continues most IVU transactions, including:</p>
<ul>
<li>Filing the Monthly IVU Return.</li>
<li>Amending the Monthly IVU Return.</li>
<li>Obtaining copies of filed returns.</li>
<li>Paying state IVU.</li>
<li>Updating the Merchant Registry.</li>
<li>Adding, correcting, or closing locations.</li>
</ul>
<h3>2. Sales and Use - Municipal</h3>
<p>This account is used to reflect and pay the balance for Municipal IVU of participating municipalities.</p>
<p>Key point: this account is <strong>not used to file or amend</strong> the Monthly IVU Return. The return is filed from the state account. Then the municipal balance is paid from the municipal account.</p>
<hr>
<h2>The most common trap: filing is not paying</h2>
<p>This is probably the most dangerous mistake.</p>
<p>A merchant can file the Monthly IVU Return correctly and still owe money if the corresponding payments are not made. Starting July 2026, state IVU and Municipal IVU are paid separately.</p>
<p>After filing, verify:</p>
<ol>
<li>The state balance in <strong>Sales and Use - State</strong>.</li>
<li>The municipal balance in <strong>Sales and Use - Municipal</strong>.</li>
<li>That both payments were made for the correct period.</li>
<li>That you saved filing and payment evidence.</li>
</ol>
<p>If you do not pay Municipal IVU in full, the pending balance will remain in SURI and may accrue interest, surcharges, and penalties. To understand consequences of late filing, read our guide on <a href="/blog/consecuencias-ivu-atrasado-puerto-rico/">late IVU in Puerto Rico</a>.</p>
<div class="blog-callout">
  <span class="blog-callout-label">Review before filing</span>
  <p>Do you have multiple locations or non-participating municipalities? We can review your SURI account, validate locations, and prepare your monthly IVU reconciliation before the deadline.</p>
  <p style="margin-top:16px;margin-bottom:0"><a href="/contacto/" class="btn btn-primary" data-track-event="cta_click" data-track-section="blog_article" data-track-label="cta_ivu_municipal_mid">Review my IVU in SURI <span class="arr"></span></a></p>
</div>
<hr>
<h2>How Municipal IVU is paid now</h2>
<p>Municipal IVU for participating municipalities is paid as a single total debt in SURI. You do not make individual payments per participating municipality.</p>
<p>For example, if the system determines $400 of Municipal IVU for the period, that balance appears in <strong>Sales and Use - Municipal</strong>. The merchant makes one payment for the total, and SURI internally distributes it among participating municipalities.</p>
<p>You also cannot choose for a partial payment to apply to a specific municipality. If you pay partially, SURI applies that payment proportionally among participating municipalities included in the return.</p>
<hr>
<h2>The new Monthly IVU Return</h2>
<p>The new version of the Monthly IVU Return includes additional municipal information. Treasury added three important schedules:</p>
<table>
<thead><tr><th>Schedule</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td><strong>Schedule 7 IVU</strong></td><td>Sales Summary by Municipality.</td></tr>
<tr><td><strong>Schedule 8 IVU</strong></td><td>Inventory Use and Self-Consumption.</td></tr>
<tr><td><strong>Schedule 9 IVU</strong></td><td>Reconciliation of Tangible Personal Property and Exempt Sales at Municipal Level.</td></tr>
</tbody>
</table>
<p>The return is still filed electronically in SURI. The version on Treasury's website is informational; actual filing is done through SURI.</p>
<hr>
<h2>Why your SURI locations matter so much</h2>
<p>SURI will use <strong>Merchant Registry</strong> information to attribute sales to the correct municipality. If a location is incorrectly registered, missing, or has the wrong municipality, Municipal IVU may be misreported.</p>
<p>Before filing July 2026 IVU, review:</p>
<ul>
<li>That all active locations are registered.</li>
<li>That each location's municipality is correct.</li>
<li>That closed locations have been updated.</li>
<li>That new locations are added before filing.</li>
<li>That sales are separated by location when applicable.</li>
</ul>
<p>This is not bureaucracy. If the location is wrong, the municipal report is wrong.</p>
<hr>
<h2>Quick guide: what to review in SURI before filing</h2>
<h3>Before preparing the return</h3>
<ul>
<li>Log into SURI and review <strong>Sales and Use - State</strong>.</li>
<li>Verify the Merchant Registry.</li>
<li>Confirm active locations.</li>
<li>Identify any location in Bayamón, Carolina, Guaynabo, Mayagüez, or San Juan.</li>
<li>Separate taxable sales, exempt sales, and sales to resellers.</li>
<li>Review inventory use or self-consumption.</li>
<li>Check for imports for use.</li>
</ul>
<h3>When preparing the return</h3>
<ul>
<li>Use the new Monthly IVU Return version applicable from July 2026.</li>
<li>Report information by location.</li>
<li>Complete applicable schedules.</li>
<li>If using the <strong>Return Template</strong>, download the latest version from SURI for that period.</li>
<li>Do not use old templates.</li>
</ul>
<h3>After filing</h3>
<ul>
<li>Save the filing confirmation.</li>
<li>Review the state balance.</li>
<li>Review the municipal balance.</li>
<li>Pay state IVU from <strong>Sales and Use - State</strong>.</li>
<li>Pay Municipal IVU from <strong>Sales and Use - Municipal</strong>.</li>
<li>Save evidence of both payments.</li>
<li>Verify whether you still must file or pay directly to a non-participating municipality.</li>
</ul>
<hr>
<h2>Common mistakes that can cost merchants money</h2>
<h3>1. Assuming SURI calculates everything without review</h3>
<p>SURI can group information, but it depends on the merchant having locations properly registered and entering correct data.</p>
<h3>2. Filing the return and forgetting the municipal payment</h3>
<p>Filing does not replace payment. The merchant must pay state and municipal portions separately.</p>
<h3>3. Ignoring non-participating municipalities</h3>
<p>Bayamón, Carolina, Guaynabo, Mayagüez, and San Juan require separate attention for Municipal IVU.</p>
<h3>4. Using an old Return Template</h3>
<p>An old template can cause upload errors or prevent the return from completing correctly.</p>
<h3>5. Not reconciling sales by location</h3>
<p>If you have more than one location, you need a clear reconciliation. Total sales alone are not enough. For applicable rates, see <a href="/blog/ivu-4-por-ciento-vs-11-5-puerto-rico/">IVU 4% vs 11.5%</a>.</p>
<h3>6. Not keeping evidence</h3>
<p>Keep a copy of the filed return and evidence of state and municipal payments. If a difference appears later, those documents are your first line of defense.</p>
<hr>
<h2>Credits, adjustments, and overpayments</h2>
<p>For the state portion, the Monthly IVU Return may continue recognizing certain state credits when the merchant meets applicable requirements.</p>
<p>But for Municipal IVU, Treasury indicated that Act 72-2025 does not grant authority to recognize, approve, or grant credits against that portion of the tax. In simple terms: Municipal IVU determined on the return must be paid as determined.</p>
<p>If there are overpayments in the municipal account, they may apply against municipal balances for periods after July 2026, per SURI operation and applicable procedures.</p>
<p>For periods before July 2026, any claim, adjustment, or benefit related to Municipal IVU is handled directly with the corresponding municipality or under the prior applicable procedure.</p>
<hr>
<h2>Frequently asked questions about Municipal IVU in SURI</h2>
<details class="q" style="border-top:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">Did Municipal IVU disappear?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">No. Municipal IVU still exists. What changed was the process to report and pay it in participating municipalities.</p>
</details>
<details class="q" style="border-top:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">What is the Municipal IVU rate?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">The general municipal rate is <strong>1%</strong>. On ordinary taxable sales, this portion is added to the state IVU portion.</p>
</details>
<details class="q" style="border-top:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">Do I need a separate municipal return with COFIM for participating municipalities?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">For periods from July 2026 onward, no. Municipal information for participating municipalities is reported within the Monthly IVU Return in SURI.</p>
</details>
<details class="q" style="border-top:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">Where do I file the Monthly IVU Return?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">From the <strong>Sales and Use - State</strong> account in SURI.</p>
</details>
<details class="q" style="border-top:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">Where do I pay Municipal IVU?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">From the <strong>Sales and Use - Municipal</strong> account in SURI.</p>
</details>
<details class="q" style="border-top:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">Can I pay by municipality separately?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">Not for participating municipalities. Municipal IVU is paid as a single total debt. SURI handles internal distribution.</p>
</details>
<details class="q" style="border-top:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">What if I have a location in San Juan?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">You report the location in SURI for state purposes, but San Juan Municipal IVU is fulfilled directly with the Municipality of San Juan under its procedure.</p>
</details>
<details class="q" style="border-top:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">Do state credits reduce Municipal IVU?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">No. State credits apply against the state portion. Municipal IVU must be paid as determined on the return.</p>
</details>
<details class="q" style="border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:20px 0">
  <summary style="font-size:16px;font-weight:500;color:var(--ink);cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center">What if I do not pay Municipal IVU in full?<span class="faq-plus">+</span></summary>
  <p style="margin:16px 0 0;font-size:15px;color:var(--muted);line-height:1.7">The pending balance will remain in Sales and Use - Municipal and may accrue interest, surcharges, and penalties. It may also appear on Treasury's Debt Certification.</p>
</details>
<hr>
<h2>Recommendation for merchants</h2>
<p>Do not wait until the 20th to discover a location is incorrectly registered or that you must handle a non-participating municipality separately.</p>
<p>This change can simplify filing, but only if your information is clean. If sales are not separated by location, you have old SURI records, or you operate in more than one municipality, review before filing.</p>
<p>A good monthly reconciliation should connect:</p>
<ul>
<li>POS or billing system sales.</li>
<li>Taxable sales.</li>
<li>Exempt sales.</li>
<li>Sales by location.</li>
<li>State IVU collected.</li>
<li>Municipal IVU.</li>
<li>Payments made in SURI.</li>
<li>Filing and payment evidence.</li>
</ul>
<hr>
<h2>Need help with IVU, SURI, or your Merchant Registry?</h2>
<p>At <strong>SL Accounting Services PR</strong> we can help you review your SURI account, validate locations, prepare monthly IVU reconciliation, and file correctly under the new process.</p>
<p>If you have multiple locations, exempt sales, inventory, imports, or non-participating municipalities, it is better to review before filing. A small SURI error can become debt, penalties, or municipal differences.</p>
<p><strong>Schedule a consultation and we will review your case before the next deadline.</strong> <a href="/contacto/">Request an evaluation</a>.</p>
<hr>
<div class="blog-fuentes">
  <span class="blog-fuentes-label">Verified sources</span>
  <ul>
    <li>· Puerto Rico Department of the Treasury, <strong>Internal Revenue Circular Letter No. 26-13</strong>, Municipal IVU Integration in SURI.</li>
    <li>· Puerto Rico Department of the Treasury, <strong>Monthly IVU Return</strong>, Form SC 2915.</li>
    <li>· Puerto Rico Department of the Treasury, <strong>Internal Revenue Information Bulletin No. 26-02</strong>.</li>
    <li>· Puerto Rico Department of the Treasury, <strong>Administrative Determination No. 14-25</strong>.</li>
  </ul>
</div>'''

FAQ_EN = [
    ("Did Municipal IVU disappear?", "No. Municipal IVU still exists. What changed was the process to report and pay it in participating municipalities."),
    ("What is the Municipal IVU rate?", "The general municipal rate is 1%. On ordinary taxable sales, this portion is added to the state IVU portion."),
    ("Do I need a separate municipal return with COFIM for participating municipalities?", "For periods from July 2026 onward, no. Municipal information for participating municipalities is reported within the Monthly IVU Return in SURI."),
    ("Where do I file the Monthly IVU Return?", "From the Sales and Use - State account in SURI."),
    ("Where do I pay Municipal IVU?", "From the Sales and Use - Municipal account in SURI."),
    ("Can I pay by municipality separately?", "Not for participating municipalities. Municipal IVU is paid as a single total debt. SURI handles internal distribution."),
    ("What if I have a location in San Juan?", "You report the location in SURI for state purposes, but San Juan Municipal IVU is fulfilled directly with the Municipality of San Juan under its procedure."),
    ("Do state credits reduce Municipal IVU?", "No. State credits apply against the state portion. Municipal IVU must be paid as determined on the return."),
    ("What if I do not pay Municipal IVU in full?", "The pending balance will remain in Sales and Use - Municipal and may accrue interest, surcharges, and penalties. It may also appear on Treasury's Debt Certification."),
]

def render_en():
    faq_ld = faq_json_ld(FAQ_EN)
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Municipal IVU in SURI 2026: Guide for Merchants in Puerto Rico | SL Accounting</title>
<meta name="description" content="Starting July 2026, Municipal IVU for participating municipalities is filed and paid in SURI. Learn what changed, who should be careful, and how to avoid costly mistakes.">
<link rel="canonical" href="{BASE}/blog/en/{SLUG}/">
<link rel="alternate" hreflang="es-PR" href="{BASE}/blog/{SLUG}/" />
<link rel="alternate" hreflang="en" href="{BASE}/blog/en/{SLUG}/" />
<link rel="alternate" hreflang="x-default" href="{BASE}/blog/{SLUG}/" />
<meta property="og:title" content="Municipal IVU in SURI 2026: Guide for Merchants in Puerto Rico | SL Accounting">
<meta property="og:description" content="Starting July 2026, Municipal IVU for participating municipalities is filed and paid in SURI. Learn what changed, who should be careful, and how to avoid costly mistakes.">
<meta property="og:type" content="article">
<meta property="og:locale" content="en_US">
<meta property="og:url" content="{BASE}/blog/en/{SLUG}/">
<meta property="og:image" content="{BASE}/assets/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{BASE}/assets/og-image.png">
<link rel="icon" type="image/svg+xml" href="/assets/favicon-sl.svg">
<link rel="icon" type="image/png" href="/assets/favicon-v2.png?v=2" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/favicon-v2.png?v=2">
<script type="application/ld+json">
{{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Treasury Moved Municipal IVU to SURI: What Every Merchant Should Review Before August 20",
  "description": "Starting July 2026, Municipal IVU for participating municipalities is filed and paid in SURI. Learn what changed, who should be careful, and how to avoid costly mistakes.",
  "author": {{"@type": "Person", "name": "Steven López Díaz", "url": "{BASE}/nosotros/"}},
  "publisher": {{"@type": "Organization", "name": "SL Accounting Services PR", "logo": {{"@type": "ImageObject", "url": "{BASE}/assets/logo.png"}}}},
  "url": "{BASE}/blog/en/{SLUG}/",
  "mainEntityOfPage": "{BASE}/blog/en/{SLUG}/",
  "inLanguage": "en-US",
  "datePublished": "2026-07-02",
  "dateModified": "2026-07-02"
}}
</script>
<script type="application/ld+json">
{{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {{"@type": "ListItem", "position": 1, "name": "Home", "item": "{BASE}/"}},
    {{"@type": "ListItem", "position": 2, "name": "Blog", "item": "{BASE}/blog/en/"}},
    {{"@type": "ListItem", "position": 3, "name": "Municipal IVU in SURI 2026", "item": "{BASE}/blog/en/{SLUG}/"}}
  ]
}}
</script>
<script type="application/ld+json">
{{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
{faq_ld}
  ]
}}
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"></noscript>
<link rel="preload" href="/assets/css/styles.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="/assets/css/styles.css"></noscript>
<style>*,*::before,*::after{{box-sizing:border-box}} html{{scroll-behavior:smooth}} body{{margin:0;font-family:sans-serif;background:#F5F1E8;color:#1a2540}} .container{{width:100%;max-width:1200px;margin:0 auto;padding:0 24px}} img{{max-width:100%;height:auto}}</style>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-NQFQZD4KT0"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag('js',new Date());gtag('config','G-NQFQZD4KT0',{{page_title:document.title,page_location:window.location.href}});</script>
</head>
<body>
<header class="site"><div class="container nav">
    <a href="/" class="brand" aria-label="SL Accounting Services PR"><div class="brand-mark"><picture><source srcset="/assets/logo.webp" type="image/webp"><img src="/assets/logo.png" alt="SL monogram" width="80" height="132" loading="eager" fetchpriority="high"></picture></div><div class="brand-name"><span class="nm">SL Accounting</span><span class="sub">PUERTO RICO</span></div></a>
    <nav class="nav-links" aria-label="Main"><a href="/">Home</a><a href="/servicios/">Services</a><a href="/clientes-atrasados/">Late filings</a><a href="/nosotros/">About Us</a>
      <div class="nav-dropdown"><button class="nav-drop-toggle" type="button" aria-expanded="false">Tools</button><div class="nav-dropdown-menu"><a href="/herramientas/calculadora-alivio-contributivo-2025/">2025 Tax Relief Calculator</a><a href="/herramientas/calendario-contributivo-pr/">PR Tax Calendar</a></div></div>
      <a href="/blog/en/">Blog</a><a href="/contacto/">Contact</a>
      <button class="lang lang-mob-only" type="button" aria-label="Toggle language" onclick="document.getElementById('langToggle').click()"><span data-l="es">ES</span><span class="sep">/</span><span data-l="en" class="on">EN</span></button>
    </nav>
    <div class="nav-cta"><button class="lang" id="langToggle" type="button" aria-label="Toggle language"><span data-l="es">ES</span><span class="sep">/</span><span data-l="en" class="on">EN</span></button><a href="/contacto/" class="btn btn-primary">Review my compliance <span class="arr"></span></a><button class="menu-toggle" aria-label="Menu"><svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.5"><path d="M4 8h16M4 16h16"/></svg></button></div>
</div></header>
<main id="main-content">
<section style="padding:60px 0 48px;background:var(--ivory);border-bottom:1px solid var(--line)"><div class="container"><div data-anim>
      <nav class="blog-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span><a href="/blog/en/">Blog</a><span>›</span><span>IVU</span></nav>
      <p class="blog-lang-switch"><a href="/blog/{SLUG}/" hreflang="es-PR" lang="es">Leer en español</a></p>
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:18px"><span style="font-family:var(--mono);font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold)">IVU · SURI · Merchants</span><span style="font-family:var(--mono);font-size:10px;color:var(--muted);opacity:.7">11 min</span></div>
      <h1 style="font-family:var(--serif);font-size:clamp(28px,3.8vw,50px);color:var(--navy);line-height:1.1;margin:0 0 28px;max-width:820px;font-weight:400">Treasury Moved Municipal IVU to SURI: What Every Merchant Should Review Before August 20</h1>
      <div style="height:1px;background:var(--line);margin-bottom:24px"></div>
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
        <div style="display:flex;align-items:center;gap:12px"><img src="/assets/images/steven-lopez-diaz.jpg" alt="Steven López Díaz" width="40" height="40" loading="lazy" style="border-radius:50%;object-fit:cover;border:2px solid var(--line)"><div><div style="font-size:14px;font-weight:500;color:var(--ink)">Steven López Díaz</div><div style="font-family:var(--mono);font-size:10px;color:var(--muted);letter-spacing:.04em;margin-top:2px">SL Accounting Services PR · July 2026</div></div></div>
        <div class="blog-article-tags"><span class="blog-article-tag">IVU</span><span class="blog-article-tag">Municipal IVU</span><span class="blog-article-tag">SURI</span></div>
      </div>
</div></div></section>
<section style="background:var(--paper)"><div class="container"><div class="blog-layout">
      <article class="blog-body" id="blog-content" data-anim>
{EN_BODY}
      </article>
      <aside class="blog-sidebar">
        <nav class="blog-toc" id="blog-toc" aria-label="Table of contents"><span class="blog-toc-label">In this article</span><ul id="toc-list"></ul></nav>
        <div class="blog-sidebar-cta"><p>Questions about your situation?</p><a href="/contacto/" class="btn btn-gold">Evaluate my case <span class="arr"></span></a><a href="https://wa.me/17879617041?text=Hello%2C%20I%20need%20help%20with%20Municipal%20IVU%20in%20SURI." target="_blank" rel="noopener" class="blog-sidebar-wa">or write via WhatsApp</a></div>
      </aside>
</div></div></section>
<section style="padding:64px 0;background:var(--navy);text-align:center"><div class="container">
    <h2 style="font-family:var(--serif);font-size:clamp(22px,2.8vw,36px);color:#fff;line-height:1.25;margin:0 0 16px;font-weight:400">Do you have questions about your situation?<br><em>Request a free initial evaluation.</em></h2>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><a href="/contacto/" class="btn btn-gold">Review my compliance <span class="arr"></span></a><a href="https://wa.me/17879617041?text=Hello%2C%20I%20need%20help%20with%20Municipal%20IVU%20in%20SURI." target="_blank" rel="noopener" class="btn btn-on-dark">Write via WhatsApp <span class="arr"></span></a></div>
</div></section>
<section style="padding:56px 0;background:var(--paper)"><div class="container">
    <p style="font-family:var(--mono);font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-bottom:24px">More articles</p>
    <div class="blog-grid" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">
      <article class="blog-card"><a href="/blog/en/suri-guia-practica-duenos-negocio-puerto-rico/" class="blog-card-link"><div class="blog-card-meta"><span class="blog-cat">IVU · SURI</span><span class="blog-time">8 min</span></div><h2 class="blog-card-title" style="font-size:17px">SURI Puerto Rico: Practical Guide for Business Owners</h2><span class="blog-card-cta">Read article <span class="arr"></span></span></a></article>
      <article class="blog-card"><a href="/blog/en/consecuencias-ivu-atrasado-puerto-rico/" class="blog-card-link"><div class="blog-card-meta"><span class="blog-cat">IVU · Compliance</span><span class="blog-time">6 min</span></div><h2 class="blog-card-title" style="font-size:17px">What Happens If You Don't File IVU on Time in Puerto Rico?</h2><span class="blog-card-cta">Read article <span class="arr"></span></span></a></article>
      <article class="blog-card"><a href="/blog/en/ivu-4-por-ciento-vs-11-5-puerto-rico/" class="blog-card-link"><div class="blog-card-meta"><span class="blog-cat">IVU · Merchants</span><span class="blog-time">7 min</span></div><h2 class="blog-card-title" style="font-size:17px">IVU 4% vs 11.5% in Puerto Rico: When Each Rate Applies</h2><span class="blog-card-cta">Read article <span class="arr"></span></span></a></article>
    </div>
</div></section>
</main>
<footer class="site"><div class="container"><div class="foot-bot"><div>© 2026 SL Accounting Services PR · All rights reserved</div><div>Caguas · Puerto Rico</div></div></div></footer>
<a href="https://wa.me/17879617041?text=Hello%2C%20I%20need%20help%20with%20Municipal%20IVU%20in%20SURI." target="_blank" rel="noopener" class="wa-float" aria-label="WhatsApp"><span class="lbl-short">WhatsApp</span></a>
<script src="/assets/js/main.js"></script>
</body>
</html>'''

if __name__ == "__main__":
    es_out = ROOT / "blog" / SLUG / "index.html"
    en_out = ROOT / "blog" / "en" / SLUG / "index.html"
    es_out.parent.mkdir(parents=True, exist_ok=True)
    en_out.parent.mkdir(parents=True, exist_ok=True)
    es_out.write_text(render_es(), encoding="utf-8")
    en_out.write_text(render_en(), encoding="utf-8")
    print(f"Wrote {es_out}")
    print(f"Wrote {en_out}")
