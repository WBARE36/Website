// Reads the citation count and h-index from Google Scholar and saves them for the build.
// Runs in GitHub Actions before every build. If Scholar cannot be reached or the page
// looks different, the last saved numbers are kept, so the site never shows a wrong value.
import fs from 'node:fs';

const FILE = new URL('../src/data/scholar-stats.json', import.meta.url);
const PROFILE = 'https://scholar.google.com/citations?user=4LD5hnUAAAAJ&hl=en';
const saved = JSON.parse(fs.readFileSync(FILE, 'utf8'));

try {
  const res = await fetch(PROFILE, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
      'Accept-Language': 'en-US,en;q=0.9',
    },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  // The stats table holds: citations (all, since), h-index (all, since), i10 (all, since)
  const cells = [...html.matchAll(/class="gsc_rsb_std">(\d+)</g)].map((m) => Number(m[1]));
  if (cells.length < 6) throw new Error('stats table not found (Scholar may have asked for a captcha)');
  const citations = cells[0], hIndex = cells[2];
  if (!Number.isFinite(citations) || !Number.isFinite(hIndex) || citations < saved.citations * 0.5) {
    throw new Error(`numbers look wrong: ${citations} citations, h-index ${hIndex}`);
  }
  const next = { citations, hIndex, checked: new Date().toISOString().slice(0, 10) };
  fs.writeFileSync(FILE, JSON.stringify(next, null, 2) + '\n');
  console.log(`Scholar: ${citations} citations, h-index ${hIndex}` + (citations !== saved.citations || hIndex !== saved.hIndex ? ' (updated)' : ' (no change)'));
} catch (e) {
  console.log(`Scholar not updated, keeping ${saved.citations} citations and h-index ${saved.hIndex}: ${e.message}`);
}
