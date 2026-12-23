// City course pages removed in December 2026, and where each old address now goes.
// next.config.ts turns these into 301 redirects. Keep them: old links and search
// results still point here. A city listed here must not return to COURSE_CITIES
// for the same course until it is taken off this list.

type RemovedPages = { course: string; to: string; cities: readonly string[] };

const REMOVED_PAGES: readonly RemovedPages[] = [
  {
    course: "software-testing",
    to: "/courses/software-testing-course",
    cities: [
      "bengaluru", "delhi", "kolkata", "chennai", "ahmedabad", "pune", "hyderabad", "jaipur", "chandigarh",
      "agartala", "agra", "ajmer", "allahabad", "amravati", "amritsar", "aurangabad", "bhopal",
      "bhubaneswar", "dehradun", "indore", "jodhpur", "kochi", "nagpur", "patna", "surat", "vadodara",
      "thiruvananthapuram", "vijayawada", "visakhapatnam", "ajman", "al-ain", "al-dhannah", "ar-rams",
      "dibba-al-fujairah", "dibba-al-hisn", "dhaid", "fujairah", "hatta", "kalba", "khor-fakkan", "madam",
      "masafi", "al-dhaid", "khorfakkan", "mileiha", "ras-al-khaimah", "umm-al-quwain", "ghayathi",
      "jebel-ali", "liwa-oasis", "madinat-zayed",
    ],
  },
  {
    course: "software-testing",
    to: "/software-testing-course-in-mira-road",
    cities: [
      "virar", "nallasopara", "vasai-road", "naigaon", "bhayandar", "dahisar", "borivali", "kandivali",
    ],
  },
  {
    course: "software-testing",
    to: "/software-testing-course-in-mumbai",
    cities: [
      "malad", "goregaon", "ram-mandir", "jogeshwari", "andheri", "vile-parle", "santacruz", "khar-road",
      "bandra", "mahim", "matunga-road", "dadar", "prabhadevi", "lower-parel", "mahalaxmi", "mumbai-central",
      "grant-road", "charni-road", "marine-lines", "churchgate", "csmt", "masjid", "sandhurst-road",
      "byculla", "chinchpokli", "parel", "matunga", "sion", "kurla", "ghatkopar", "vikhroli", "kanjurmarg",
      "bhandup", "nahur", "mulund", "wadala-road", "chembur", "vashi", "nerul", "seawoods-darave",
      "cbd-belapur", "panvel",
    ],
  },
  {
    course: "software-testing",
    to: "/software-testing-course-in-thane",
    cities: [
      "kalva", "mumbra", "diva", "kalyan",
    ],
  },
  {
    course: "data-science",
    to: "/courses/ds-ml-courses",
    cities: [
      "ahmedabad", "bengaluru", "chennai", "delhi", "hyderabad", "kolkata", "pune", "agra", "ajmer", "akola",
      "aligarh", "amravati", "amritsar", "anand", "asansol", "aurangabad", "bareilly", "belagavi",
      "bhavnagar", "bhopal", "bhubaneswar", "bikaner", "bilaspur", "coimbatore", "cuttack", "dehradun",
      "dhanbad", "durgapur", "faridabad", "ghaziabad", "gorakhpur", "guntur", "gurgaon", "guwahati",
      "gwalior", "hubballidharwad", "indore", "jabalpur", "jaipur", "jalandhar", "jammu", "jamnagar",
      "jamshedpur", "jodhpur", "kanpur", "kochi", "kolhapur", "kollam", "kota", "kozhikode", "kurnool",
      "lucknow", "ludhiana", "madurai", "mangaluru", "meerut", "mysuru", "nagpur", "nashik", "nellore",
      "noida", "patna", "puducherry", "prayagraj", "raipur", "rajkot", "ranchi", "rourkela", "salem",
      "siliguri", "solapur", "srinagar", "surat", "thiruvananthapuram", "thrissur", "tiruchirappalli",
      "tirunelveli", "tirupati", "ujjain", "vadodara", "varanasi", "vijayawada", "visakhapatnam", "warangal",
      "chandigarh",
    ],
  },
  {
    course: "data-science",
    to: "/data-science-course-in-mumbai",
    cities: [
      "csmt", "churchgate", "marine-lines", "charni-road", "grant-road", "mahalaxmi", "lower-parel",
      "elphinstone-road-prabhadevi", "dadar", "matunga-road", "mahim-junction", "bandra", "khar-road",
      "santacruz", "vile-parle", "andheri", "jogeshwari", "ram-mandir", "goregaon", "malad",
      "csmt-chhatrapati-shivaji-maharaj-terminus", "masjid", "sandhurst-road", "byculla", "chinchpokli",
      "currey-road", "parel", "matunga", "sion", "kurla", "vidyavihar", "ghatkopar", "vikhroli",
      "kanjurmarg", "bhandup", "nahur", "mulund", "dockyard-road", "reay-road", "cotton-green", "sewri",
      "wadala-road", "guru-tegh-bahadur-nagar", "chunabhatti", "tilak-nagar", "chembur", "govandi",
      "mankhur", "vashi", "sanpada", "juinagar", "nerul", "seawoodsdarave", "belapur-cbd", "kharghar",
      "mansarovar", "khandeshwar", "panvel", "prabhadevi", "mumbai-central",
    ],
  },
  {
    course: "data-science",
    to: "/data-science-course-in-mira-road",
    cities: [
      "kandivali", "borivali", "dahisar", "bhayandar", "naigaon", "vasai-road", "nala-sopara", "virar",
      "vaitarna", "saphale", "kelve-road", "palghar", "boisar", "vangaon", "dahanu-road",
    ],
  },
  {
    course: "data-science",
    to: "/data-science-course-in-thane",
    cities: [
      "kalwa", "mumbra", "diva", "kopar", "dombivli", "thakurli", "kalyan", "vithalwadi", "ulhasnagar",
      "ambernath", "badlapur", "vangani", "shelu", "neral", "bhivpuri-road", "karjat", "palasdari",
      "khopoli",
    ],
  },
  {
    course: "business-intelligence",
    to: "/courses/bi-courses",
    cities: [
      "ahmedabad", "bengaluru", "chennai", "delhi", "hyderabad", "kolkata", "pune", "agra", "ajmer",
      "aligarh", "amravati", "amritsar", "asansol", "aurangabad", "bareilly", "belgaum", "bhavnagar",
      "bhopal", "bhubaneswar", "bikaner", "bilaspur", "bokaro-steel-city", "chandigarh", "coimbatore",
      "cuttack", "dehradun", "dhanbad", "durg-bhilai-nagar", "durgapur", "erode", "faridabad", "firozabad",
      "ghaziabad", "gorakhpur", "gulbarga", "guntur", "gurgaon", "guwahati", "gwalior", "hubli-dharwad",
      "indore", "jabalpur", "jaipur", "jalandhar", "jammu", "jamnagar", "jamshedpur", "jhansi", "jodhpur",
      "kakinada", "kannur", "kanpur", "kochi", "kollam", "kolhapur", "kozhikode", "kurnool", "lucknow",
      "ludhiana", "madurai", "malappuram", "mangalore", "meerut", "moradabad", "mysore", "nagpur", "nashik",
      "nellore", "noida", "patna", "puducherry", "purulia", "prayagraj", "raipur", "rajkot", "ranchi",
      "rourkela", "salem", "sangli", "siliguri", "solapur", "srinagar", "surat", "thiruvananthapuram",
      "thrissur", "tiruchirappalli", "tirunelveli", "tiruppur", "ujjain", "bijapur", "vadodara", "varanasi",
      "vijayawada", "visakhapatnam", "warangal", "central-line-stations-main-line",
      "harbour-line-stations-csmt-to-panvelgoregaon",
    ],
  },
  {
    course: "business-intelligence",
    to: "/business-intelligence-course-in-mumbai",
    cities: [
      "bhiwandi", "vasai-virar-city", "ambivli", "andheri", "atgaon", "bandra", "bhandup", "bhayandar",
      "bhivpuri-road", "boisar", "borivali", "byculla", "charni-road", "chembur",
      "chhatrapati-shivaji-maharaj-terminus-csmt", "chinchpokli", "churchgate", "cotton-green",
      "currey-road", "dadar", "dahisar", "diva-junction", "dockyard-road", "dombivli", "ghatkopar",
      "gholwad", "goregaon", "goregaon-western-branch-end", "govandi", "grant-road", "jogeshwari",
      "juinagar", "kalwa", "kandivli", "kanjur-marg", "karjat", "kasara-main-line-end", "kelve-road",
      "khadavli", "khandeshwar", "khar-road", "khopoli-karjat-branch-end", "kings-circle", "kopar", "kurla",
      "lower-parel", "lowjee", "mahalaxmi", "mahim-junction", "malad", "mankhurd", "marine-lines", "masjid",
      "matunga", "matunga-road", "mulund", "mumbai-central", "mumbra", "naigaon", "nallasopara",
      "neral-junction", "nerul", "palasdari", "palghar", "panvel-main-branch-end", "parel", "prabhadevi",
      "ram-mandir", "reay-road", "sandhurst-road", "sanpada", "santacruz", "saphale", "seawoodsdarave",
      "sewri", "shahad", "sion", "thakurli", "thansit", "tilak-nagar", "titwala", "umroli", "vaitarna",
      "vashi", "vidyavihar", "vikhroli", "vile-parle", "wadala-road",
    ],
  },
  {
    course: "business-intelligence",
    to: "/mira-road-campus",
    cities: [
      "mira-road",
    ],
  },
  {
    course: "artificial-intelligence",
    to: "/courses/artificial-intelligence-courses",
    cities: [
      "delhi", "kolkata", "chennai", "bengaluru", "hyderabad", "ahmedabad", "pune", "jaipur", "lucknow",
      "kochi", "coimbatore", "chandigarh", "indore", "nagpur", "visakhapatnam", "surat", "bhopal",
      "thiruvananthapuram", "bhubaneswar",
    ],
  },
  {
    course: "artificial-intelligence",
    to: "/artificial-intelligence-course-in-mumbai",
    cities: [
      "churchgate", "marine-lines", "charni-road", "grant-road", "mumbai-central", "mahalaxmi",
      "lower-parel", "elphinstone-road", "dadar", "matunga-road", "mahim-junction", "bandra", "khar-road",
      "santacruz", "vile-parle", "andheri", "jogeshwari", "goregaon", "malad", "kandivali", "borivali",
      "dahisar", "bhayandar", "naigaon", "vasai-road", "virar", "palghar", "dahanu-road",
      "chhatrapati-shivaji-maharaj-terminus", "byculla", "kurla", "ghatkopar", "vikhroli", "sandhurst-road",
      "dockyard-road", "reay-road", "wadala-road", "guru-tegh-bahadur-nagar", "chunabhatti", "tilak-nagar",
      "chembur", "govandi", "mankhur", "vashi", "nerul", "belapur-cbd", "panvel",
    ],
  },
  {
    course: "artificial-intelligence",
    to: "/mira-road-campus",
    cities: [
      "mira-road",
    ],
  },
  {
    course: "artificial-intelligence",
    to: "/artificial-intelligence-course-in-thane",
    cities: [
      "dombivli", "kalyan-junction", "ulhasnagar", "ambernath", "badlapur", "karjat", "khopoli",
    ],
  },
  {
    course: "digital-marketing",
    to: "/courses/digital-marketing-courses",
    cities: [
      "delhi", "bengaluru", "chennai", "hyderabad", "kolkata", "ahmedabad", "pune", "jaipur", "lucknow",
      "chandigarh", "indore", "nagpur", "bhopal", "vadodara", "coimbatore", "kanpur", "patna", "ludhiana",
      "visakhapatnam", "madurai", "kochi", "amritsar", "jodhpur", "vijayawada", "rajkot", "mangalore",
      "dehradun",
    ],
  },
  {
    course: "digital-marketing",
    to: "/digital-marketing-course-in-mumbai",
    cities: [
      "churchgate", "marine-lines", "charni-road", "grant-road", "mumbai-central", "dadar", "matunga-road",
      "mahim-jn", "bandra", "khar-road", "santacruz", "vile-parle", "andheri", "jogeshwari", "ram-mandir",
      "goregaon", "malad", "csmt", "masjid", "sandhurst-road", "byculla", "chinchpokli", "currey-road",
      "parel", "matunga", "sion", "kurla", "vidyavihar", "ghatkopar", "vikhroli", "kanjur-marg", "bhandup",
      "nahur", "mulund", "dockyard-road", "kings-circle", "reay-road", "cotton-green", "sewri",
      "wadala-road", "vashi", "sanpada", "juinagar", "nerul", "seawoods-darave", "belapur", "kharghar",
      "mansarovar", "khandeshwar", "panvel",
    ],
  },
  {
    course: "digital-marketing",
    to: "/digital-marketing-course-in-mira-road",
    cities: [
      "kandivali", "borivali", "dahisar", "bhayandar", "naigaon", "vasai-road", "nalasopara", "virar",
      "vaitarna", "saphale", "kelve-road", "palghar", "umroli", "boisar", "vangaon", "dahanu-road",
    ],
  },
  {
    course: "digital-marketing",
    to: "/digital-marketing-course-in-thane",
    cities: [
      "kalva", "mumbra", "diva-junction", "kopar", "dombivli", "thakurli", "kalyan-junction",
    ],
  },
];

/** One rule per group; matches both the -course-in- and -courses-in- spellings. */
export const removedPageRedirects = REMOVED_PAGES.map(({ course, to, cities }) => ({
  source: `/${course}-:kind(course|courses)-in-:city(${cities.join("|")})`,
  destination: to,
  statusCode: 301 as const,
}));
