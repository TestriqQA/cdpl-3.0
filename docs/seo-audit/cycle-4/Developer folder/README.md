# docs/seo-audit/cycle-4 — Organic Growth Strategy

**Produced:** 24 November 2026
**Site:** https://www.cinutedigital.com/
**Scope:** SEO + AEO + GEO growth strategy benchmarked against Naresh IT, Besant Technologies, TryCatch Classes, Great Learning and Rahul Shetty Academy.

## Read in this order

| # | Document | Covers |
|---|---|---|
| 00 | [00-executive-summary.md](00-executive-summary.md) | What changed since Cycle 3, top findings, the five moves that matter |
| 01 | [01-business-website-analysis.md](01-business-website-analysis.md) | What CDPL actually sells, verified from code and live site |
| 02 | [02-competitor-analysis.md](02-competitor-analysis.md) | The five named competitors, one by one |
| 03 | [03-competitor-comparison-matrix.md](03-competitor-comparison-matrix.md) | Side-by-side matrix + where to compete and where not to |
| 04 | [04-keyword-gap.md](04-keyword-gap.md) | Content and keyword patterns competitors own that CDPL lacks |
| 05 | [05-technical-seo-audit.md](05-technical-seo-audit.md) | Crawl, index, schema, performance — 217 URLs fetched live |
| 06 | [06-onpage-audit.md](06-onpage-audit.md) | URL-wise on-page audit + page-wise rewrite table |
| 07 | [07-content-gap.md](07-content-gap.md) | Pages to create / improve / merge, with specs |
| 08 | [08-keyword-research-mapping.md](08-keyword-research-mapping.md) | Keyword clusters, intent, keyword→URL map, cannibalisation rules — **with real volume and KD for 150 keywords**, and the priority re-ordering they forced |
| 09 | [09-full-stack-course-strategy.md](09-full-stack-course-strategy.md) | Full Stack Development launch: page spec, schema, AEO, CTAs |
| 10 | [10-content-calendar-90-day.md](10-content-calendar-90-day.md) | 90-day editorial calendar |
| 11 | [11-offpage-strategy.md](11-offpage-strategy.md) | Link and mention acquisition, monthly plan |
| 12 | [12-aeo-strategy.md](12-aeo-strategy.md) | Question clusters and answer formats |
| 13 | [13-geo-strategy.md](13-geo-strategy.md) | AI-answer visibility: entity consistency, citation levers, measurement |
| 14 | [14-local-seo.md](14-local-seo.md) | GBP, citations, city-page policy for a Mira Road campus |
| 15 | [15-cro.md](15-cro.md) | Enquiry conversion and lead tracking |
| 16 | [16-developer-requirements.md](16-developer-requirements.md) | Ticket list for the developer, with acceptance criteria |
| 17 | [17-kpi-reporting.md](17-kpi-reporting.md) | KPI framework and monthly report format |
| 18 | [18-roadmap-90-day.md](18-roadmap-90-day.md) | Prioritised 90-day execution plan with owners |
| 19 | [19-pricing-and-batches-spec.md](19-pricing-and-batches-spec.md) | **Real course prices, trainers and job profiles from `CDPL course Details & Fees.xlsx` (13 sheets, 25 Nov)**, the GST and mode decisions, the asterisk/disclaimer UX, the price-version resolution, **the 14 dead legacy URLs**, and the Sanity field reference for prices and batches |
| 20 | [20-report-xlsx-findings.md](20-report-xlsx-findings.md) | **`CDPL Report.xlsx`:** real keyword volumes, the 52-query AI-visibility baseline (1.3/10), a 17-provider price benchmark, the 20-point competitor gap matrix, Lighthouse data — **and a correction to this cycle's course-fee finding** |
| **21** | **[21-open-decisions.md](21-open-decisions.md)** | **Every question Management still needs to answer**, each with a recommended answer. **This is the document to take into a decision meeting** |
| **22** | **[22-measurement-baseline.md](22-measurement-baseline.md)** | **The real numbers, at last.** Search Console, GA4, backlinks and Google Business Profile — **course intent converts at 0.10%**, **20% of all sessions land on a 404**, 54% of clicks come from one expired job listing, 83% of backlink anchors are link-spam adverts, and the GBP is found through the course queries the website is not. **Read this before acting on 08 or 10** |
| **23** | **[23-developer-handover.md](23-developer-handover.md)** | 👷 **The single document to give the developer.** Every ticket, in build order, self-contained — the problem, the change, and `curl`-testable acceptance criteria. Includes the Sanity schema for prices and batches, the full redirect maps, and what is blocked on Management. Paired with `scripts/verify.sh` |
| **25** | **[25-data-science-local-pages.md](25-data-science-local-pages.md)** | ✍️ **Ready-to-publish copy** for the three Data Science local pages that stay (Mira Road, Mumbai, Thane), the keyword-ownership map, the false claims to remove first, and the redirect plan for 8 city pages (ticket C4-44) |
| **26** | **[26-cyber-security-soc-page.md](26-cyber-security-soc-page.md)** | ✍️ **New page.** Ready-to-publish copy and spec for the Cyber Security & SOC Analyst course: competitor gaps, keyword map, 13 FAQs, schema, build list (ticket C4-45), brochure errors to fix, and the seven answers needed from Management |
| **27** | **[27-cyber-brochure-corrections.md](27-cyber-brochure-corrections.md)** | 🎨 **For the brochure designer.** Page-by-page replacement text for the cyber security PDF, picture fixes, proposed Modules 1–4 for approval, and five questions before printing |
| **28** | **[28-category-pages-seo-audit.md](28-category-pages-seo-audit.md)** | 🔎 **SEO audit of the six course category pages.** Scores, competitor and keyword gap tables, stuffing and duplicate reports, new titles and outlines, P0–P3 plan. Start with the wrong course facts on the AI page, which are also live |
| **29** | **[29-category-pages-developer-handover.md](29-category-pages-developer-handover.md)** | 🛠 **For the developer.** Line-by-line find-and-replace for the P0 fixes on the six category pages, the schema fix, new titles and descriptions, and a test checklist |
| data | [data/](../data/) | Live crawl CSV (217 URLs), the 151-keyword volume/KD CSV, the course price/trainer CSV, **the 14-dead-URL redirect map**, **72 job profiles**, sitemaps, competitor URL sets, method log |

## Evidence labelling

Every material claim carries one of:

- **VERIFIED** — observed directly in this cycle (live HTTP fetch, HTML/schema inspection, sitemap, repository source) or in a dated earlier cycle that is cited.
- **INFERRED** — a judgement drawn from verified evidence, with the reasoning stated.
- **NEEDS DATA** — requires a tool or an export this cycle did not have. [data/method-and-data-gaps.md](../data/method-and-data-gaps.md) lists exactly what to send.

No search volume, keyword difficulty, backlink count, ranking position, traffic estimate or AI-citation count is invented anywhere in this cycle. Where the brief asks for a figure that needs Semrush, Ahrefs, Google Keyword Planner, GSC or GA4, the cell reads *Data not available – requires tool verification*.

**✅ Search volume and keyword difficulty arrived on 24 November** for 150 keywords and are reproduced exactly as supplied in [08](08-keyword-research-mapping.md), [10](10-content-calendar-90-day.md) and [data/keyword-volume-filled-2026-11-24.csv](../data/keyword-volume-filled-2026-11-24.csv). `n/a` is kept as `n/a`, never rounded to zero — and [08 §8](08-keyword-research-mapping.md) shows why that distinction matters.

**✅ Rankings, clicks, impressions, backlinks and local data arrived on 25 November** — 16 months of Search Console, a Semrush backlink export and a link-gap matrix, and Google Business Profile. All of it is in **[22-measurement-baseline.md](22-measurement-baseline.md)**, which is now the first place to check any claim about how the site actually performs.

**Still NEEDS DATA:** GA4 **filtered to organic** over 13 months (the supplied export is All Users over 28 days), field Core Web Vitals, the GSC Links and Coverage reports, and AI-assistant citation checks.

## Relationship to earlier cycles

| Cycle | Date | Branch | What it holds |
|---|---|---|---|
| 1 | May 2026 | `seo-audit/cycle-1-discovery` | 14-phase discovery audit, 205-entry fix backlog, off-page plan, directory playbooks, disavow list |
| 2 | May–Jun 2026 | `fix/*` branches → `develop` → `main` | 42 shipped fixes (schema parity, caching, redirects, non-defensible-stat cleanup) |
| 3 | 9 Nov 2026 | **uncommitted — `stash@{0}`** | Full re-verification with real GSC + GA4 data: 2,800-URL inventory, per-URL decision matrix, StarAgile/NetTech/NareshIT/Itvedant analysis, Full Stack blueprint, local SEO, 38 dev tickets, KPI plan |
| 4 | 24 Nov 2026 | `seo-audit/cycle-4-growth-strategy` | This folder |

Cycle 4 **builds on Cycle 3 rather than repeating it.** Where Cycle 3 already established a fact with GSC/GA4 data this cycle does not have, that figure is cited with its date and marked as Cycle 3's. Where Cycle 3's conclusion is now out of date, this cycle says so explicitly — several course-page findings changed between 9 and 24 November.

### ⚠ Cycle 3 is not committed

Cycle 3's nine documents and its 2,800-row inventory exist only inside a git stash. A dropped stash loses them. To put them on a branch:

```powershell
git stash show -p "stash@{0}" -- docs/seo-audit/cycle-3 | git apply
```

Run that from a branch created for the purpose, review, then commit. Nothing in Cycle 4 modifies or relies on restoring it — Cycle 4 quotes what it needs — but the work is worth keeping.

## Reproducing this cycle's crawl

The extraction scripts used (`extract.js`, `analyze.js`, `comp-class.js`, `anatomy.js`) need only Node 22, no Sanity token and no build. They fetch public HTML over HTTPS and parse it. See [data/method-and-data-gaps.md](../data/method-and-data-gaps.md) for the exact commands and what each column in the CSV means.

## Constraints respected

- No code changed and nothing on the live site touched — this cycle is documentation only. Implementation work is specified for the developer in [16-developer-requirements.md](16-developer-requirements.md).
- No `next build` and no `ANALYZE=true` run locally, per `CLAUDE.md`.
- No claim of first-page rankings or a guaranteed traffic figure anywhere.
- No recommendation to publish a statistic, review, rating, placement rate or course fact that CDPL cannot substantiate.
