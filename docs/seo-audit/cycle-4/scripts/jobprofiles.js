// Extract CourseWiseJobProfiles (sheet 9) to CSV, forward-filling the course name.
// argv: [unpackedDir] [outCsv]
const fs = require('fs');
const base = process.argv[2], out = process.argv[3];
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
const colIdx = ref => { const l = ref.match(/^[A-Z]+/)[0]; let n = 0; for (const c of l) n = n * 26 + (c.charCodeAt(0) - 64); return n - 1; };

const s = sheets.find(x => x.name === 'CourseWiseJobProfiles');
const xml = read(relMap[s.rid]);
const rows = [];
for (const rm of xml.matchAll(/<row[^>]*r="(\d+)"[^>]*>([\s\S]*?)<\/row>/g)) {
  const cells = [];
  for (const cm of rm[2].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
    const attrs = cm[1] || '', inner = cm[2] || '';
    const refM = attrs.match(/r="([A-Z]+\d+)"/); if (!refM) continue;
    const ci = colIdx(refM[1]);
    const t = (attrs.match(/t="([^"]*)"/) || [])[1];
    let val = '';
    const vM = inner.match(/<v>([\s\S]*?)<\/v>/);
    if (t === 's') val = vM ? (shared[+vM[1]] ?? '') : '';
    else if (t === 'inlineStr') val = unesc([...inner.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x => x[1]).join(''));
    else val = vM ? unesc(vM[1]) : '';
    cells[ci] = String(val).replace(/[\r\n]+/g, ' / ').replace(/\s+/g, ' ').trim();
  }
  rows.push(cells);
}

// B=1 course, C=2 job profile, D=3 skills. Family headers have B only.
const FAMILIES = ['Software Testing Courses', 'Data Science, AI & ML Courses', 'Business Intelligence Courses',
  'Data Analytics Courses', 'Artificial Intelligence (AI)', 'Digital Marketing'];
const esc = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
const o = [['family', 'course', 'job_profile', 'skills_and_tools'].map(esc).join(',')];
let fam = '', course = '', n = 0;
rows.slice(1).forEach(c => {
  const b = (c[1] || '').trim(), jp = (c[2] || '').trim(), sk = (c[3] || '').trim();
  if (b && !jp && !sk) { fam = b; course = ''; return; }
  if (b) course = b;
  if (!jp) return;
  o.push([fam, course, jp, sk].map(esc).join(','));
  n++;
});
fs.writeFileSync(out, o.join('\n') + '\n');

const byCourse = {};
o.slice(1).forEach(l => { const f = l.split('","'); const k = f[1]; byCourse[k] = (byCourse[k] || 0) + 1; });
console.log('job-profile rows: ' + n + '   courses covered: ' + Object.keys(byCourse).length);
Object.entries(byCourse).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log('  ' + String(v).padStart(2) + '  ' + k));
