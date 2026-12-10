'use strict';
// Exercise the shared visual foundations without sending form data or third-party events.
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');
const origin = process.env.SL_ORIGIN || 'http://127.0.0.1:4185';
const before = process.env.SL_DESIGN_BASELINE === '1';
const screenshots = process.env.SL_SCREENSHOTS;
const calendar = '/herramientas/calendario-contributivo-pr/';
const routes = [
  ['inicio', '/'], ['calendario', calendar], ['servicios', '/servicios/'],
  ['planillas', '/planillas-puerto-rico/'], ['contacto', '/contacto/'],
];

(async () => {
  const opts = { args: ['--no-sandbox'] };
  if (process.env.SL_CHROMIUM) opts.executablePath = process.env.SL_CHROMIUM;
  const browser = await chromium.launch(opts);
  try {
    for (const width of [390, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: 'reduce', timezoneId: 'America/Puerto_Rico' });
      await page.clock.install({time: new Date('2027-07-07T15:00:00Z')});
      await page.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
      for (const [name, route] of routes) {
        const result = await page.goto(origin + route, { waitUntil: 'load' });
        assert.equal(result.status(), 200, route);
        await page.evaluate(() => document.fonts.ready);
        const container = await page.locator('header .container').evaluate(node => ({
          gutter: parseFloat(getComputedStyle(node).paddingLeft),
          overflow: document.documentElement.scrollWidth > innerWidth,
        }));
        assert.ok(container.gutter >= 16 && container.gutter <= 32, route);
        assert.equal(container.overflow, false, route);
        if (route === calendar) {
          assert.equal(await page.locator('.calendar-intro svg, .calendar-metric-featured svg').count(), before ? 2 : 0);
          assert.equal(await page.locator('#calendarPrevMonth svg, #calendarNextMonth svg').count(), 2);
          assert.equal(await page.locator('#calendarMonthGrid').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), 7);
          if (!before) {
            const cell = page.locator('#calendarMonthGrid [data-calendar-day]').first();
            await cell.focus();
            const ring = await cell.evaluate(n => ({ outline:getComputedStyle(n).outlineOffset, shadow:getComputedStyle(n).boxShadow }));
            assert.equal(ring.outline, '-4px');
            assert.match(ring.shadow, /inset/);
            await page.locator('header .brand').focus();
            await page.keyboard.press('Shift+Tab');
          }
        }

        if (screenshots && ['inicio', 'calendario'].includes(name)) {
          await page.screenshot({path: path.join(screenshots, `${before ? 'antes' : 'despues'}-${name}-${width}.png`)});
        }

        // Use the keyboard rather than setting the focus pseudo-class directly.
        await page.keyboard.press('Tab');
        const style = await page.evaluate(() => {
          const elem = document.activeElement;
          const css = getComputedStyle(elem);
          return { visible: elem.matches(':focus-visible'), outline: css.outlineWidth, style: css.outlineStyle };
        });
        assert.equal(style.visible, true, route);
        if (!before) {
          assert.ok(parseFloat(style.outline) >= 2, route);
          assert.equal(style.style, 'solid', route);
        }
        console.log(`${width}px ${route}: layout y enfoque revisados`);
      }

      if (!before) {
        await page.goto(origin + '/', { waitUntil: 'load' });
        const cta = page.locator('main .btn-gold').first();
        assert.equal(await cta.evaluate(node => getComputedStyle(node, '::after').content), 'none');
        assert.equal(await cta.locator('.arr').isVisible(), false);
        assert.equal(await cta.isVisible(), true);
        await page.emulateMedia({ forcedColors: 'active' });
        await page.keyboard.press('Tab');
        assert.equal(await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle), 'solid');
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => {console.error(error); process.exitCode = 1;});
