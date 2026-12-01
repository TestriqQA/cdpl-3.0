// Merges sheet1 (v7 sharable: prices/hours) + sheet2 (trainers) + live-URL mapping.
// Arg1 = unpacked xlsx dir. Writes CSV to stdout.
const { execFileSync } = require('child_process');
const path = require('path');
const base = process.argv[2];
const reader = path.join(__dirname, 'xlsx-read2.js');

function sheet(n) {
  const out = execFileSync(process.execPath, [reader, base, String(n), 'csv'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return out.trim().split('\n').map(l => {
    const f = []; let c = '', q = false;
    for (let i = 0; i < l.length; i++) {
      const ch = l[i];
      if (q) { if (ch === '"') { if (l[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; }
      else { if (ch === '"') q = true; else if (ch === ',') { f.push(c); c = ''; } else c += ch; }
    }
    f.push(c); return f;
  });
}

// Excel course name  ->  live URL (verified against the 24 Nov crawl of 26 live course pages)
const URL_MAP = {
  'Course 1: Manual Software Testing': '/courses/software-testing-course/manual-testing-course',
  'Course 2: API Testing using POSTMAN and RestAPIs': '/courses/software-testing-course/api-testing',
  'Course 3: Database Management System using MySQL': '/courses/software-testing-course/dbms-course',
  'Course 4: Java Programming': '/courses/software-testing-course/java-course',
  'Course 5: Advanced Software Testing': '/courses/software-testing-course/advance-software-testing',
  'Course 6: Advanced Automation Testing': '/courses/software-testing-course/automation-testing-course',
  'Course 7: Advanced Manual and Automation Testing - Master Program': '/courses/software-testing-course/advance-manual-automation-testing',
  'Course 1: Python Programming': '/courses/software-testing-course/python-course',
  'Course 2: Machine Learning Algorithms using Python Programming': '/courses/ds-ml-courses/machine-learning-using-python',
  'Course 3: Machine Learning and Data Science with Python - Hero Program': '/courses/ds-ml-courses/machine-learning-course',
  'Course 4: Machine Learning Algorithms using R Programming': '/courses/ds-ml-courses/data-visualization-in-r-programming',
  'Course 5: Deep Learning, NLP and GenerativeAI': '/courses/ds-ml-courses/generative-ai-course',
  'Course 6: Advanced Data Science and Machine Learning Masterclass': '/courses/ds-ml-courses/data-science-course',
  'Course 7: Comprehensive Data Science and AI - Master Program': '/courses/ds-ml-courses/ai-course',
  'Course 1: Advanced Data Analytics with Python Libraries': '/courses/bi-courses/data-analytics-python',
  'Course 2: Advanced Excel for Data Analytics & Visualization': '/courses/bi-courses/data-analytics-and-visualization',
  'Course 3: Data Analytics & Visualization with Power BI': '/courses/bi-courses/power-bi-course',
  'Course 4: Data Analytics & Visualization with Tableau': '/courses/bi-courses/data-analytics-with-tableau',
  'Course 5: Prompt Engineering with Gen AI': '/courses/artificial-intelligence-courses/prompt-engineering-course',
  'Course 6: Advanced Data Analytics - Hero Program': '/courses/bi-courses/data-analytics',
  'Course 7: Big Data Engineering': 'NO LIVE PAGE',
  'Course 8: Data analytics with BI & Big Data Engineering Master Program': '/courses/bi-courses/masters-in-data-engineering',
  'Course 01: Digital Marketing With AI - BootCamp': '/courses/digital-marketing-courses/ai-bootcamp',
  'Course 02: Digital Marketing and Analytics - Master Program': '/courses/digital-marketing-courses/digital-marketing-course',
  'Course 03: Digital Marketing With AI - For Business Owners': '/courses/digital-marketing-courses/ai-in-digital-marketing',
};

const FAMILY_HEADERS = {
  'Software Testing Courses': 'Software Testing',
  'Data Science, AI & ML Courses': 'Data Science & ML',
  'Data Analytics Courses': 'Business Intelligence / Data Analytics',
  'Digital Marketing': 'Digital Marketing',
  'Flagship Programs': 'Flagship',
};

const norm = s => (s || '').replace(/\s+/g, ' ').replace(/\/$/, '').trim();
const money = s => { const v = (s || '').trim(); return /^\d+(\.0)?$/.test(v) ? String(Math.round(parseFloat(v))) : v; };

const s1 = sheet(1), s2 = sheet(2);

// trainers from sheet 2, keyed by normalised course name
const trainers = {};
for (const r of s2.slice(1)) {
  const name = norm(r[0]);
  if (name && r[3]) trainers[name] = (r[3] || '').replace(/ \/ /g, '; ').trim();
}
// sheet-2 prices for conflict detection
const s2price = {};
for (const r of s2.slice(1)) {
  const name = norm(r[0]);
  if (name && (r[10] || r[11])) s2price[name] = { list: money(r[10]), disc: (r[11] || '').trim() };
}

const out = [];
let family = '';
for (const r of s1.slice(1)) {
  const nameRaw = norm(r[0]);
  if (!nameRaw) continue;
  if (FAMILY_HEADERS[nameRaw]) { family = FAMILY_HEADERS[nameRaw]; continue; }
  if (!/^Course/i.test(nameRaw)) continue;

  const listPrice = money(r[7]);
  const discRaw = (r[8] || '').trim();
  if (!listPrice && !discRaw) continue;

  const url = URL_MAP[nameRaw] || 'UNMAPPED';
  const s2p = s2price[nameRaw];
  let conflict = '';
  if (s2p && (s2p.list !== listPrice || s2p.disc.replace(/\.0$/, '') !== discRaw.replace(/\.0$/, ''))) {
    conflict = 'CONFLICT: sheet2 says list ' + s2p.list + ' / discounted ' + s2p.disc;
  }

  // parse discount tiers out of the free-text discounted cell
  const tiers = [];
  if (/^\d+(\.0)?$/.test(discRaw)) tiers.push({ pct: '', amt: money(discRaw) });
  else for (const m of discRaw.matchAll(/(\d[\d,]*)\s*\((?:with\s*)?(\d+)%[^)]*\)/g)) tiers.push({ pct: m[2], amt: m[1].replace(/,/g, '') });

  const primary = tiers.length ? tiers[0].amt : '';
  const impliedPct = (listPrice && primary) ? Math.round((1 - (+primary / +listPrice)) * 100) + '%' : '';

  out.push({
    family,
    excel_name: nameRaw,
    live_url: url,
    hours: money(r[3]),
    sessions: money(r[4]),
    duration_weeks: (r[5] || '').trim(),
    duration_months: (r[6] || '').trim(),
    list_price: listPrice,
    display_price: primary,
    all_discount_tiers: tiers.map(t => t.amt + (t.pct ? ' (' + t.pct + '%)' : '')).join(' | '),
    implied_discount: impliedPct,
    prerequisite: (r[2] || '').trim(),
    eligibility_note: (r[10] || '').trim(),
    certificates: (r[9] || '').replace(/ \/ /g, '; ').trim(),
    trainers: trainers[nameRaw] || '',
    conflict,
  });
}

const cols = ['family', 'excel_name', 'live_url', 'hours', 'sessions', 'duration_weeks', 'duration_months',
  'list_price', 'display_price', 'all_discount_tiers', 'implied_discount', 'prerequisite',
  'eligibility_note', 'certificates', 'trainers', 'conflict'];
const esc = s => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"';
console.log(cols.map(esc).join(','));
for (const row of out) console.log(cols.map(c => esc(row[c])).join(','));
console.error('rows: ' + out.length + ' | unmapped: ' + out.filter(r => r.live_url === 'UNMAPPED').length +
  ' | conflicts: ' + out.filter(r => r.conflict).length + ' | no live page: ' + out.filter(r => r.live_url === 'NO LIVE PAGE').length);
