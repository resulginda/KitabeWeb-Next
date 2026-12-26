import assert from 'node:assert/strict';
import test from 'node:test';
import { TURKIYE_ILLER } from '../vendor/kitabe-web-src/data/turkiyeIllerIlceler';
import { localizeCityName, withCityNames } from './cityNames';

test('81 ilin hepsinin Rusça ve Arapça adı var, alfabesi karışık değil', () => {
  assert.equal(TURKIYE_ILLER.length, 81);
  for (const il of TURKIYE_ILLER) {
    assert.match(localizeCityName(il, 'ru'), /^[А-Яа-яЁё]+$/, il);
    assert.match(localizeCityName(il, 'ar'), /^[\u0621-\u064a ]+$/, il);
    assert.equal(localizeCityName(il, 'tr'), il);
    assert.equal(localizeCityName(il, 'en'), il);
  }
});

test('çevrilmiş ad, bilinmeyen ad ve boş yer olduğu gibi kalır', () => {
  assert.equal(localizeCityName('أنقرة', 'ar'), 'أنقرة');
  assert.equal(localizeCityName('constructor', 'ru'), 'constructor');
  assert.equal(withCityNames(null), null);
  assert.deepEqual(withCityNames({ city: 'Konya' }), { city: 'Konya' });
});

test('yerin yalnız Türkçe kalmış dilleri düzelir', () => {
  assert.deepEqual(withCityNames({ id: 1, city: { tr: 'Konya', en: 'Konya', ru: 'Konya', ar: 'قونيه' } }), {
    id: 1,
    city: { tr: 'Konya', en: 'Konya', ru: 'Конья', ar: 'قونيه' },
  });
});
