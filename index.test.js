import test from 'node:test';
import assert from 'node:assert/strict';
import {parseLabel as parse} from './index.js';
const cases = [
  ['İÇİNDEKİLER: Süt, şeker. Besin Değerleri 45', ['Süt','şeker.']],
  ['İçindekiler: sos (su, yağ [a, b]), tuz',['sos (su, yağ [a, b])','tuz']],
  ['BİLEŞENLER: %2,5 yağ; su',['%2,5 yağ','su']],
  ['ICINDEKILER\nSu,\ttuz NET MİKTAR 10g',['Su','tuz']],
  ['Ingredients: Aqua, Sodium Chloride',['Aqua','Sodium Chloride']],
  ['İçerik: su 100 g’da 20 kcal',['su']],
  ['İçindekiler: Beslenme Bildirimi 3',[]],
  ['Ürün içeriği bilinmiyor',[]],
  ['İçindekiler: su, , ; tuz;',['su','tuz']],
  ['İçindekiler: SU'.normalize('NFD'),['SU']],
  ['İçindekiler: süt. Eser miktarda soya içerebilir.',['süt.']],
  ['Ingredients: flour. May contain nuts. Nutrition facts 20', ['flour.']]
];
for (const [label,expected] of cases) test(label,()=>assert.deepEqual(parse(label).items,expected));
test('codes',()=>assert.deepEqual(parse('İçindekiler: E 330, e-330, E150D, E1000, BE120, E12345, E12').codeCandidates,['E330','E150d','E1000']));
test('warning retained',()=>assert.equal(parse('Bileşenler: tuz Alerjen uyarısı: Süt Net miktar 20').advisory,'Alerjen uyarısı: Süt'));
test('raw option',()=>assert.deepEqual(parse('su,tuz',{allowUnheaded:true}).items,['su','tuz']));
test('missing',()=>assert.deepEqual(parse('').warnings,['missing-heading','empty-section']));
test('brackets',()=>assert.deepEqual(parse('Ingredients: (x,y]').warnings,['unbalanced-brackets']));
test('type',()=>assert.throws(()=>parse(null),TypeError));
test('limit',()=>assert.throws(()=>parse('a'.repeat(100001)),RangeError));
