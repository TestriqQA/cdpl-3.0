// Classify GSC queries and cross-reference against the cycle-4 keyword plan.
// argv: [gscQueriesCsv] [keywordFilledCsv]
const fs = require('fs');
function parseCsv(p) {
  const txt = fs.readFileSync(p, 'utf8').trim();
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

const qs = parseCsv(process.argv[2]).slice(1)
  .map(r => ({ q: r[0], c: +r[1] || 0, i: +r[2] || 0, ctr: +r[3] || 0, p: +r[4] || 0 }))
  .filter(x => x.q);

const RULES = [
  [/cinute|cdpl/i, 'Brand'],
  [/deloitte/i, 'Deloitte (someone else’s employer brand)'],
  [/intern|job|vacanc|hiring|career|recruit|placement|salary|fresher.*(job|vacanc)/i, 'Jobs / internships'],
  [/course|training|class|institute|academy|certification|certificate|fees|syllabus|learn|bootcamp|tutorial/i, 'Course / training intent'],
  [/mira road|bhayandar|borivali|dahisar|thane|mumbai|vasai|virar|near me/i, 'Local (non-course)'],
  [/.*/, 'Other'],
];
const cls = q => (RULES.find(([re]) => re.test(q)) || [null, 'Other'])[1];

const agg = {};
qs.forEach(x => {
  const k = cls(x.q);
  agg[k] = agg[k] || { c: 0, i: 0, n: 0, top: [] };
  agg[k].c += x.c; agg[k].i += x.i; agg[k].n++;
  agg[k].top.push(x);
});
const totC = qs.reduce((a, b) => a + b.c, 0), totI = qs.reduce((a, b) => a + b.i, 0);
console.log('TOTAL (top-1000 query rows): clicks ' + totC + '  impressions ' + totI + '  CTR ' + (totC / totI * 100).toFixed(2) + '%\n');
console.log('=== CLICK SHARE BY INTENT ===');
Object.entries(agg).sort((a, b) => b[1].c - a[1].c).forEach(([k, v]) => {
  console.log(String(v.c).padStart(5) + ' clicks (' + (v.c / totC * 100).toFixed(1) + '%)  '
    + String(v.i).padStart(7) + ' impr (' + (v.i / totI * 100).toFixed(1) + '%)  '
    + String(v.n).padStart(4) + ' queries  CTR ' + (v.c / v.i * 100).toFixed(2) + '%  ' + k);
});

console.log('\n=== COURSE-INTENT QUERIES THAT ACTUALLY GET CLICKS ===');
agg['Course / training intent'].top.sort((a, b) => b.c - a.c).slice(0, 25)
  .forEach(x => console.log(String(x.c).padStart(4) + ' clk ' + String(x.i).padStart(6) + ' imp  pos ' + x.p.toFixed(1).padStart(5) + '  ' + x.q));

console.log('\n=== BIGGEST IMPRESSION LOSSES: >500 impressions, <1% CTR ===');
qs.filter(x => x.i >= 500 && x.c / x.i < 0.01).sort((a, b) => b.i - a.i).slice(0, 30)
  .forEach(x => console.log(String(x.i).padStart(6) + ' imp  ' + String(x.c).padStart(3) + ' clk  pos ' + x.p.toFixed(1).padStart(5) + '  ' + x.q));

console.log('\n=== STRIKING DISTANCE: position 4-20, >=100 impressions, sorted by impressions ===');
qs.filter(x => x.p >= 4 && x.p <= 20 && x.i >= 100).sort((a, b) => b.i - a.i).slice(0, 30)
  .forEach(x => console.log(String(x.i).padStart(6) + ' imp  ' + String(x.c).padStart(3) + ' clk  pos ' + x.p.toFixed(1).padStart(5) + '  CTR ' + (x.ctr * 100).toFixed(1).padStart(5) + '%  ' + x.q));

// cross-reference the plan
if (process.argv[3]) {
  const plan = parseCsv(process.argv[3]).slice(1).map(r => ({ kw: r[0], cluster: r[1], vol: r[4], kd: r[5] })).filter(x => x.kw);
  const byQ = new Map(qs.map(x => [x.q.toLowerCase().trim(), x]));
  console.log('\n=== THE 151-KEYWORD PLAN vs REALITY ===');
  let hit = 0, miss = 0;
  const hits = [];
  plan.forEach(p => {
    const m = byQ.get(p.kw.toLowerCase().trim());
    if (m) { hit++; hits.push({ ...p, ...m }); } else miss++;
  });
  console.log('planned keywords appearing in the GSC top-1000: ' + hit + ' / ' + plan.length + '  (absent: ' + miss + ')');
  hits.sort((a, b) => b.i - a.i).forEach(h => console.log('  ' + String(h.i).padStart(5) + ' imp ' + String(h.c).padStart(3) + ' clk  pos ' + h.p.toFixed(1).padStart(5) + '  vol ' + String(h.vol).padStart(6) + '  ' + h.kw));
}
