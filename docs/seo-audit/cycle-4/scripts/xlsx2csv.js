// Generic xlsx -> CSV. argv: [unpackedDir] [sheetNameOrNumber] [outCsv|-]
const fs = require('fs');
const base = process.argv[2], want = process.argv[3], out = process.argv[4] || '-';
const read = p => { try { return fs.readFileSync(base + '/' + p, 'utf8'); } catch (e) { return ''; } };
const unesc = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&apos;/g, "'").replace(/&#(\d+);/g, (m, d) => String.fromCharCode(+d))
  .replace(/&#x([0-9a-fA-F]+);/g, (m, h) => String.fromCharCode(parseInt(h, 16)))
  .replace(/&amp;/g, '&');

const shared = [...read('xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g)]
  .map(m => unesc([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x => x[1]).join('')));

const wb = read('xl/workbook.xml');
const sheets = [...wb.matchAll(/<sheet[^>]*name="([^"]*)"[^>]*r:id="rId(\d+)"/g)].map(m => ({ name: unesc(m[1]), rid: +m[2] }));
const relMap = {};
[...read('xl/_rels/workbook.xml.rels').matchAll(/Id="rId(\d+)"[^>]*Target="([^"]*)"/g)].forEach(m => {
  const t = m[2].replace(/^\/?xl\//, '');
  relMap[+m[1]] = t.startsWith('xl/') ? t : 'xl/' + t;
});

const s = /^\d+$/.test(want) ? sheets[+want - 1] : sheets.find(x => x.name.toLowerCase() === String(want).toLowerCase());
if (!s) { console.error('sheet not found. available: ' + sheets.map(x => x.name).join(' | ')); process.exit(1); }

const colIdx = ref => { const l = ref.match(/^[A-Z]+/)[0]; let n = 0; for (const c of l) n = n * 26 + (c.charCodeAt(0) - 64); return n - 1; };
const xml = read(relMap[s.rid]);
const rows = [];
let maxC = 0;
for (const rm of xml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
  const cells = [];
  for (const cm of rm[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
    const attrs = cm[1] || '', inner = cm[2] || '';
    const refM = attrs.match(/r="([A-Z]+\d+)"/); if (!refM) continue;
    const ci = colIdx(refM[1]);
    const t = (attrs.match(/t="([^"]*)"/) || [])[1];
    let val = '';
    const vM = inner.match(/<v>([\s\S]*?)<\/v>/);
    if (t === 's') val = vM ? (shared[+vM[1]] ?? '') : '';
    else if (t === 'inlineStr') val = unesc([...inner.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x => x[1]).join(''));
    else val = vM ? unesc(vM[1]) : '';
    cells[ci] = String(val).replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (ci + 1 > maxC) maxC = ci + 1;
  }
  rows.push(cells);
}
const esc = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
const text = rows.map(r => { const a = []; for (let i = 0; i < maxC; i++) a.push(esc(r[i])); return a.join(','); }).join('\n');
if (out === '-') console.log(text); else { fs.writeFileSync(out, text + '\n'); console.error('[' + s.name + '] ' + rows.length + ' rows x ' + maxC + ' cols -> ' + out); }
