#!/usr/bin/env node
'use strict';

const { createRequire } = require('node:module');
const path = require('node:path');

const sizes = '320x568,375x667,390x844,430x932,768x1024,1024x768,1280x800,1440x900,1920x1080,568x320,667x375,844x390';

function parseSizes(input) {
  return [...new Set(input.split(','))].map(size => {
    if (!/^\d{2,4}x\d{2,4}$/.test(size)) throw Error('Use SIZES=390x844,1440x900');
    const [width, height] = size.split('x').map(Number);
    if (Math.min(width, height) < 100 || Math.max(width, height) > 4096)
      throw Error('Each viewport dimension must be between 100 and 4096');
    return { width, height };
  });
}

function localPages(base, routes) {
  const root = new URL(base);
  function allowed(url) {
    return url.protocol === 'http:' && ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname)
      && url.origin === root.origin && !url.username && !url.password;
  }
  if (!allowed(root)) throw Error('Use a trusted loopback HTTP server without credentials');
  const urls = (routes.length ? routes : [root.href]).map(route => new URL(route, root));
  if (!urls.every(allowed)) throw Error('All routes must share the local server origin');
  return { allowed, urls: [...new Set(urls.map(url => url.href))] };
}

async function settle(page) {
  await page.evaluate(async () => {
    const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
    const wait = promise => Promise.race([promise, pause(3000)]);
    await wait(document.fonts.ready);
    for (let i = 0; i < 80; i++) {
      window.scrollTo({ top: i * innerHeight * 0.85, behavior: 'instant' });
      await pause(45);
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 1) break;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    await wait(Promise.all([...document.images].map(img => img.decode().catch(() => {}))));
    await pause(180);
  });
}

function inspectLayout() {
  const root = document.documentElement;
  const visible = el => el.getClientRects().length && getComputedStyle(el).visibility === 'visible'
    && !el.closest('[inert],[aria-hidden="true"],[hidden]');
  const issues = [];
  if (root.scrollWidth > root.clientWidth + 1)
    issues.push({ type: 'horizontal overflow', pixels: root.scrollWidth - root.clientWidth });
  for (const img of document.images) {
    if (visible(img) && (!img.complete || !img.naturalWidth))
      issues.push({ type: 'unavailable image', alt: img.alt.slice(0, 100) });
  }
  const controls = document.querySelectorAll('a[href],button,select,input,textarea,[role="button"],[tabindex="0"]');
  for (const el of controls) {
    const rect = el.getBoundingClientRect();
    if (!visible(el) || rect.width <= 1 || rect.height <= 1) continue;
    if (rect.left < -1 || rect.right > root.clientWidth + 1)
      issues.push({ type: 'control outside viewport', element: el.localName,
        label: (el.getAttribute('aria-label') || el.textContent || el.id).trim().slice(0, 80) });
  }
  return issues;
}

async function run({ defaultSizes = sizes, observe, inspect = inspectLayout, summarize } = {}) {
  const [base, ...routes] = process.argv.slice(2);
  if (!base || base === '--help') {
    console.log('Usage: node ' + path.basename(process.argv[1]) + ' http://127.0.0.1:3000/ / /about /shop');
    console.log('SIZES=' + defaultSizes + '   CHROMIUM_PATH=<optional executable>');
    if (!base) process.exitCode = 2;
    return;
  }
  const { urls, allowed } = localPages(base, routes);
  const viewports = parseSizes(process.env.SIZES || defaultSizes);
  const { chromium } = createRequire(path.resolve('package.json'))('playwright');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  const reports = [];
  try {
    for (const viewport of viewports) {
      const pages = [];
      for (const url of urls) {
        const page = await browser.newPage({ viewport, reducedMotion: 'reduce', serviceWorkers: 'block' });
        const issues = [];
        const record = { route: new URL(url).pathname, issues };
        pages.push(record);
        page.on('pageerror', err => issues.push({ type: 'page error', message: err.message.slice(0, 160) }));
        page.on('response', res => {
          if (res.status() >= 400) issues.push({ type: 'HTTP error', status: res.status(), resource: res.request().resourceType() });
        });
        try {
          const state = observe?.(page);
          await page.route('**/*', async route => {
            const req = route.request();
            if (!req.isNavigationRequest()) return route.continue();
            if (!allowed(new URL(req.url()))) return route.abort();
            const res = await route.fetch({ maxRedirects: 0, timeout: 12000 });
            const location = res.headers().location;
            if (location && !allowed(new URL(location, req.url()))) return route.abort();
            return route.fulfill({ response: res });
          });
          await page.goto(url, { waitUntil: 'load', timeout: 20000 });
          await settle(page);
          if (!allowed(new URL(page.url()))) throw Error('Unexpected destination');
          const result = await page.evaluate(inspect);
          if (state) record.images = await state(result);
          else issues.push(...result);
        } catch (error) {
          issues.push({ type: 'incomplete scan', message: error.message.split('\n')[0] });
          process.exitCode = 2;
        } finally {
          await page.close();
        }
      }
      const findings = summarize ? summarize(pages) : [];
      if (findings.length || pages.some(p => p.issues.length)) process.exitCode ||= 1;
      reports.push({ viewport, pages, ...(summarize && { repeatedImages: findings }) });
    }
  } finally {
    await browser.close();
  }
  console.log(JSON.stringify(reports, null, 2));
}

function main(options) {
  run(options).catch(err => {
    console.error(err.message);
    process.exitCode = 2;
  });
}
module.exports = { main };
if (require.main === module) main();
