import assert from 'node:assert/strict';
import test from 'node:test';
import { TURKIYE_ILCELER, TURKIYE_ILLER } from '../vendor/kitabe-web-src/data/turkiyeIllerIlceler';
import { localizeCityName, withLocalPlaceNames } from './cityNames';
import { localizeDistrictName } from './districtNames';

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
  assert.equal(withLocalPlaceNames(null), null);
  assert.deepEqual(withLocalPlaceNames({ city: 'Konya' }), { city: 'Konya' });
});

test('yerin yalnız Türkçe kalmış dilleri düzelir', () => {
  assert.deepEqual(withLocalPlaceNames({ id: 1, city: { tr: 'Konya', en: 'Konya', ru: 'Konya', ar: 'قونيه' } }), {
    id: 1,
    city: { tr: 'Konya', en: 'Konya', ru: 'Конья', ar: 'قونيه' },
  });
});

test('ilçe adı da düzelir, tablo tek alfabeli', () => {
  assert.deepEqual(withLocalPlaceNames({ district: { tr: 'Üsküdar', en: 'Üsküdar', ru: 'Üsküdar', ar: 'Üsküdar' } }), {
    district: { tr: 'Üsküdar', en: 'Üsküdar', ru: 'Ускюдар', ar: 'أوسكودار' },
  });
  for (const ilceler of Object.values(TURKIYE_ILCELER)) {
    for (const ilce of ilceler) {
      const ru = localizeDistrictName(ilce, 'ru');
      if (ru === ilce) continue; // sitede yeri olmayan ilçe
      assert.match(ru, /^[А-Яа-яЁё -]+$/, ilce);
      assert.match(localizeDistrictName(ilce, 'ar'), /^[\u0600-\u06ff\d ]+$/, ilce);
      assert.equal(localizeDistrictName(ilce, 'en'), ilce);
    }
  }
});
