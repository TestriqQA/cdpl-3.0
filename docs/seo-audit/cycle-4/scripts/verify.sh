#!/usr/bin/env bash
# Cycle 4 acceptance checks. Read-only — fetches public URLs, changes nothing.
# Usage:  bash docs/seo-audit/cycle-4/scripts/verify.sh
# Exit 0 if every check passes, 1 otherwise.

set -uo pipefail
SITE="https://www.cinutedigital.com"
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DATA="$HERE/../data"
PASS=0; FAIL=0

ok()   { printf '  \033[32mPASS\033[0m  %s\n' "$1"; PASS=$((PASS+1)); }
bad()  { printf '  \033[31mFAIL\033[0m  %s\n' "$1"; FAIL=$((FAIL+1)); }
head_() { printf '\n== %s ==\n' "$1"; }

code()    { curl -s -o /dev/null -w '%{http_code}'    -A "$UA" --max-time 30 "$1"; }
codeL()   { curl -sL -o /dev/null -w '%{http_code}'   -A "$UA" --max-time 30 "$1"; }
hops()    { curl -sL -o /dev/null -w '%{num_redirects}' -A "$UA" --max-time 30 "$1"; }
final()   { curl -sL -o /dev/null -w '%{url_effective}' -A "$UA" --max-time 30 "$1"; }

# Fetch a URL into a temp FILE (not a shell variable) and leave the path in $BODY_FILE.
# Returns 1 if the fetch failed or came back implausibly small, so that a timeout can
# never be mistaken for "pattern absent".
BODY_FILE=""
MIN_BYTES=2000
fetch() {
  [ -n "$BODY_FILE" ] && rm -f "$BODY_FILE"
  BODY_FILE=$(mktemp)
  if ! curl -sL -A "$UA" --max-time 60 --retry 2 --retry-delay 2 -o "$BODY_FILE" "$1"; then
    rm -f "$BODY_FILE"; BODY_FILE=""; return 1
  fi
  local sz; sz=$(wc -c < "$BODY_FILE")
  if [ "$sz" -lt "$MIN_BYTES" ]; then rm -f "$BODY_FILE"; BODY_FILE=""; return 1; fi
  return 0
}

# Grep a fetched page. $1 url, $2 regex, $3 label, $4 = "absent" (default) or "present".
#
# NOTE: greps the FILE, never a pipe. `set -o pipefail` + `grep -q` is a trap —
# grep exits as soon as it matches, printf dies on SIGPIPE, and the pipeline reports
# failure, so every pattern looks absent and every check falsely passes.
check_body() {
  local url="$1" re="$2" label="$3" want="${4:-absent}" n
  if ! fetch "$url"; then
    bad "$label — COULD NOT FETCH $url (unverified, not a pass)"
    return
  fi
  n=$(grep -ciE "$re" "$BODY_FILE" || true)
  rm -f "$BODY_FILE"; BODY_FILE=""
  if [ "${n:-0}" -gt 0 ]; then
    if [ "$want" = "present" ]; then ok "$label"; else bad "$label — found $n occurrence(s)"; fi
  else
    if [ "$want" = "present" ]; then bad "$label — pattern not found"; else ok "$label"; fi
  fi
}

# ---------------------------------------------------------------- C4-01
head_ "C4-01  dynamic routes must 404 on unknown slugs"
for r in /blog/does-not-exist-c4test \
         /blog/category/does-not-exist-c4test \
         /blog/author/does-not-exist-c4test \
         /events/does-not-exist-c4test \
         /mock-test/does-not-exist-c4test; do
  c=$(codeL "$SITE$r")
  [ "$c" = "404" ] && ok "$r -> 404" || bad "$r -> $c (expected 404)"
done
check_body "$SITE/blog/does-not-exist-c4test" '<link[^>]+rel="canonical"[^>]+href="https://www.cinutedigital.com/?"' "404 page emits no home-page canonical"

# ---------------------------------------------------------------- C4-41a
head_ "C4-41a  /blog/post/* must 301 to /blog/*"
if [ -f "$DATA/legacy-blog-urls-2026-11-25.csv" ]; then
  n=0
  while IFS= read -r p; do
    [ -z "$p" ] && continue
    n=$((n+1)); [ "$n" -gt 10 ] && break
    c=$(code "$SITE$p"); f=$(final "$SITE$p"); fc=$(codeL "$SITE$p")
    want="$SITE/blog/${p#/blog/post/}"
    if { [ "$c" = "301" ] || [ "$c" = "308" ]; } && [ "$f" = "$want" ] && [ "$fc" = "200" ]; then
      ok "$p -> 301 -> 200"
    else
      bad "$p -> code=$c final=$f finalcode=$fc (want 301 -> $want -> 200)"
    fi
  done < <(awk -F'","' 'NR>1{gsub(/^"/,"",$1); print $1}' "$DATA/legacy-blog-urls-2026-11-25.csv")
else
  bad "legacy-blog-urls CSV not found at $DATA"
fi

# ---------------------------------------------------------------- C4-41b
head_ "C4-41b  /event/ and /event-venue/ must not 404"
for r in /event-venue/cinute-digital-pvt-ltd \
         /event-venue/vidyavardhinis-college-of-engineering-and-technology \
         /event/1-day-program-at-universal-college-of-engineering-on-it-trends-and-opportunities; do
  c=$(codeL "$SITE$r")
  [ "$c" = "404" ] && bad "$r -> 404" || ok "$r -> $c"
done

# ---------------------------------------------------------------- C4-39
head_ "C4-39  14 legacy course URLs must 301; 4 others must stay as they are"
if [ -f "$DATA/legacy-course-urls-2026-11-25.csv" ]; then
  while IFS= read -r line; do
    p=$(printf '%s' "$line" | awk -F'","' '{gsub(/^"/,"",$1); print $1}')
    t=$(printf '%s' "$line" | awk -F'","' '{print $4}')
    [ -z "$p" ] && continue
    fc=$(codeL "$SITE$p"); h=$(hops "$SITE$p")
    if [ "$fc" = "200" ]; then
      [ "$h" -le 3 ] && ok "$p -> 200 ($h hops)" || bad "$p -> 200 but $h hops"
    else
      bad "$p -> $fc (expected 200 after redirect, target $t)"
    fi
  done < <(tail -n +2 "$DATA/legacy-course-urls-2026-11-25.csv")
else
  bad "legacy-course-urls CSV not found at $DATA"
fi

# ---------------------------------------------------------------- C4-06
head_ "C4-06  campus page indexable and in the sitemap"
check_body "$SITE/mira-road-campus" \
  '<meta[^>]+name="robots"[^>]*content="[^"]*noindex' \
  "/mira-road-campus has no noindex"
check_body "$SITE/sitemap.xml" '/mira-road-campus' \
  "/mira-road-campus present in sitemap.xml" present

# ---------------------------------------------------------------- C4-02
head_ "C4-02  no self-applied AggregateRating"
for r in / /reviews /cookies-policy /courses/software-testing-course/manual-testing-course; do
  check_body "$SITE$r" '"aggregateRating"' "$r clean of aggregateRating"
done

# ---------------------------------------------------------------- C4-36
head_ "C4-36  no superseded '+ GST' pricing copy"
check_body "$SITE/courses/software-testing-course/manual-testing-course" \
  '1[58],?000[^<]{0,24}GST' \
  "manual-testing-course free of the old + GST fees"

# ---------------------------------------------------------------- C4-40 (closed 1 Dec — regression guard)
head_ "C4-40  expired Deloitte listing must keep redirecting to /jobs/live-jobs"
for u in "$SITE/jobs/live-jobs/deloitte-data-analyst-intern-mumbai" \
         "$SITE/jobs/live-jobs/deloitte-data-analyst-intern-mumbai?jobId=deloitte-data-analyst-intern-mumbai"; do
  c=$(code "$u"); f=$(final "$u")
  if { [ "$c" = "301" ] || [ "$c" = "308" ]; } && [ "${f%/}" = "$SITE/jobs/live-jobs" ]; then ok "${u#$SITE} -> $c /jobs/live-jobs"
  else bad "${u#$SITE} -> $c (final $f), expected 301/308 to /jobs/live-jobs"; fi
done

# ---------------------------------------------------------------- C4-42 (added 1 Dec)
head_ "C4-42  SDET page must be linked from the testing pages"
for p in /courses/software-testing-course \
         /courses/software-testing-course/advance-software-testing \
         /courses/software-testing-course/automation-testing-course; do
  check_body "$SITE$p" 'href="/courses/software-testing-course/sdet-course"' "$p links to /sdet-course" present
done

# ---------------------------------------------------------------- C4-43 (added 1 Dec)
head_ "C4-43  no slug with a leading space"
check_body "$SITE/sitemap.xml" '<loc>[^<]*/blog/ ' "sitemap.xml has no URL with a space"
c=$(code "$SITE/blog/%20what-is-selenium-webdriver-beginners-guide")
{ [ "$c" = "301" ] || [ "$c" = "308" ]; } && ok "/blog/%20what-is-selenium… -> $c" || bad "/blog/%20what-is-selenium… -> $c (expected 301/308)"
check_body "$SITE/blog/what-is-selenium-webdriver-beginners-guide" 'Post Not Found' \
  "clean Selenium URL serves the real post"

# ---------------------------------------------------------------- regression
head_ "Regression  every sitemap URL still returns 200"
if [ -f "$DATA/cdpl-sitemap-2026-11-24.txt" ]; then
  basefile="$DATA/cdpl-sitemap-2026-11-24.txt"
  total=$(grep -c . "$basefile")
  broken=$(xargs -a "$basefile" -P 8 -I{} \
    bash -c 'c=$(curl -sL -o /dev/null -w "%{http_code}" -A "'"$UA"'" --max-time 25 "{}"); [ "$c" = "200" ] || echo "{} -> $c"' )
  if [ -z "$broken" ]; then
    ok "all $total sitemap URLs return 200"
  else
    bad "non-200 sitemap URLs:"; printf '%s\n' "$broken" | sed 's/^/        /'
  fi
else
  bad "sitemap list not found at $DATA"
fi

printf '\n=========================================\n'
printf '  PASS: %d    FAIL: %d\n' "$PASS" "$FAIL"
printf '=========================================\n'
[ "$FAIL" -eq 0 ]
