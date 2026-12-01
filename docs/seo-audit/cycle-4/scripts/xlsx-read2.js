// Correct .xlsx reader. Arg1 = unpacked xlsx dir, Arg2 = sheet number (1-based), Arg3 = 'csv' for CSV out.
const fs = require('fs');
const base = process.argv[2];
const sheetNo = parseInt(process.argv[3], 10);
const mode = process.argv[4] || 'text';

const read = p => { try { return fs.readFileSync(base + '/' + p, 'utf8'); } catch (e) { return ''; } };
const unesc = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&apos;/g, "'").replace(/&#(\d+);/g, (m, d) => String.fromCharCode(+d))
  .replace(/&#x([0-9a-fA-F]+);/g, (m, h) => String.fromCharCode(parseInt(h, 16)))
  .replace(/&amp;/g, '&');

const ssXml = read('xl/sharedStrings.xml');
const shared = [...ssXml.matchAll(/<si>([\s\S]*?)<\/si>/g)]
  .map(m => unesc([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x => x[1]).join('')));

const wb = read('xl/workbook.xml');
const sheets = [...wb.matchAll(/<sheet[^>]*name="([^"]*)"[^>]*r:id="rId(\d+)"/g)]
  .map(m => ({ name: unesc(m[1]), rid: +m[2] }));
const rels = read('xl/_rels/workbook.xml.rels');
const relMap = {};
for (const m of rels.matchAll(/Id="rId(\d+)"[^>]*Target="([^"]*)"/g)) relMap[+m[1]] = m[2];

const colIdx = ref => {
  const L = ref.match(/^[A-Z]+/)[0];
  let n = 0; for (const ch of L) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n - 1;
};
const colName = i => { let s = '', n = i + 1; while (n > 0) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - r) / 26); } return s; };

const sh = sheets[sheetNo - 1];
if (!sh) { console.log('no such sheet'); process.exit(0); }
const target = (relMap[sh.rid] || '').replace(/^\/?xl\//, '').replace(/^\//, '');
const xml = read('xl/' + target) || read(target);

const rows = [];
for (const rm of xml.matchAll(/<row[^>]*r="(\d+)"[^>]*>([\s\S]*?)<\/row>/g)) {
  const cells = [];
  // handles BOTH <c .../> self-closing and <c ...>...</c>
  for (const cm of rm[2].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
    const attrs = cm[1] || '', inner = cm[2] || '';
    const refM = attrs.match(/r="([A-Z]+\d+)"/);
    if (!refM) continue;
    const ci = colIdx(refM[1]);
    const t = (attrs.match(/t="([^"]*)"/) || [])[1];
    let val = '';
    const vM = inner.match(/<v>([\s\S]*?)<\/v>/);
    if (t === 's') val = vM ? (shared[+vM[1]] ?? '') : '';
    else if (t === 'inlineStr') val = unesc([...inner.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x => x[1]).join(''));
    else val = vM ? unesc(vM[1]) : '';
    cells[ci] = String(val).replace(/[\r\n]+/g, ' / ').replace(/\s+/g, ' ').trim();
  }
  if (cells.some(Boolean)) rows.push({ r: +rm[1], cells });
}

if (mode === 'csv') {
  const esc = s => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"';
  const width = Math.max(...rows.map(r => r.cells.length));
  console.log(rows.map(r => { const a = []; for (let c = 0; c < width; c++) a.push(r.cells[c] || ''); return a.map(esc).join(','); }).join('\n'));
} else {
  console.log('##### SHEET ' + sheetNo + ': ' + sh.name + '  (' + rows.length + ' non-empty rows)');
  for (const r of rows) {
    const parts = [];
    for (let c = 0; c < r.cells.length; c++) if (r.cells[c]) parts.push(colName(c) + '=' + r.cells[c]);
    console.log('[' + r.r + '] ' + parts.join(' | '));
  }
}
