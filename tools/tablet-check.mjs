// Opens index.html on an emulated Android tablet (upright and sideways),
// taps the middle of the screen, saves screenshots to test-shots/,
// and prints page errors and horizontal overflow. Used by /test.
import { createRequire } from 'node:module';
import { existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

const page = resolve('index.html');
if (!existsSync(page)) {
  console.log('No index.html yet: there is no game to test.');
  process.exit(1);
}
mkdirSync('test-shots', { recursive: true });

const browser = await chromium.launch();
let problems = 0;
for (const name of ['Galaxy Tab S9', 'Galaxy Tab S9 landscape']) {
  const context = await browser.newContext({ ...devices[name] });
  const tab = await context.newPage();
  const errors = [];
  tab.on('pageerror', (e) => errors.push(e.message));
  tab.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await tab.goto(pathToFileURL(page).href);
  await tab.waitForTimeout(800);
  const file = `test-shots/${name.replace(/\s+/g, '-').toLowerCase()}.png`;
  await tab.screenshot({ path: file });
  const vp = tab.viewportSize();
  await tab.touchscreen.tap(vp.width / 2, vp.height / 2);
  await tab.waitForTimeout(300);
  const overflow = await tab.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  console.log(`\n${name} (${vp.width}x${vp.height}): ${file}`);
  if (overflow) { console.log('  Problem: the page scrolls sideways.'); problems++; }
  for (const e of errors) { console.log(`  Error: ${e}`); problems++; }
  if (!overflow && errors.length === 0) console.log('  No errors found.');
  await context.close();
}
await browser.close();
process.exit(problems ? 2 : 0);
