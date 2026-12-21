# OpenIngredientTR

[ Türkçe kullanım kılavuzu ](README.tr.md)

A small, dependency-free JavaScript parser for Turkish package labels. Use it between OCR and a product catalog to split the ingredient list without breaking decimal commas or nested ingredients. It runs locally and sends no data over the network.

## Try it

Copy index.js into your ES module project or clone the repository and run `node --test` with Node.js 20 or newer. No installation or API key is needed.

```js
import { parseLabel } from './index.js';
const result = parseLabel('İçindekiler: Su, sos (tuz, E-330), %2,5 yağ. Eser miktarda süt içerebilir. Net miktar 100 g');
console.log(result.items); // ['Su', 'sos (tuz, E-330)', '%2,5 yağ.']
console.log(result.codeCandidates); // ['E330']
console.log(result.advisory); // 'Eser miktarda süt içerebilir.'
```

## Contract

Input is a string up to 100,000 UTF-16 units. Invalid types throw TypeError and oversized inputs throw RangeError. The parser normalizes Unicode to NFC and collapses whitespace. It takes the first supported heading and stops at common nutrition or net-weight markers. For an already isolated ingredient list, pass `{allowUnheaded:true}`. Otherwise a missing heading returns no items.

- `text` retains ingredient spelling and punctuation after whitespace normalization.
- `items` splits on top-level commas and semicolons. Commas between digits stay intact.
- `advisory` preserves a recognized trailing warning separately.
- `codeCandidates` lists unique E-code patterns in encounter order, without checking their regulatory status.
- `warnings` can contain missing-heading, empty-section or unbalanced-brackets.

## Boundaries

This is a heuristic text parser. It does not perform OCR, validate additives, identify every allergen, determine safety or assign health scores. Misspelled headings, multilingual panels and missing delimiters may lead to partial results. Inspect the original label before relying on any extraction.

## Contributions

See [CONTRIBUTING.md](CONTRIBUTING.md). MIT license.
