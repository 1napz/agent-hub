import fs from 'node:fs/promises';
import path from 'node:path';

const RESULTS_DIR = 'test-results';
const OUT_DIR = 'playwright-report/visual-gallery';

const IMG_RE = /^(.+?)-(expected|actual|diff)\.png$/;

async function walk(dir, acc = []) {
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return acc;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, acc);
    else if (entry.isFile() && entry.name.endsWith('.png')) acc.push(full);
  }
  return acc;
}

async function main() {
  const files = await walk(RESULTS_DIR);

  // จัดกลุ่มตาม basename ไม่รวม -expected/-actual/-diff
  const groups = new Map();
  for (const f of files) {
    const m = path.basename(f).match(IMG_RE);
    if (!m) continue;
    const key = path.join(path.dirname(f), m[1]);
    if (!groups.has(key)) groups.set(key, {});
    groups.get(key)[m[2]] = f;
  }

  await fs.mkdir(OUT_DIR, { recursive: true });

  const rows = [];
  for (const [key, imgs] of groups) {
    const name = path.relative(RESULTS_DIR, key);
    const copy = async (kind) => {
      if (!imgs[kind]) return null;
      const dest = path.join(OUT_DIR, `${path.basename(key)}-${kind}.png`);
      await fs.copyFile(imgs[kind], dest);
      return path.basename(dest);
    };
    const [exp, act, dif] = await Promise.all([
      copy('expected'),
      copy('actual'),
      copy('diff'),
    ]);

    rows.push({ name, exp, act, dif });
  }

  const html = `<!doctype html>
<html><head><meta charset="utf-8"/>
<title>Visual Gallery</title>
<style>
  body{font-family:system-ui;margin:24px;background:#f8fafc}
  h1{margin:0 0 16px}
  table{border-collapse:collapse;width:100%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.1)}
  th,td{padding:12px;border-bottom:1px solid #e2e8f0;text-align:left;vertical-align:top}
  th{background:#0f172a;color:#fff}
  img{max-width:280px;border:1px solid #cbd5e1;border-radius:4px;cursor:zoom-in}
  .diff{background:#fef2f2}
  .badge{padding:2px 8px;border-radius:4px;font-size:12px;font-weight:600}
  .fail{background:#fee2e2;color:#991b1b}
  .pass{background:#dcfce7;color:#166534}
  a{color:#2563eb;text-decoration:none}
  a:hover{text-decoration:underline}
</style></head>
<body>
<h1>🎨 Visual Regression Gallery</h1>
<p>Generated ${new Date().toISOString()}</p>
<table>
  <thead><tr><th>Test</th><th>Status</th><th>Expected</th><th>Actual</th><th>Diff</th></tr></thead>
  <tbody>
  ${rows
    .map(
      (r) => `<tr class="${r.dif ? 'diff' : ''}">
      <td><code>${r.name}</code></td>
      <td>${r.dif ? '<span class="badge fail">CHANGED</span>' : '<span class="badge pass">MATCH</span>'}</td>
      <td>${r.exp ? `<a href="${r.exp}" target="_blank"><img src="${r.exp}"/></a>` : '—'}</td>
      <td>${r.act ? `<a href="${r.act}" target="_blank"><img src="${r.act}"/></a>` : '—'}</td>
      <td>${r.dif ? `<a href="${r.dif}" target="_blank"><img src="${r.dif}"/></a>` : '—'}</td>
    </tr>`
    )
    .join('\n')}
  </tbody>
</table>
</body></html>`;

  await fs.writeFile(path.join(OUT_DIR, 'index.html'), html);
  console.log(`✅ Gallery: ${OUT_DIR}/index.html (${rows.length} entries)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});