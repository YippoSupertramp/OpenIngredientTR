// Keep offsets aligned with the NFC-normalized display text.
const fold = s => s.replace(/[İıŞşÇçĞğÖöÜüA-Z]/gu, c =>
  ('iissccggoouu'['İıŞşÇçĞğÖöÜü'.indexOf(c)] ?? c.toLowerCase()));
const start = /(?<![\p{L}\p{N}])(?:icindekiler|bilesenler|ingredients|icerik(?=\s*[:;]))(?![\p{L}\p{N}])\s*[:;.]?\s*/u;
const stop = /(?<![\p{L}\p{N}])(?:beslenme bildirimi|besin degerleri|net miktar|son tuketim tarihi|tavsiye edilen tuketim tarihi|nutrition facts|nutrition information|net weight|100\s?g['’]?da|enerji\s*\(?\s*kj)(?![\p{L}\p{N}])/u;
const warning = /(?<![\p{L}\p{N}])(?:alerjen(?: uyarisi| bilgisi)?\s*:|eser miktarda\b|may contain\b|allergen(?:s| information)?\s*:)/u;

function splitList(text, warnings) {
  const stack = [], items = [];
  const push = s => { if (s.trim()) items.push(s.trim()); };
  let from = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '(' || c === '[') stack.push(c === '(' ? ')' : ']');
    else if (c === ')' || c === ']') {
      if (stack.pop() !== c) warnings.add('unbalanced-brackets');
    } else if (!stack.length && (c === ';' || c === ',')) {
      if (c === ',' && /\d/.test(text[i-1]) && /\d/.test(text[i+1])) continue;
      push(text.slice(from,i));
      from = i+1;
    }
  }
  if (stack.length) warnings.add('unbalanced-brackets');
  push(text.slice(from));
  return items;
}

export function parseLabel(input, {allowUnheaded = false} = {}) {
  if (typeof input !== 'string') throw new TypeError('Expected label text');
  if (input.length > 100000) throw new RangeError('Label exceeds 100000 UTF-16 units');
  const raw = input.normalize('NFC').replace(/\s+/gu,' ').trim();
  const heading = start.exec(fold(raw));
  const warnings = new Set();
  if (!heading) warnings.add('missing-heading');
  const body = heading ? raw.slice(heading.index + heading[0].length) : allowUnheaded ? raw : '';
  const end = stop.exec(fold(body))?.index ?? body.length;
  const section = body.slice(0,end).trim();
  const boundary = warning.exec(fold(section))?.index ?? section.length;
  const advisory = section.slice(boundary).trim();
  const text = section.slice(0,boundary).trim();
  if (!text) warnings.add('empty-section');
  const codes = new Set();
  for (const m of fold(text).matchAll(/(?<![\p{L}\p{N}])e[ -]*(\d{3,4}[a-z]?)(?![\p{L}\p{N}])/gu)) {
    codes.add('E' + m[1]);
  }
  const items = splitList(text,warnings);
  return {text,items,advisory,codeCandidates:[...codes],warnings:[...warnings]};
}
