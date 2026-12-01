// Diff V7 (sheet 1) against V6 (sheet 2) in the new workbook.
// argv: [unpackedXlsxDir]
const fs = require('fs');
const base = process.argv[2];
const read = p => { try { return fs.readFileSync(base + '/' + p, 'utf8'); } catch (e) { return ''; } };
const unesc = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&apos;/g, "'").replace(/&#(\d+);/g, (m, d) => String.fromCharCode(+d))
  .replace(/&#x([0-9a-fA-F]+);/g, (m, h) => String.fromCharCode(parseInt(h, 16)))
  .replace(/&amp;/g, '&');

const shared = [...read('xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g)]
  .map(m => unesc([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x => x[1]).join('')));

const wb = read('xl/workbook.xml');
const sheets = [...wb.matchAll(/<sheet[^>]*name="([^"]*)"[^>]*r:id="rId(\d+)"/g)].map(m => ({ name: unesc(m[1]), rid: +m[2] }));
const rels = read('xl/_rels/workbook.xml.rels');
const relMap = {};
[...rels.matchAll(/Id="rId(\d+)"[^>]*Target="([^"]*)"/g)].forEach(m => {
  let t = m[2].replace(/^\/?xl\//, '');
  relMap[+m[1]] = t.startsWith('xl/') ? t : 'xl/' + t;
});

const colIdx = ref => { const l = ref.match(/^[A-Z]+/)[0]; let n = 0; for (const c of l) n = n * 26 + (c.charCodeAt(0) - 64); return n - 1; };

function rows(sheetNo) {
  const s = sheets[sheetNo - 1];
  const xml = read(relMap[s.rid]);
  const out = [];
  for (const rm of xml.matchAll(/<row[^>]*r="(\d+)"[^>]*>([\s\S]*?)<\/row>/g)) {
    const cells = [];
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
    out.push({ r: +rm[1], cells });
  }
  return out;
}

const norm = s => String(s || '').toLowerCase()
  .replace(/^course\s*0?\d+\s*:\s*/, '').replace(/[^a-z0-9]+/g, ' ').trim();
const money = s => { const v = String(s || '').trim(); return v.replace(/\.0$/, ''); };

// V7: A=0 name, H=7 list, I=8 final.  V6: A=0 name, K=10 list, L=11 final.
const v7 = new Map(), v6 = new Map();
rows(1).slice(1).forEach(r => { const n = norm(r.cells[0]); if (n && (r.cells[7] || r.cells[8])) v7.set(n, { name: r.cells[0], row: r.r, list: money(r.cells[7]), fin: money(r.cells[8]) }); });
rows(2).slice(1).forEach(r => { const n = norm(r.cells[0]); if (n && (r.cells[10] || r.cells[11])) v6.set(n, { name: r.cells[0], row: r.r, list: money(r.cells[10]), fin: money(r.cells[11]) }); });

console.log('V7 priced rows: ' + v7.size + '   V6 priced rows: ' + v6.size);
console.log('\n=== DIFFERENCES (V6 -> V7) ===');
let diffs = 0;
for (const [k, a] of v7) {
  const b = v6.get(k);
  if (!b) { console.log('  [V7 only] ' + a.name + '  ' + a.list + ' -> ' + a.fin); continue; }
  if (a.list !== b.list || a.fin !== b.fin) {
    diffs++;
    const dl = (+a.list && +b.list) ? Math.round((+a.list - +b.list) / +b.list * 100) : null;
    const df = (+a.fin && +b.fin) ? Math.round((+a.fin - +b.fin) / +b.fin * 100) : null;
    console.log('  ' + a.name.trim());
    console.log('      V6: ' + b.list + ' -> ' + b.fin);
    console.log('      V7: ' + a.list + ' -> ' + a.fin
      + (dl === null ? '' : '   list ' + (dl > 0 ? '+' : '') + dl + '%')
      + (df === null ? '' : ' · final ' + (df > 0 ? '+' : '') + df + '%'));
  }
}
console.log('  total differing rows: ' + diffs);
console.log('\n=== IN V6 BUT NOT V7 ===');
for (const [k, b] of v6) if (!v7.has(k)) console.log('  ' + b.name.trim() + '  ' + b.list + ' -> ' + b.fin);
console.log('\n=== IDENTICAL ===');
let same = 0;
for (const [k, a] of v7) { const b = v6.get(k); if (b && a.list === b.list && a.fin === b.fin) same++; }
console.log('  ' + same + ' rows unchanged between V6 and V7');
