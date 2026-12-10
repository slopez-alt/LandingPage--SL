/* All-day deadline export. Uses dates computed by the existing tax calendar. */
(function(root){
  'use strict';
  const encoder = new TextEncoder();
  const dateKey = value => String(value.getFullYear()).padStart(4, '0') +
    String(value.getMonth()+1).padStart(2, '0') + String(value.getDate()).padStart(2, '0');
  const safeText = value => String(value).replace(/\\/g,'\\\\').replace(/\r\n|\r|\n/g,'\\n')
    .replace(/,/g,'\\,').replace(/;/g,'\\;');
  function fold(value) {
    let output = '', count = 0;
    for (const char of value) {
      const bytes = encoder.encode(char).length;
      if (count + bytes > 75) {
        output += '\r\n ';
        count = 1;
      }
      output += char;
      count += bytes;
    }
    return output;
  }
  function isExportable(event) {
    return event.sourceStatus === 'confirmed' && !event.requiresReview && !event.isApproximate &&
      event.dueDate instanceof Date && Number.isFinite(event.dueDate.getTime());
  }
  function serialize(events, generatedAt = new Date()) {
    const stamp = generatedAt.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
    const lines = [
      'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SL Accounting Services PR//Tax Calendar//ES',
      'CALSCALE:GREGORIAN','METHOD:PUBLISH'
    ];
    events.filter(isExportable).forEach(event => {
      const date = dateKey(event.dueDate);
      lines.push('BEGIN:VEVENT', 'UID:' + encodeURIComponent(event.id) + '@accountingsl.com',
        'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + date,
        'SUMMARY:' + safeText(event.title + ' (' + event.agency + ')'),
        'DESCRIPTION:' + safeText(event.dueRuleText + '\nCalendario contributivo de SL Accounting Services PR.'),
        'URL:https://accountingsl.com/herramientas/calendario-contributivo-pr/',
        'TRANSP:TRANSPARENT','END:VEVENT');
    });
    return lines.concat('END:VCALENDAR').map(fold).join('\r\n') + '\r\n';
  }
  function download(events, filename) {
    if (!events.some(isExportable)) return;
    const url = URL.createObjectURL(new Blob([serialize(events)], {type:'text/calendar;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    // Safari can begin a download asynchronously after the click.
    setTimeout(function(){ URL.revokeObjectURL(url); },30000);
  }
  const api = Object.freeze({ serialize, isExportable, download });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SL_TAX_CALENDAR_ICS = api;
})(globalThis);
