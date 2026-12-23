import test from 'node:test';
import assert from 'node:assert/strict';
import { videoErrorText } from '../vendor/kitabe-web-src/utils/videoErrorText';

const cases: [string, RegExp][] = [
  ['{"code":400,"message":"The user has exceeded the number of videos they may upload.","errors":[{"domain":"youtube.video","reason":"uploadLimitExceeded"}]}', /günlük video yükleme sınırını/],
  ['belirsiz: {"code":1,"message":"An unknown error occurred","error_subcode":99}', /geçici bir sorun.*yayınlanmış olabilir/],
  ['{"message":"Error validating access token","type":"OAuthException","code":190}', /bağlantı izni sona ermiş/],
  ['{"message":"Application request limit reached","code":4}', /sınıra takılmış/],
  ['belirsiz: timeout of 180000ms exceeded, timed out', /zamanında cevap vermedi.*yayınlanmış olabilir/],
  ['fotoğraf yok', /fotoğrafı yok/],
  ['bambaşka bir şey', /Beklenmeyen bir hata/],
];

for (const [raw, expected] of cases) {
  test(`hata açıklaması: ${raw.slice(0, 50)}`, () => assert.match(videoErrorText(raw), expected));
}
