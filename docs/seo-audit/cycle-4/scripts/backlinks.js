// Backlink profile + link-gap analysis. argv: [backlinksCsv] [matrixCsv]
const fs = require('fs');
function parseCsv(p) {
  const txt = fs.readFileSync(p, 'utf8');
  const rows = []; let cur = [], f = '', q = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (q) { if (c === '"') { if (txt[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { cur.push(f); f = ''; }
    else if (c === '\n') { cur.push(f); rows.push(cur); cur = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f || cur.length) { cur.push(f); rows.push(cur); }
  return rows;
}
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };

const bl = parseCsv(process.argv[2]);
const H = bl[0].reduce((a, k, i) => (a[k] = i, a), {});
const rows = bl.slice(1).filter(r => r[H['Source url']]);
console.log('=== BACKLINK PROFILE ===');
console.log('total link rows: ' + rows.length);

const domains = new Map();
let nofollow = 0, dofollow = 0, sitewide = 0, image = 0, lost = 0, nw = 0;
rows.forEach(r => {
  const d = host(r[H['Source url']]);
  if (!d) return;
  const as = +r[H['Page ascore']] || 0;
  if (!domains.has(d)) domains.set(d, { n: 0, as, nf: 0 });
  const e = domains.get(d); e.n++; e.as = Math.max(e.as, as);
  if (r[H['Nofollow']] === 'true') { nofollow++; e.nf++; } else dofollow++;
  if (r[H['Sitewide']] === 'true') sitewide++;
  if (r[H['Image']] === 'true') image++;
  if (r[H['Lost link']] === 'true') lost++;
  if (r[H['New link']] === 'true') nw++;
});
console.log('unique referring domains: ' + domains.size);
console.log('dofollow: ' + dofollow + '  nofollow: ' + nofollow + '  (' + (nofollow / rows.length * 100).toFixed(1) + '% nofollow)');
console.log('sitewide: ' + sitewide + '   image links: ' + image);
console.log('marked lost: ' + lost + '   marked new: ' + nw);

const ds = [...domains.entries()];
const bands = { '0-10': 0, '11-20': 0, '21-30': 0, '31-50': 0, '51+': 0 };
ds.forEach(([d, e]) => {
  if (e.as <= 10) bands['0-10']++; else if (e.as <= 20) bands['11-20']++;
  else if (e.as <= 30) bands['21-30']++; else if (e.as <= 50) bands['31-50']++; else bands['51+']++;
});
console.log('\nreferring domains by authority score:');
Object.entries(bands).forEach(([k, v]) => console.log('  ' + k.padEnd(6) + ' ' + String(v).padStart(5) + '  (' + (v / ds.size * 100).toFixed(1) + '%)'));

console.log('\n=== TOP 25 REFERRING DOMAINS BY LINK COUNT ===');
ds.sort((a, b) => b[1].n - a[1].n).slice(0, 25)
  .forEach(([d, e]) => console.log(String(e.n).padStart(5) + ' links  AS ' + String(e.as).padStart(3) + '  ' + d));

console.log('\n=== HIGHEST-AUTHORITY REFERRING DOMAINS ===');
ds.sort((a, b) => b[1].as - a[1].as).slice(0, 20)
  .forEach(([d, e]) => console.log('AS ' + String(e.as).padStart(3) + '  ' + String(e.n).padStart(4) + ' links  ' + d));

// spam-pattern detection
const SPAM = /\.(ivasdesign|bloggin-ads|blogdigy|mybjjblog|look4blog|ampblogs|pointblog|tinyblogging|blogzet|blog5|affiliatblogger|designertoblog|blogs-service|bluxeblog|full-design|thezenweb|dbblog|ezblogz|blogocial|onesmablog|blogpostie|blogprodesign|blogdon|jaiblogs|blogofoto|timeblog|fireblogz|getblogs|dsiblogger|imblogs|blogs100|worldblogged|tribunablog|loginblogin|bloggerbags|bloggerswise|blogunteer|blogdomago|blog-ezine|blogsidea|csublogs|dailyhitblog|mdkblog|dreamyblogs|theideasblog|blognody|slypage|blogolenta|aboutyoublog|activosblog|blogginaway|blogdal|blogstival|educationalimpactblog|idblogmaker|liberty-blog|life3dblog|likesblog|livebloggs|loveblogs|luwebs|myparisblog|newbigblog|ourcodeblog|p2blogs|pages10|post-blogs|qowap|rimmablog|shotblogs|slimdesigns|spintheblog|theblogfairy|theobloggers|thelateblog|topbloghub|total-blog|tribunablog|ttblogs|uzblog|vblogetin|webbuzzfeed|win-blog|yomoblog|zen-blog|zibblog)\./i;
const spamD = ds.filter(([d]) => SPAM.test(d));
console.log('\n=== LIKELY BLOG-NETWORK / PBN DOMAINS (pattern match) ===');
console.log('matched domains: ' + spamD.length + '  (' + (spamD.length / ds.size * 100).toFixed(1) + '% of referring domains)');
console.log('links from them: ' + spamD.reduce((a, b) => a + b[1].n, 0));
spamD.slice(0, 12).forEach(([d, e]) => console.log('   ' + d + '  (' + e.n + ' links, AS ' + e.as + ')'));

console.log('\n=== TOP 20 ANCHORS ===');
const anch = {};
rows.forEach(r => { const a = (r[H['Anchor']] || '').trim(); if (a) anch[a] = (anch[a] || 0) + 1; });
Object.entries(anch).sort((a, b) => b[1] - a[1]).slice(0, 20)
  .forEach(([a, n]) => console.log(String(n).padStart(5) + '  ' + a.slice(0, 80)));

console.log('\n=== TOP 15 TARGET PAGES ===');
const tgt = {};
rows.forEach(r => { let t = (r[H['Target url']] || '').replace(/^https?:\/\/(www\.)?cinutedigital\.com/, '') || '/'; tgt[t] = (tgt[t] || 0) + 1; });
Object.entries(tgt).sort((a, b) => b[1] - a[1]).slice(0, 15)
  .forEach(([t, n]) => console.log(String(n).padStart(5) + '  ' + t.slice(0, 90)));

// link gap
if (process.argv[3]) {
  const mx = parseCsv(process.argv[3]);
  const MH = mx[0];
  const iCd = MH.indexOf('cinutedigital.com');
  const comps = MH.slice(2).filter(h => h && h !== 'Matches' && h !== 'cinutedigital.com');
  const gaps = mx.slice(1).filter(r => r[0] && (+r[iCd] || 0) === 0)
    .map(r => ({ d: r[0], as: +r[1] || 0, comp: comps.map(c => +r[MH.indexOf(c)] || 0), matches: +r[MH.indexOf('Matches')] || 0 }));
  console.log('\n\n=== LINK GAP: domains linking to competitors but NOT to CDPL ===');
  console.log('total such domains in the export: ' + gaps.length + ' of ' + (mx.length - 1));
  console.log('\nTop 30 by authority score, then by how many competitors they link to:');
  console.log('  AS  | ' + comps.map(c => c.slice(0, 12).padEnd(12)).join(' | '));
  gaps.filter(g => g.matches >= 2).sort((a, b) => b.as - a.as || b.matches - a.matches).slice(0, 30)
    .forEach(g => console.log(String(g.as).padStart(4) + '  | ' + g.comp.map(n => String(n).padEnd(12)).join(' | ') + ' | ' + g.d));
  console.log('\nHigh-authority (AS>=50) gaps linking to >=3 competitors:');
  gaps.filter(g => g.as >= 50 && g.matches >= 3).sort((a, b) => b.as - a.as)
    .forEach(g => console.log('  AS ' + String(g.as).padStart(3) + '  ' + String(g.matches) + ' competitors  ' + g.d));
}
