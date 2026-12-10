'use strict';
const assert = require('node:assert/strict');
const {test} = require('node:test');
const {serialize,isExportable} = require('../assets/js/tax-calendar-ics.js');

const event = {id:'ivu-2027-3-20', sourceStatus:'confirmed', dueDate:new Date(2027,2,23),
  title:'Radicación mensual: áéíóú, IVU; ruta \\ SURI ' + 'obligación '.repeat(12),
  agency:'Hacienda PR',dueRuleText:'Cotejar con la agencia.\r\nEsta fecha es informativa.'};

test('ICS preserves the already-computed local date and folds UTF-8 at 75 octets', () => {
  const file = serialize([event], new Date('2026-12-10T12:00:00Z'));
  assert.ok(file.startsWith('BEGIN:VCALENDAR\r\n'));
  assert.match(file,/DTSTART;VALUE=DATE:20270323\r\n/);
  assert.match(file,/DTSTAMP:20261210T120000Z\r\n/);
  assert.match(file,/TRANSP:TRANSPARENT\r\n/);
  assert.ok(file.split('\r\n').every(s => Buffer.byteLength(s) <= 75));
  const raw = file.replace(/\r\n /g,'');
  assert.ok(raw.includes('áéíóú\\, IVU\\; ruta \\\\ SURI'));
  assert.match(raw,/Cotejar con la agencia\.\\nEsta fecha es informativa\./);
});

test('export excludes approximate or unconfirmed deadlines', () => {
  const events=[event,{...event, id:'approximate',isApproximate:true},{...event,id:'review',requiresReview:true},
    {...event,id:'unconfirmed',sourceStatus:'pending'}];
  assert.deepEqual(events.map(isExportable),[true,false,false,false]);
  assert.equal((serialize(events).match(/BEGIN:VEVENT/g) || []).length,1);
});
