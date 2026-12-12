import { chromium } from '@playwright/test';

const ZAP_API = process.env.ZAP_API_URL ?? 'http://localhost:8080';
const ZAP_KEY = process.env.ZAP_API_KEY ?? 'zap-api-key';
const TARGET = process.env.BASE_URL ?? 'http://localhost:3000';

const zap = async (path, params = {}) => {
  const url = new URL(`/JSON/${path}`, ZAP_API);
  url.searchParams.set('apikey', ZAP_KEY);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`ZAP ${path}: ${res.status}`);
  return res.json();
};

async function main() {
  // 1. ตั้ง proxy ของเบราว์เซอร์ให้ผ่าน ZAP
  const browser = await chromium.launch({
    proxy: { server: ZAP_API.replace('http://', 'http://') },
    headless: true,
  });
  const context = await browser.newContext({
    storageState: 'playwright/.auth/user.json',
  });
  const page = await context.newPage();

  // 2. Crawl แบบ authenticated ผ่าน UI จริง
  const routes = [
    '/',
    '/dashboard',
    '/orders',
    '/orders/new',
    '/settings/profile',
    '/settings/security',
    '/admin/users',
  ];

  for (const route of routes) {
    console.log(`→ ${route}`);
    await page.goto(TARGET + route, { waitUntil: 'networkidle' });
    // click ปุ่มสำคัญเพื่อให้ ZAP เห็น request ที่เกิดจาก interaction
    await page.getByRole('button').first().click({ trial: false }).catch(() => {});
    await page.waitForTimeout(500);
  }

  await browser.close();

  // 3. ลอง ZAP วิเคราะห์ passive + active (จำกัด scope ที่ target)
  const scanId = (await zap('spider/action/scan/', { url: TARGET })).scan;

  // poll spider
  let progress;
  do {
    await new Promise((r) => setTimeout(r, 2000));
    progress = (await zap('spider/view/status/', { scanId })).status;
    console.log(`Spider ${progress}%`);
  } while (Number(progress) < 100);

  const ascanId = (await zap('ascan/action/scan/', { url: TARGET, recurse: 'true' })).scan;
  do {
    await new Promise((r) => setTimeout(r, 5000));
    progress = (await zap('ascan/view/status/', { scanId: ascanId })).status;
    console.log(`Active scan ${progress}%`);
  } while (Number(progress) < 100);

  // 4. ดึงผลลัพธ์
  const { alerts } = await zap('core/view/alerts/', { baseurl: TARGET });
  const high = alerts.filter((a) => a.risk === 'High');
  const medium = alerts.filter((a) => a.risk === 'Medium');

  console.log(`\n🔒 Alerts: ${alerts.length} (High: ${high.length}, Medium: ${medium.length})`);
  for (const a of high) console.log(`  🔴 ${a.alert} – ${a.url}`);
  for (const a of medium) console.log(`  🟠 ${a.alert} – ${a.url}`);

  if (high.length > 0) {
    console.error('❌ High-risk alerts found — failing pipeline');
    process.exitCode = 1;
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});