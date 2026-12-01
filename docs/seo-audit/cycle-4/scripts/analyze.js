const fs = require('fs');
const csv = fs.readFileSync(process.argv[2], 'utf8');
function parse(t) {
  const r = []; let f = [], c = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; }
    else {
      if (ch === '"') q = true;
      else if (ch === ',') { f.push(c); c = ''; }
      else if (ch === '\n') { f.push(c); r.push(f); f = []; c = ''; }
      else if (ch !== '\r') c += ch;
    }
  }
  if (c || f.length) { f.push(c); r.push(f); }
  return r;
}
const rows = parse(csv), head = rows[0], data = rows.slice(1).filter(r => r.length > 5);
const I = n => head.indexOf(n);
const g = (r, n) => r[I(n)] || '';
const num = (r, n) => parseInt(g(r, n) || '0', 10);
const P = u => u.replace('https://www.cinutedigital.com', '') || '/';
const typeOf = u => {
  const p = P(u);
  if (p === '/') return 'home';
  if (/^\/courses\/[^/]+\/[^/]+$/.test(p)) return 'course-detail';
  if (/^\/courses\/[^/]+$/.test(p)) return 'course-hub';
  if (p === '/courses') return 'courses-index';
  if (/^\/blog\/category\//.test(p)) return 'blog-category';
  if (/^\/blog\/author\//.test(p)) return 'blog-author';
  if (p === '/blog') return 'blog-hub';
  if (/^\/blog\//.test(p)) return 'blog-post';
  if (/-course-in-|-courses-in-/.test(p)) return 'city-page';
  if (/^\/events/.test(p)) return 'event';
  if (/^\/services/.test(p)) return 'service';
  if (/^\/jobs/.test(p)) return 'jobs';
  if (/^\/mock-test/.test(p)) return 'mock-test';
  if (/policy|terms|cancellation|cookies/.test(p)) return 'legal';
  return 'other';
};
const med = a => { const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
console.log('TOTAL', data.length);

const byType = {};
data.forEach(r => { const t = typeOf(g(r, 'url')); (byType[t] = byType[t] || []).push(r); });
console.log('\n=== PAGE TYPES ===');
Object.entries(byType).sort((a, b) => b[1].length - a[1].length).forEach(([t, rs]) => {
  console.log(t.padEnd(14) + ' n=' + String(rs.length).padStart(3) +
    ' medWords=' + String(med(rs.map(r => num(r, 'word_count')))).padStart(5) +
    ' medKB=' + String(med(rs.map(r => num(r, 'html_kb')))).padStart(4) +
    ' medTitleLen=' + med(rs.map(r => num(r, 'title_len'))) +
    ' withForm=' + rs.filter(r => num(r, 'forms') > 0).length +
    ' price=' + rs.filter(r => g(r, 'price_shown') === 'YES').length +
    ' wa=' + rs.filter(r => num(r, 'whatsapp_refs') > 0).length);
});

console.log('\n=== TITLE LENGTH ===');
const tl = data.map(r => num(r, 'title_len'));
console.log('min', Math.min(...tl), 'max', Math.max(...tl), '| >60:', tl.filter(x => x > 60).length, '| >65:', tl.filter(x => x > 65).length, '| <30:', tl.filter(x => x < 30).length);
console.log('\n=== LONGEST 12 TITLES ===');
data.slice().sort((a, b) => num(b, 'title_len') - num(a, 'title_len')).slice(0, 12)
  .forEach(r => console.log(num(r, 'title_len'), '|', g(r, 'title').slice(0, 92), '|', P(g(r, 'url'))));

console.log('\n=== META DESCRIPTION ===');
const dl = data.map(r => num(r, 'desc_len'));
console.log('missing:', data.filter(r => !g(r, 'meta_description')).length, '| >160:', dl.filter(x => x > 160).length, '| >170:', dl.filter(x => x > 170).length, '| short(<70):', dl.filter(x => x > 0 && x < 70).length);

const dup = col => {
  const m = {};
  data.forEach(r => { const k = g(r, col).trim(); if (k) (m[k] = m[k] || []).push(P(g(r, 'url'))); });
  return Object.entries(m).filter(([, v]) => v.length > 1).sort((a, b) => b[1].length - a[1].length);
};
console.log('\n=== DUPLICATE TITLES (' + dup('title').length + ' groups) ===');
dup('title').slice(0, 10).forEach(([k, v]) => console.log(v.length + 'x', k.slice(0, 78), '->', v.slice(0, 3).join(', ')));
console.log('\n=== DUPLICATE META DESCRIPTIONS (' + dup('meta_description').length + ' groups) ===');
dup('meta_description').slice(0, 8).forEach(([k, v]) => console.log(v.length + 'x', k.slice(0, 68), '->', v.slice(0, 3).join(', ')));
console.log('\n=== DUPLICATE H1 (' + dup('h1').length + ' groups) ===');
dup('h1').slice(0, 10).forEach(([k, v]) => console.log(v.length + 'x', k.slice(0, 68), '->', v.slice(0, 3).join(', ')));

console.log('\n=== H1 ISSUES ===');
console.log('no h1:', data.filter(r => num(r, 'h1_count') === 0).length, '| multiple h1:', data.filter(r => num(r, 'h1_count') > 1).length);
data.filter(r => num(r, 'h1_count') !== 1).slice(0, 12).forEach(r => console.log('  h1=' + num(r, 'h1_count'), P(g(r, 'url'))));

console.log('\n=== CANONICAL / ROBOTS ===');
console.log('canonical missing:', data.filter(r => !g(r, 'canonical')).length, '| not self-referencing:', data.filter(r => g(r, 'canonical_self') === 'OTHER').length);
data.filter(r => g(r, 'canonical_self') === 'OTHER').slice(0, 12).forEach(r => console.log('  ', P(g(r, 'url')), '->', g(r, 'canonical')));
const ni = data.filter(r => /noindex/i.test(g(r, 'robots_meta')));
console.log('noindex but IN SITEMAP:', ni.length);
ni.slice(0, 12).forEach(r => console.log('  ', P(g(r, 'url')), '|', g(r, 'robots_meta')));

console.log('\n=== SCHEMA TYPES ===');
const st = {};
data.forEach(r => g(r, 'schema_types').split(' ').filter(Boolean).forEach(t => st[t] = (st[t] || 0) + 1));
Object.entries(st).sort((a, b) => b[1] - a[1]).forEach(([t, n]) => console.log(String(n).padStart(4), t));
console.log('pages with NO schema:', data.filter(r => !g(r, 'schema_types')).length);
data.filter(r => !g(r, 'schema_types')).slice(0, 10).forEach(r => console.log('  ', P(g(r, 'url'))));

console.log('\n=== AggregateRating / Review schema ===');
const ar = data.filter(r => /AggregateRating|Review/.test(g(r, 'schema_types')));
console.log('count:', ar.length);
ar.slice(0, 25).forEach(r => console.log('  ', P(g(r, 'url')).padEnd(48), g(r, 'schema_types')));

console.log('\n=== CLAIMS ===');
const pg = data.filter(r => g(r, 'placement_guarantee') === 'YES');
console.log('placement-guarantee wording:', pg.length);
pg.forEach(r => console.log('  ', P(g(r, 'url'))));
const sc = data.filter(r => g(r, 'stat_claims'));
console.log('pages with student/partner/placed counts:', sc.length);
sc.slice(0, 18).forEach(r => console.log('  ', P(g(r, 'url')).padEnd(50), '|', g(r, 'stat_claims').slice(0, 72)));

console.log('\n=== THIN PAGES (<900 words) ===');
data.filter(r => num(r, 'word_count') < 900).sort((a, b) => num(a, 'word_count') - num(b, 'word_count'))
  .forEach(r => console.log(String(num(r, 'word_count')).padStart(5), typeOf(g(r, 'url')).padEnd(14), P(g(r, 'url'))));

console.log('\n=== HEAVIEST HTML ===');
data.slice().sort((a, b) => num(b, 'html_kb') - num(a, 'html_kb')).slice(0, 10)
  .forEach(r => console.log(String(num(r, 'html_kb')).padStart(5) + ' KB', P(g(r, 'url'))));

console.log('\n=== IMAGE ALT ===');
console.log('total imgs', data.reduce((s, r) => s + num(r, 'img_count'), 0),
  '| missing alt attr', data.reduce((s, r) => s + num(r, 'img_no_alt'), 0),
  '| empty alt', data.reduce((s, r) => s + num(r, 'img_empty_alt'), 0));
data.filter(r => num(r, 'img_no_alt') > 0).sort((a, b) => num(b, 'img_no_alt') - num(a, 'img_no_alt')).slice(0, 8)
  .forEach(r => console.log('  missing=' + num(r, 'img_no_alt'), P(g(r, 'url'))));

console.log('\n=== CONVERSION ELEMENTS ===');
console.log('pages with 0 forms:', data.filter(r => num(r, 'forms') === 0).length,
  '| 0 tel links:', data.filter(r => num(r, 'tel_links') === 0).length,
  '| 0 whatsapp refs:', data.filter(r => num(r, 'whatsapp_refs') === 0).length);
['course-detail', 'course-hub', 'city-page', 'blog-post', 'home'].forEach(t => {
  const rs = byType[t] || [];
  if (!rs.length) return;
  console.log(t.padEnd(14), 'n=' + rs.length, 'withForm=' + rs.filter(r => num(r, 'forms') > 0).length,
    'withPrice=' + rs.filter(r => g(r, 'price_shown') === 'YES').length,
    'withWhatsApp=' + rs.filter(r => num(r, 'whatsapp_refs') > 0).length,
    'withTel=' + rs.filter(r => num(r, 'tel_links') > 0).length);
});

console.log('\n=== COURSE DETAIL PAGES (all) ===');
(byType['course-detail'] || []).forEach(r => console.log(String(num(r, 'word_count')).padStart(5), 'w |', String(num(r, 'title_len')).padStart(3), 'tl |', P(g(r, 'url'))));
console.log('\n=== CITY PAGES (all) ===');
(byType['city-page'] || []).forEach(r => console.log(String(num(r, 'word_count')).padStart(5), 'w |', P(g(r, 'url'))));
