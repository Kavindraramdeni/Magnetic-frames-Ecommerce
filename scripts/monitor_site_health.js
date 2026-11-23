import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const REPORT_DIR = path.join(ROOT_DIR, 'kria-ai', 'reports');

const TARGET_DOMAIN = 'https://kriatech.in';

async function fetchWithTiming(url, options = {}) {
  const start = Date.now();
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        'User-Agent': 'KRIA-Tech-HealthMonitor/2.0 (+https://kriatech.in)',
        ...(options.headers || {})
      }
    });
    const latency = Date.now() - start;
    return { ok: true, status: res.status, latency, res };
  } catch (err) {
    const latency = Date.now() - start;
    return { ok: false, error: err.message, latency, status: 0 };
  }
}

async function runHealthMonitor() {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] Starting Automated Website Health & SEO Monitor for ${TARGET_DOMAIN}...`);

  const results = {
    timestamp,
    domain: TARGET_DOMAIN,
    overallStatus: 'PASS',
    checks: {},
    seo: {},
    issues: [],
    metrics: {}
  };

  // 1. Endpoint Availability & Latency
  console.log('-> Checking Core Endpoints...');
  const endpoints = [
    { key: 'homepage', url: `${TARGET_DOMAIN}/` },
    { key: 'sitemap', url: `${TARGET_DOMAIN}/sitemap.xml` },
    { key: 'robots', url: `${TARGET_DOMAIN}/robots.txt` },
    { key: 'gsc_verification', url: `${TARGET_DOMAIN}/google81c247d102102a90.html` }
  ];

  for (const ep of endpoints) {
    const res = await fetchWithTiming(ep.url);
    results.checks[ep.key] = {
      url: ep.url,
      status: res.status,
      latencyMs: res.latency,
      healthy: res.status === 200
    };
    if (res.status !== 200) {
      results.overallStatus = 'FAIL';
      results.issues.push(`Endpoint ${ep.key} (${ep.url}) returned HTTP ${res.status || 'ERROR: ' + res.error}`);
    }
  }

  // 2. Core Asset Checks
  console.log('-> Checking Critical Brand & SEO Assets...');
  const assets = [
    { key: 'logo_png', url: `${TARGET_DOMAIN}/images/kria_logo_official.png` },
    { key: 'starter_kit_img', url: `${TARGET_DOMAIN}/images/starter_kit_complete_fridge_collection.jpg` },
    { key: 'favicon', url: `${TARGET_DOMAIN}/favicon.ico` }
  ];

  for (const a of assets) {
    const res = await fetchWithTiming(a.url, { method: 'HEAD' });
    results.checks[a.key] = {
      url: a.url,
      status: res.status,
      latencyMs: res.latency,
      healthy: res.status === 200
    };
    if (res.status !== 200) {
      results.issues.push(`Asset ${a.key} (${a.url}) returned HTTP ${res.status}`);
    }
  }

  // 3. Deep Homepage SEO & Content Inspection
  console.log('-> Inspecting Homepage SEO Markup & Schema...');
  const homeRes = await fetchWithTiming(`${TARGET_DOMAIN}/`);
  if (homeRes.ok && homeRes.res) {
    const html = await homeRes.res.text();
    results.metrics.htmlSizeBytes = html.length;

    // Title
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : null;
    results.seo.title = {
      value: title,
      length: title ? title.length : 0,
      healthy: !!title && title.includes('KRIA Tech')
    };
    if (!results.seo.title.healthy) {
      results.issues.push('Missing or invalid <title> tag on homepage');
    }

    // Meta Description
    const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
    const description = descMatch ? descMatch[1].trim() : null;
    results.seo.description = {
      value: description,
      length: description ? description.length : 0,
      healthy: !!description && description.length > 50
    };
    if (!results.seo.description.healthy) {
      results.issues.push('Missing or too short meta description');
    }

    // Canonical
    const canonMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
    const canonical = canonMatch ? canonMatch[1].trim() : null;
    results.seo.canonical = {
      value: canonical,
      healthy: canonical === `${TARGET_DOMAIN}/`
    };
    if (!results.seo.canonical.healthy) {
      results.issues.push(`Canonical URL mismatch: expected ${TARGET_DOMAIN}/, found ${canonical}`);
    }

    // OpenGraph
    const ogImageMatch = html.match(/<meta\s+property=["']og:image["']\s+content=["']([^"']+)["']/i);
    results.seo.ogImage = {
      value: ogImageMatch ? ogImageMatch[1].trim() : null,
      healthy: !!ogImageMatch
    };

    // Pre-Hydration & Fallback checks
    results.seo.hasLuxuryLoader = html.includes('kriaSpin') || html.includes('Luxury Pre-Hydration Loading Screen');
    results.seo.hasNoscriptSEO = html.includes('<noscript>') && (html.includes('<h1>') || html.includes('<h1 '));

    // Structured Data (JSON-LD)
    const jsonLdBlocks = [...html.matchAll(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi)];
    results.seo.jsonLdCount = jsonLdBlocks.length;
    results.seo.schemasFound = [];

    jsonLdBlocks.forEach((block, idx) => {
      try {
        const parsed = JSON.parse(block[1]);
        if (parsed['@graph']) {
          parsed['@graph'].forEach(item => {
            const t = Array.isArray(item['@type']) ? item['@type'].join('+') : item['@type'];
            results.seo.schemasFound.push(t);
          });
        } else if (parsed['@type']) {
          results.seo.schemasFound.push(parsed['@type']);
        }
      } catch (e) {
        results.issues.push(`JSON-LD block #${idx + 1} has JSON parse syntax error: ${e.message}`);
      }
    });

    results.seo.schemaHealthy = results.seo.schemasFound.length >= 3;
    if (!results.seo.schemaHealthy) {
      results.issues.push('Incomplete JSON-LD schema graph detected');
    }
  }

  // 4. Sitemap Validation
  console.log('-> Validating XML Sitemap Rules...');
  const sitemapRes = await fetchWithTiming(`${TARGET_DOMAIN}/sitemap.xml`);
  if (sitemapRes.ok && sitemapRes.res) {
    const sitemapText = await sitemapRes.res.text();
    const hasHashFragments = sitemapText.includes('/#');
    results.seo.sitemapHasHash = hasHashFragments;
    if (hasHashFragments) {
      results.issues.push('Sitemap contains hash fragments (#), violates Google Search guidelines');
    }
    const locMatches = [...sitemapText.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
    results.seo.sitemapUrlCount = locMatches.length;
    results.seo.sitemapUrls = locMatches;
  }

  if (results.issues.length > 0 && results.overallStatus === 'PASS') {
    results.overallStatus = 'WARNING';
  }

  // 5. Output Markdown Report
  const mdReport = `# KRIA Tech — Live Website Health & SEO Monitor

**Run Timestamp:** ${timestamp}  
**Monitored Domain:** [${TARGET_DOMAIN}](${TARGET_DOMAIN})  
**Overall Status:** ${results.overallStatus === 'PASS' ? '🟢 PASS (All Systems Operational)' : results.overallStatus === 'WARNING' ? '🟡 WARNING (Operational with Notes)' : '🔴 CRITICAL FAILURE'}

---

## 1. Core Endpoints & Response Latency

| Endpoint | HTTP Status | Response Time | Status |
| :--- | :---: | :---: | :---: |
| **Homepage (\`/\`)** | \`${results.checks.homepage?.status}\` | ${results.checks.homepage?.latencyMs} ms | ${results.checks.homepage?.healthy ? '✅ Healthy' : '❌ Issue'} |
| **XML Sitemap (\`/sitemap.xml\`)** | \`${results.checks.sitemap?.status}\` | ${results.checks.sitemap?.latencyMs} ms | ${results.checks.sitemap?.healthy ? '✅ Healthy' : '❌ Issue'} |
| **Robots Directives (\`/robots.txt\`)** | \`${results.checks.robots?.status}\` | ${results.checks.robots?.latencyMs} ms | ${results.checks.robots?.healthy ? '✅ Healthy' : '❌ Issue'} |
| **Google Search Console Verification** | \`${results.checks.gsc_verification?.status}\` | ${results.checks.gsc_verification?.latencyMs} ms | ${results.checks.gsc_verification?.healthy ? '✅ Verified' : '❌ Unreachable'} |

---

## 2. Critical Media & Brand Assets

| Asset | Target Path | HTTP Status | Status |
| :--- | :--- | :---: | :---: |
| **Official Logo** | \`/images/kria_logo_official.png\` | \`${results.checks.logo_png?.status}\` | ${results.checks.logo_png?.healthy ? '✅ Loaded' : '❌ Missing'} |
| **Starter Kit Visual** | \`/images/starter_kit_complete_fridge_collection.jpg\` | \`${results.checks.starter_kit_img?.status}\` | ${results.checks.starter_kit_img?.healthy ? '✅ Loaded' : '❌ Missing'} |
| **Browser Favicon** | \`/favicon.ico\` | \`${results.checks.favicon?.status}\` | ${results.checks.favicon?.healthy ? '✅ Loaded' : '❌ Missing'} |

---

## 3. SEO, Indexability & Structured Data

* **Title Tag:** \`${results.seo.title?.value || 'N/A'}\` (${results.seo.title?.length} chars) — ${results.seo.title?.healthy ? '✅ Optimized' : '⚠️ Review'}
* **Meta Description:** \`${results.seo.description?.value || 'N/A'}\` (${results.seo.description?.length} chars) — ${results.seo.description?.healthy ? '✅ Strong' : '⚠️ Review'}
* **Canonical URL:** \`${results.seo.canonical?.value}\` — ${results.seo.canonical?.healthy ? '✅ Exact Match' : '❌ Mismatch'}
* **OpenGraph Image:** \`${results.seo.ogImage?.value}\` — ${results.seo.ogImage?.healthy ? '✅ Active' : '❌ Missing'}
* **Luxury Splash Screen:** ${results.seo.hasLuxuryLoader ? '✅ Active (No plain-text FOUC)' : '⚠️ Missing'}
* **Crawler SEO Fallback (\`<noscript>\`):** ${results.seo.hasNoscriptSEO ? '✅ Active (Full semantic H1 & specs indexed)' : '⚠️ Inactive'}
* **Schema.org Structured Data:** ${results.seo.schemaHealthy ? '✅ Valid JSON-LD' : '❌ Issues'}
  * **Entities Detected (${results.seo.schemasFound?.length || 0}):** ${results.seo.schemasFound?.map(s => `\`${s}\``).join(', ')}
* **Sitemap Cleanliness:** ${!results.seo.sitemapHasHash ? '✅ 100% Clean (Zero hash fragments)' : '⚠️ Contains hash fragments'}
  * **Indexable URLs (${results.seo.sitemapUrlCount}):** ${results.seo.sitemapUrls?.map(u => `\`${u}\``).join(', ')}

---

## 4. Issues & Action Items

${results.issues.length === 0 ? '🎉 **Zero issues found.** All monitored services, endpoints, and SEO tags are performing optimally.' : results.issues.map(i => `- ⚠️ ${i}`).join('\n')}
`;

  // Write Latest Report
  if (!fs.existsSync(REPORT_DIR)) {
    fs.mkdirSync(REPORT_DIR, { recursive: true });
  }
  const reportPath = path.join(REPORT_DIR, 'latest-health-report.md');
  fs.writeFileSync(reportPath, mdReport, 'utf8');

  // Append to Health History Log (keep last 30 entries)
  const historyPath = path.join(REPORT_DIR, 'health-history.json');
  let history = [];
  if (fs.existsSync(historyPath)) {
    try {
      history = JSON.parse(fs.readFileSync(historyPath, 'utf8'));
    } catch (e) {
      history = [];
    }
  }
  history.unshift({
    timestamp,
    overallStatus: results.overallStatus,
    latencyMs: results.checks.homepage?.latencyMs || 0,
    issuesCount: results.issues.length
  });
  history = history.slice(0, 30);
  fs.writeFileSync(historyPath, JSON.stringify(history, null, 2), 'utf8');

  console.log(`\nMonitor complete. Report written to: ${reportPath}`);
  return results;
}

runHealthMonitor().catch(err => {
  console.error('Monitor Execution Error:', err);
  process.exit(1);
});
