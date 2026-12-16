#!/usr/bin/env node
'use strict';

const { createHash } = require('node:crypto');
const { main } = require('./responsive-audit.cjs');

function observe(page) {
  const hashes = new Map();
  page.on('response', res => {
    if (res.request().resourceType() === 'image' && res.ok()) {
      hashes.set(res.url(), res.body().then(body => createHash('sha256').update(body).digest('hex')).catch(() => null));
    }
  });
  return async placements => Promise.all(placements.map(async ({ url, ...info }) => {
    const source = new URL(url);
    const key = await hashes.get(url) || createHash('sha256').update(url).digest('hex');
    const file = ['http:', 'https:'].includes(source.protocol) ? source.pathname : source.protocol;
    return { ...info, file, key };
  }));
}

function inspect() {
  const root = document.querySelector('main,[role="main"]') || document.body;
  const placements = [];
  function add(el, src, type) {
    if (!src) return;
    const url = new URL(src, document.baseURI);
    url.hash = '';
    placements.push({ url: url.href, type, element: el.localName,
      label: (el.alt || el.getAttribute('aria-label') || el.id || '').slice(0, 100) });
  }
  for (const el of [root, ...root.querySelectorAll('*')]) {
    if (!el.getClientRects().length || getComputedStyle(el).visibility !== 'visible') continue;
    if (el.localName === 'img') add(el, el.currentSrc || el.getAttribute('src'), 'image');
    const bg = getComputedStyle(el).backgroundImage;
    for (const match of bg.matchAll(/url\("([^"]+)"\)/g)) add(el, match[1], 'background');
  }
  return placements;
}

function summarize(pages) {
  const groups = new Map();
  for (const page of pages) {
    for (const { key, ...placement } of page.images || []) {
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push({ route: page.route, ...placement });
    }
    page.imageCount = page.images?.length ?? null;
    delete page.images;
  }
  return [...groups.values()].filter(group => group.length > 1)
    .map(placements => ({ count: placements.length, placements }));
}

main({ defaultSizes: '1440x900', observe, inspect, summarize });
