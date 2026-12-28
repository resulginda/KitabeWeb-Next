import test from 'node:test';
import assert from 'node:assert/strict';
import { matchesSearch, searchFold } from './searchFold';

const finds = (name: string, query: string) => {
  const folded = searchFold(name);
  return matchesSearch(folded, folded.replace(/ /g, ''), searchFold(query));
};

test('aksan, bitişik yazım, kesme işareti ve kelime sırası fark etmez', () => {
  assert.equal(searchFold('İSHAK PAŞA'), 'ishak pasa');
  assert.ok(finds('Topkapı Sarayı', 'TOPKAPI SARAYI'));
  assert.ok(finds('Göbeklitepe', 'gobekli tepe'));
  assert.ok(finds('Gobekli Tepe', 'göbeklitepe'));
  assert.ok(finds("Maiden's Tower", 'maidens tower'));
  assert.ok(finds("Maiden's Tower", 'tower maiden’s'));
  assert.ok(finds('Гёбекли-тепе', 'гебекли тепе'));
  assert.ok(finds('Мечеть Айя-София', 'айя софия'));
  assert.ok(finds('جامع آيا صوفيا', 'ايا صوفيا'));
  assert.ok(finds('مدينة أفسس القديمة', 'افسس'));
});

test('ilgisiz ya da harfsiz arama bulmaz', () => {
  assert.ok(!finds('Topkapı Sarayı', 'galata'));
  assert.ok(!finds('Topkapı Sarayı', ' - '));
});
