// Merge the supplied volume/KD data into the keyword request CSV.
// argv: [requestCsv] [rawTsv] [outCsv]
const fs = require('fs');
const [reqCsv, rawTsv, outCsv] = process.argv.slice(2);

function parseCsvLine(line) {
  const out = []; let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) {
      if (c === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; }
      else cur += c;
    } else if (c === '"') q = true;
    else if (c === ',') { out.push(cur); cur = ''; }
    else cur += c;
  }
  out.push(cur);
  return out;
}

const norm = s => String(s || '').trim().toLowerCase();

// volume parsing: "22.2K" -> 22200, "2.41k" -> 2410, "0" -> 0, "n/a"/"" -> null
function vol(s) {
  s = String(s || '').trim();
  if (!s || /^n\/?a$/i.test(s)) return null;
  const m = s.match(/^([\d.]+)\s*([kKmM]?)$/);
  if (!m) return null;
  let n = parseFloat(m[1]);
  if (/k/i.test(m[2])) n *= 1000;
  if (/m/i.test(m[2])) n *= 1000000;
  return Math.round(n);
}
function kd(s) {
  s = String(s || '').trim();
  if (!s || /^n\/?a$/i.test(s)) return null;
  const m = s.match(/^(\d+)\s*%?$/);
  return m ? parseInt(m[1], 10) : null;
}

const data = new Map();
fs.readFileSync(rawTsv, 'utf8').trim().split(/\r?\n/).slice(1).forEach(l => {
  const f = l.split('\t');
  data.set(norm(f[0]), { v: vol(f[1]), k: kd(f[2]), rawV: (f[1] || '').trim(), rawK: (f[2] || '').trim() });
});

const lines = fs.readFileSync(reqCsv, 'utf8').trim().split(/\r?\n/);
const rows = lines.slice(1).map(parseCsvLine);

const esc = s => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"';
const head = ['keyword', 'cluster', 'priority', 'intended_target_page', 'volume_india', 'kd_pct', 'volume_source'];
const out = [head.map(esc).join(',')];

const missing = [];
const byCluster = {};
const all = [];
rows.forEach(r => {
  const key = norm(r[0]);
  const d = data.get(key);
  if (!d) missing.push(r[0]);
  const v = d ? d.v : null, k = d ? d.k : null;
  const src = d ? 'Semrush/GKP, supplied 24 Nov 2026' : 'not supplied';
  out.push([r[0], r[1], r[2], r[3], v == null ? (d ? 'n/a' : 'ND') : v, k == null ? 'n/a' : k, src].map(esc).join(','));
  const rec = { kw: r[0], cluster: r[1], pri: r[2], page: r[3], v, k };
  all.push(rec);
  byCluster[r[1]] = byCluster[r[1]] || [];
  byCluster[r[1]].push(rec);
});
fs.writeFileSync(outCsv, out.join('\n') + '\n');

const sum = a => a.reduce((x, y) => x + y, 0);
console.log('rows: ' + all.length + '   no data supplied: ' + missing.length + (missing.length ? ' -> ' + missing.join(' | ') : ''));
console.log('n/a (zero/unknown volume): ' + all.filter(r => r.v == null).length);
console.log('\n=== CLUSTER TOTALS (volume desc) ===');
Object.entries(byCluster)
  .map(([c, rs]) => {
    const withV = rs.filter(r => r.v != null);
    const kds = rs.filter(r => r.k != null).map(r => r.k);
    return {
      c, n: rs.length, total: sum(withV.map(r => r.v)),
      nv: withV.length,
      medKd: kds.length ? kds.sort((a, b) => a - b)[Math.floor(kds.length / 2)] : null,
      top: rs.slice().sort((a, b) => (b.v || 0) - (a.v || 0)).slice(0, 3).map(r => r.kw + ' ' + (r.v == null ? 'n/a' : r.v) + (r.k == null ? '' : '/' + r.k + '%')),
    };
  })
  .sort((a, b) => b.total - a.total)
  .forEach(x => {
    console.log(String(x.total).padStart(7) + '  ' + x.c + '  (' + x.nv + '/' + x.n + ' with volume, median KD ' + (x.medKd == null ? 'n/a' : x.medKd + '%') + ')');
    x.top.forEach(t => console.log('           ' + t));
  });

console.log('\n=== TOP 40 BY VOLUME ===');
all.filter(r => r.v != null).sort((a, b) => b.v - a.v).slice(0, 40)
  .forEach(r => console.log(String(r.v).padStart(6) + '  KD ' + String(r.k == null ? 'n/a' : r.k + '%').padStart(4) + '  ' + r.kw + '   [' + r.cluster + ']'));

console.log('\n=== QUICK WINS: volume >= 200 and KD <= 30 ===');
all.filter(r => r.v != null && r.v >= 200 && r.k != null && r.k <= 30).sort((a, b) => b.v - a.v)
  .forEach(r => console.log(String(r.v).padStart(6) + '  KD ' + String(r.k + '%').padStart(4) + '  ' + r.kw + '   [' + r.cluster + '] -> ' + r.page));

console.log('\n=== ZERO / NO-DATA (deprioritise or merge) ===');
all.filter(r => r.v == null).forEach(r => console.log('   ' + r.kw + '   [' + r.cluster + ']'));
console.log('\n=== VOLUME 0 EXACTLY ===');
all.filter(r => r.v === 0).forEach(r => console.log('   ' + r.kw));
