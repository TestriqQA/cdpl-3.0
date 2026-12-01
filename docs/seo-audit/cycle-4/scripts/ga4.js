// GA4 landing-page analysis. argv: [csv]
const fs = require('fs');
const lines = fs.readFileSync(process.argv[2], 'utf8').split(/\r?\n/).filter(l => l && !l.startsWith('#'));
const head = lines[0].split(',');
const rows = lines.slice(1).map(l => {
  // landing page may contain no commas in this export; split from the right for the 7 numeric cols
  const parts = l.split(',');
  const nums = parts.slice(-7);
  const page = parts.slice(0, parts.length - 7).join(',');
  return { p: page, s: +nums[0] || 0, au: +nums[1] || 0, nu: +nums[2] || 0, eng: +nums[3] || 0, ke: +nums[4] || 0, rev: +nums[5] || 0, ker: +nums[6] || 0 };
}).filter(r => r.p);

const T = rows.reduce((a, r) => ({ s: a.s + r.s, ke: a.ke + r.ke }), { s: 0, ke: 0 });
console.log('rows: ' + rows.length);
console.log('TOTAL sessions: ' + T.s + '   TOTAL key events: ' + T.ke
  + '   site-wide key-event rate: ' + (T.ke / T.s * 100).toFixed(2) + '%');

console.log('\n=== EVERY PAGE WITH A KEY EVENT ===');
rows.filter(r => r.ke > 0).sort((a, b) => b.ke - a.ke)
  .forEach(r => console.log(String(r.ke).padStart(3) + ' events  ' + String(r.s).padStart(4) + ' sessions  ' + (r.ker * 100).toFixed(1).padStart(5) + '%  ' + r.p));

const group = (name, re) => {
  const g = rows.filter(r => re.test(r.p));
  const s = g.reduce((a, b) => a + b.s, 0), k = g.reduce((a, b) => a + b.ke, 0);
  console.log(String(s).padStart(6) + ' sessions (' + (s / T.s * 100).toFixed(1) + '%)  '
    + String(k).padStart(3) + ' events  ' + String(g.length).padStart(4) + ' pages  ' + name);
  return { s, k, n: g.length };
};
console.log('\n=== SESSIONS BY SECTION ===');
group('Blog (/blog/...)', /^\/blog(\/|$)/);
group('  of which legacy /blog/post/', /^\/blog\/post\//);
group('Course pages (/courses/...)', /^\/courses(\/|$)/);
group('City pages (…-course-in-…)', /-course-in-|-training-in-/);
group('Jobs (/jobs/...)', /^\/jobs(\/|$)/);
group('Events (/event…)', /^\/event/);
group('Services (/services/...)', /^\/services(\/|$)/);
group('Home (/)', /^\/$/);
group('Contact / thank-you', /^\/contact-us/);

console.log('\n=== CITY PAGES: the long tail ===');
const city = rows.filter(r => /-course-in-|-training-in-/.test(r.p));
const one = city.filter(r => r.s <= 1).length;
console.log('city-page landing rows: ' + city.length + '  of which exactly 1 session: ' + one
  + '  (' + (one / city.length * 100).toFixed(0) + '%)');
console.log('city-page sessions total: ' + city.reduce((a, b) => a + b.s, 0) + '  key events: ' + city.reduce((a, b) => a + b.ke, 0));

console.log('\n=== TOP 20 LANDING PAGES ===');
rows.slice().sort((a, b) => b.s - a.s).slice(0, 20)
  .forEach(r => console.log(String(r.s).padStart(5) + ' sess  ' + String(r.ke).padStart(2) + ' ke  eng ' + r.eng.toFixed(0).padStart(4) + 's  ' + r.p));

console.log('\n=== ALL COURSE PAGES ===');
rows.filter(r => /^\/courses\//.test(r.p)).sort((a, b) => b.s - a.s)
  .forEach(r => console.log(String(r.s).padStart(4) + ' sess  ' + String(r.ke).padStart(2) + ' ke  eng ' + r.eng.toFixed(0).padStart(4) + 's  ' + r.p));

console.log('\n=== ZERO-ENGAGEMENT PAGES WITH >=10 SESSIONS (eng time 0s) ===');
rows.filter(r => r.s >= 10 && r.eng === 0).sort((a, b) => b.s - a.s)
  .forEach(r => console.log(String(r.s).padStart(4) + ' sess  ' + r.p));

console.log('\n=== ODD / SUSPECT URLS ===');
rows.filter(r => /\s|robot\.txt|\.pdf|-re$|^\(not set\)|\/blog\/search/.test(r.p))
  .forEach(r => console.log(String(r.s).padStart(5) + ' sess  "' + r.p + '"'));
