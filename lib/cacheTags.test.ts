import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cityTag, cityTagFromPath } from './cacheTags';

test('kodlu, NFD ve büyük harfli şehir aynı etikete düşer', () => {
  const ar = 'أضنة';
  assert.equal(cityTag('ar', encodeURIComponent(ar.normalize('NFD'))), cityTag('ar', ar.normalize('NFC')));
  assert.match(cityTag('ar', ar), /^[\x20-\x7e]+$/);
  assert.equal(cityTag('tr', 'Bursa'), 'city:tr:bursa');
  assert.doesNotThrow(() => cityTag('tr', '%E0%A4%A'));
});

test('yalnız yer ve liste yolları şehir etiketi verir', () => {
  assert.equal(cityTagFromPath('/tr/bursa/ulu-cami'), 'city:tr:bursa');
  assert.equal(cityTagFromPath('/en/bursa/explore-mosques'), 'city:en:bursa');
  for (const p of ['/tr', '/sitemap.xml', '/legal/tr/about', '/tr/bursa']) assert.equal(cityTagFromPath(p), null);
});
