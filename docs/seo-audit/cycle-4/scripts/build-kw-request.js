// Builds the keyword-volume request CSV from the paste-ready list + cluster/priority metadata.
const fs = require('fs');
const listPath = process.argv[2], out = process.argv[3];
const kws = fs.readFileSync(listPath, 'utf8').trim().split(/\r?\n/).map(s => s.trim()).filter(Boolean);

// ordered rules: first match wins
const RULES = [
  [/cinute|cdpl/i, 'Brand', 'P1 — baseline only', 'Home, /reviews, /mira-road-campus'],
  [/digital marketing/i, 'Digital Marketing', 'P2 — raised: "digital marketing courses" KD 0.24', 'DM course pages'],
  [/fees|cost|fee /i, 'Fees / cost', 'P1', 'Family fees page (new)'],
  [/interview question/i, 'Interview questions', 'P1', 'Blog — interview cluster (new)'],
  [/salary/i, 'Salary / career outcome', 'P1', 'Blog — salary cluster (new)'],
  [/\bai\b|llm|generative|prompt|artificial intelligence|ct-ai/i, 'AI / AI-in-testing', 'P1', 'AI-in-testing hub + spokes (new) / AI course pages'],
  [/istqb/i, 'ISTQB', 'P1', '/istqb-registration + new ISTQB course page'],
  [/playwright/i, 'Playwright', 'P1', 'Playwright page (new) + automation course'],
  [/sdet/i, 'SDET', 'P1', '/courses/software-testing-course/sdet-course (rebuild)'],
  [/etl/i, 'ETL testing', 'P1', '/courses/software-testing-course/etl-testing'],
  [/api testing|postman/i, 'API testing', 'P1', '/courses/software-testing-course/api-testing'],
  [/selenium|automation test/i, 'Automation testing', 'P1', '/courses/software-testing-course/automation-testing-course'],
  [/mira road|bhayandar|dahisar|borivali|vasai|virar|thane|near me|institute in mumbai/i, 'Local / catchment', 'P1', 'City pages + /mira-road-campus'],
  [/full stack|mern/i, 'Full Stack', 'P2 — product not confirmed', 'Full Stack pillar + stack sub-pages (new)'],
  [/power bi|tableau|excel|data analytics|data analyst|sql|mysql|data engineering|big data/i, 'Analytics / BI', 'P2', 'BI course pages'],
  [/machine learning|deep learning|nlp|data scien|r programming/i, 'Data Science / ML', 'P2', 'DS & ML course pages'],
  [/digital marketing/i, 'Digital Marketing', 'P2 — raised: "digital marketing courses" KD 0.24', 'DM course pages'],
  [/faculty development|fdp|sttp|corporate|industrial visit|train the trainer|campus to corporate|internship programme/i, 'B2B / institutional', 'P2 — high deal value, zero competition', '/services/* pages'],
  [/\bvs\b|career|how to become|good career|duration|best institute|classroom/i, 'Comparison / informational', 'P3', 'Blog — comparison + roadmap cluster'],
  [/cinute|cdpl/i, 'Brand', 'P1 — baseline only', 'Home, /reviews, /mira-road-campus'],
  [/manual testing|software testing|qa /i, 'Core software testing', 'P1', 'Testing hub + manual testing course'],
];

const esc = s => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"';
const rows = kws.map(k => {
  const r = RULES.find(([re]) => re.test(k)) || [null, 'Other', 'P2', ''];
  return [k, r[1], r[2], r[3], '', '', ''];
});
const head = ['keyword', 'cluster', 'priority', 'intended_target_page', 'volume_TO_FILL', 'kd_TO_FILL', 'cpc_TO_FILL_optional'];
fs.writeFileSync(out, [head.map(esc).join(','), ...rows.map(r => r.map(esc).join(','))].join('\n'));

const byCluster = {};
rows.forEach(r => { byCluster[r[1]] = (byCluster[r[1]] || 0) + 1; });
console.log('keywords: ' + rows.length);
Object.entries(byCluster).sort((a, b) => b[1] - a[1]).forEach(([c, n]) => console.log('  ' + String(n).padStart(3) + '  ' + c));
