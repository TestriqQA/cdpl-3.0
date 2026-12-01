const fs = require('fs');
const D = process.argv[2];
const sets = [
  ['Besant', 'besant-urls.txt', 'besanttechnologies.com'],
  ['TryCatch', 'tc-urls.txt', 'trycatchclasses.com'],
  ['GreatLearning', 'gl-urls.txt', 'mygreatlearning.com'],
  ['RahulShetty', 'rsa-urls.txt', 'rahulshettyacademy.com'],
  ['NareshIT', 'nit-urls.txt', 'nareshit.com'],
];
const CITIES = ['mumbai', 'pune', 'thane', 'bangalore', 'bengaluru', 'chennai', 'hyderabad', 'delhi', 'kolkata', 'ahmedabad', 'noida', 'gurgaon', 'coimbatore', 'jaipur', 'nagpur', 'indore', 'kochi', 'andheri', 'borivali', 'dadar', 'nerul', 'kalyan', 'velachery', 'tambaram', 'omr', 'anna-nagar', 'btm', 'marathahalli', 'jayanagar', 'electronic-city', 'rajajinagar', 'ameerpet', 'kukatpally', 'mira-road', 'vashi', 'dombivli', 'navi-mumbai', 'pimpri', 'chinchwad', 'katraj', 'nashik', 'lucknow', 'bhopal', 'surat', 'vadodara', 'chandigarh'];
const TOPICS = {
  'full-stack': /full[-_]?stack|mern|mean\b/i,
  'software-testing': /testing|qa\b|selenium|playwright|cypress|appium|istqb|sdet|automation/i,
  'data-science-ai': /data[-_]?science|machine[-_]?learning|\bai\b|artificial[-_]intelligence|deep[-_]learning|gen[-_]?ai|llm|nlp/i,
  'data-analytics-bi': /data[-_]?anal|power[-_]?bi|tableau|business[-_]intelligence|excel\b|sql\b/i,
  'digital-marketing': /digital[-_]?marketing|\bseo\b|social[-_]media|google[-_]ads/i,
  'devops-cloud': /devops|aws|azure|docker|kubernetes|cloud/i,
  'cyber-security': /cyber|security|ethical[-_]hack/i,
  'programming': /\bjava\b|python|javascript|\bc\+\+|\bdotnet|\.net|react|angular|node/i,
};
for (const [name, file, host] of sets) {
  let urls = [];
  try { urls = fs.readFileSync(D + '/comp/' + file, 'utf8').trim().split(/\r?\n/).filter(Boolean); } catch (e) { console.log('MISSING', file); continue; }
  urls = [...new Set(urls)];
  const path = u => u.replace(/^https?:\/\/[^/]+/, '') || '/';
  const blog = urls.filter(u => /\/blog|\/tutorial|\/article|\/post\//i.test(u));
  const iq = urls.filter(u => /interview[-_]question/i.test(u));
  const vs = urls.filter(u => /[-_]vs[-_]/i.test(u));
  const salary = urls.filter(u => /salary/i.test(u));
  const roadmap = urls.filter(u => /roadmap|career[-_]path/i.test(u));
  const fees = urls.filter(u => /fees|fee[-_]structure|cost\b|price/i.test(u));
  const cityUrls = urls.filter(u => CITIES.some(c => new RegExp('(^|[-/])' + c + '([-/]|$)').test(path(u).toLowerCase())));
  console.log('\n===== ' + name + '  (' + urls.length + ' unique URLs from sitemaps) =====');
  console.log('blog/tutorial/article: ' + blog.length + ' | interview-question: ' + iq.length + ' | "X vs Y": ' + vs.length + ' | salary: ' + salary.length + ' | roadmap/career-path: ' + roadmap.length + ' | fees/cost: ' + fees.length);
  console.log('city-bearing URLs: ' + cityUrls.length);
  const cityCount = {};
  cityUrls.forEach(u => CITIES.forEach(c => { if (new RegExp('(^|[-/])' + c + '([-/]|$)').test(path(u).toLowerCase())) cityCount[c] = (cityCount[c] || 0) + 1; }));
  const topCities = Object.entries(cityCount).sort((a, b) => b[1] - a[1]).slice(0, 12);
  if (topCities.length) console.log('top cities: ' + topCities.map(([c, n]) => c + '(' + n + ')').join(', '));
  console.log('-- topic coverage (URL count):');
  Object.entries(TOPICS).forEach(([t, re]) => {
    const m = urls.filter(u => re.test(path(u)));
    if (m.length) console.log('   ' + t.padEnd(18) + String(m.length).padStart(5));
  });
  const fsUrls = urls.filter(u => TOPICS['full-stack'].test(path(u)) && !/\/blog|\/tutorial|\/article/i.test(u));
  console.log('-- full-stack non-blog URLs (' + fsUrls.length + ', first 14):');
  fsUrls.slice(0, 14).forEach(u => console.log('   ' + path(u)));
  const depth = {};
  urls.forEach(u => { const d = path(u).split('/').filter(Boolean).length; depth[d] = (depth[d] || 0) + 1; });
  console.log('-- URL depth: ' + Object.entries(depth).sort((a, b) => a[0] - b[0]).map(([d, n]) => 'L' + d + '=' + n).join(' '));
  if (fees.length) { console.log('-- fee/cost URLs (first 8):'); fees.slice(0, 8).forEach(u => console.log('   ' + path(u))); }
  if (iq.length) { console.log('-- interview-question URLs (first 8):'); iq.slice(0, 8).forEach(u => console.log('   ' + path(u))); }
}
