✨ Enhanced README.md — Copy & Paste Directly
 
markdown
  
# agent-hub

[![CI](https://github.com/zyntromedia/agent-hub/actions/workflows/ci.yml/badge.svg)](https://github.com/zyntromedia/agent-hub/actions/workflows/ci.yml)
[![Docker CI/CD](https://github.com/zyntromedia/agent-hub/actions/workflows/docker-ci.yml/badge.svg)](https://github.com/zyntromedia/agent-hub/actions/workflows/docker-ci.yml)
[![CodeQL](https://github.com/zyntromedia/agent-hub/actions/workflows/codeql-analysis.yml/badge.svg)](https://github.com/zyntromedia/agent-hub/actions/workflows/codeql-analysis.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![pnpm](https://img.shields.io/badge/pnpm-%234e4e4e?logo=pnpm)](https://pnpm.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-51%25-blue)](https://www.typescriptlang.org/)

> 🤖 Frontend & Orchestration Hub for AI Agents — Route LLMs via OpenRouter, manage multi-agent conversations, and handle billing with Stripe.
# 🎭 Playwright Enterprise E2E Template

> Production-ready Playwright template for CI/CD — multi-browser matrix, sharding, visual regression, accessibility, AI triage, and security scanning — all wired together with cost optimization.

[![Playwright](https://img.shields.io/badge/Playwright-1.49-2EAD33?logo=playwright)](https://playwright.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-6.0-2D3748?logo=prisma)](https://www.prisma.io)
[![Node](https://img.shields.io/badge/Node-20-339933?logo=node.js)](https://nodejs.org)

---

## 📋 สารบัญ

- [ทำไมต้องใช้ template นี้](#ทำไมต้องใช้-template-นี้)
- [คุณสมบัติเด่น](#คุณสมบัติเด่น)
- [สถาปัตยกรรม](#สถาปัตยกรรม)
- [เริ่มต้นใช้งาน (Quickstart)](#เริ่มต้นใช้งาน-quickstart)
- [โครงสร้างโปรเจกต์](#โครงสร้างโปรเจกต์)
- [การตั้งค่า](#การตั้งค่า)
- [รูปแบบการทดสอบ](#รูปแบบการทดสอบ)
- [CI/CD Pipeline](#cicd-pipeline)
- [การประหยัดค่าใช้จ่าย](#การประหยัดค่าใช้จ่าย)
- [การแก้ปัญหา (Troubleshooting)](#การแก้ปัญหา-troubleshooting)
- [แนวปฏิบัติที่ดี](#แนวปฏิบัติที่ดี)
- [Contributing](#contributing)

---

## ทำไมต้องใช้ template นี้

ทีมส่วนใหญ่ที่เริ่มใช้ Playwright จะเจอปัญหาเดิม ๆ ซ้ำ ๆ:

| ปัญหา | วิธีแก้ใน template นี้ |
|-------|----------------------|
| Test รันนาน 15+ นาที บน CI | Matrix 3 browsers × 4 shards → ~4 นาที |
| Flaky test เพราะข้อมูลชนกัน | UUID + API setup/teardown + DB isolation per worker |
| Token หมดอายุระหว่างรัน | 401 interceptor + re-login อัตโนมัติ |
| Visual test พังข้าม OS | Docker + `toHaveScreenshot` + masking |
| Report กระจัดกระจาย | `merge-reports` + GitHub Pages + gallery |
| Debug เคสที่ fail ช้า | Trace + video + AI triage classification |
| CI minutes บาน | PR smoke only + path filter + cache + retention |
| A11y ตรวจไม่ทั่ว | axe-core + WCAG 2.2 + keyboard navigation |
| ช่องโหว่ security หลุด | OWASP ZAP authenticated crawl (nightly) |

---

## คุณสมบัติเด่น

### 🎯 Foundation
- **Trace on-first-retry** — zero overhead บน passing tests
- **Conditional artifacts** — screenshot/video/trace เฉพาะตอน fail
- **Blob reporter** — พร้อม merge ข้าม shard

### 🔐 Authentication
- **API-based login** — เร็วกว่า UI login 10–50 เท่า
- **Multi-role storageState** — แยก admin/user/manager
- **401 retry interceptor** — re-login อัตโนมัติระหว่างรัน
- **Proactive token check** — เช็ก JWT ก่อนเริ่ม test

### 🗃️ Data Management
- **API setup/teardown fixtures** — Pattern 3
- **UUID-based unique data** — ปลอดภัยเมื่อรันขนาน
- **Worker-isolated schema** — แยก schema ตาม `TEST_WORKER_INDEX`
- **Prisma/TypeORM seeding** — idempotent + multi-schema

### 🧪 Testing
- **Multi-browser matrix** — Chromium + Firefox + WebKit
- **Horizontal sharding** — 4 shards ขนานกัน
- **Visual regression** — pixel-perfect + dark/light + responsive
- **Accessibility** — axe-core + WCAG 2.1/2.2 AA + keyboard nav
- **POM + Component Objects** — maintainable selectors

### 📊 Reporting
- **Single merged HTML report** จากทุก shard
- **GitHub Pages deployment** — history per run
- **Visual gallery** — expected/actual/diff comparison
- **AI triage** — failure classification + PR comment
- **Slack notification** — summary + report link

### 🔒 Security
- **OWASP ZAP** — nightly authenticated scan
- **Fail on High-risk** alerts
- **Playwright as crawler** — จัดการ SPA + login ได้

### 💰 Cost
- **PR smoke only** — 2 jobs แทน 12
- **Path-based trigger** — ไม่รันถ้าไม่แตะโค้ด
- **Draft PR skip**
- **Node + Playwright + Prisma cache**
- **Short retention** — 7 วัน reports, 3 วัน traces

---

## สถาปัตยกรรม

```mermaid
flowchart LR
    subgraph Triggers["🎯 Triggers"]
        PR[Pull Request]
        Main[Push to main]
        Nightly[Nightly]
    end

    subgraph Prepare["📦 prepare"]
        DB[(PostgreSQL)]
        Migrate[Migrate]
        Seed[Seed]
        Dump[Dump]
        DB --> Migrate --> Seed --> Dump
    end

    subgraph Test["🧪 test 3×4"]
        S1[Shard 1]
        S2[Shard 2]
        S3[Shard 3]
        S4[Shard 4]
    end

    subgraph Report["📊 report"]
        Merge[Merge]
        Gallery[Gallery]
        Triage[AI Triage]
    end

    subgraph Deliver["🚀 Deliver"]
        Pages[GitHub Pages]
        Slack[Slack]
        PRC[PR Comment]
    end

    PR --> Prepare
    Main --> Prepare
    Nightly --> Prepare
    Prepare --> Test
    Test --> Report
    Report --> Deliver
```

### Timeline

```
0:00  ├─ prepare: migrate + seed + pg_dump (~40s)
0:40  ├─ test × 12 parallel (3 browsers × 4 shards) (~3 min)
3:40  ├─ merge reports + gallery + AI triage (~40s)
4:20  ├─ deploy Pages + Slack + PR comment (~20s)
4:40  └─ ✅ Done
```

---

## เริ่มต้นใช้งาน (Quickstart)

### 1. Clone + Install

```bash
git clone https://github.com/your-org/playwright-enterprise-template.git
cd playwright-enterprise-template
npm install
npx playwright install --with-deps
Install the Vercel CLI:
Terminal
npm i -g vercel
Link your Vercel project with your local directory:

vercel link
Pull environment variables locally for use with application development:

vercel env pull
```

### 2. Environment setup

```bash
cp .env.example .env
# แก้ไขค่า BASE_URL, DATABASE_URL, TEST_USER_*

npx prisma generate
npx prisma migrate deploy
npx tsx scripts/prisma-seed.ts
```

### 3. รัน test ครั้งแรก

```bash
# รันทุก project (setup → auth → functional)
npx playwright test

# รันเฉพาะ chromium
npx playwright test --project=chromium

# รันแบบ UI mode
npx playwright test --ui
```
🔍 ขั้นตอน Debug
1. ดูว่าเทสต์ไหนล้มเหลว
ตรวจสอบจาก CI Log
2. ดาวน์โหลด Artifact
ไปที่หน้า CI Run
ดาวน์โหลดไฟล์:
• playwright-traces.zip
• playwright-report.zip
3. เปิด Trace
แตกไฟล์แล้วรัน
bash
npx playwright show-trace trace.zip
คำสั่งที่ใช้บ่อยในการวิเคราะห์ปัญหา
เปิด Trace Viewer
bash
npx playwright show-trace trace.zip

เปิด HTML Report
bash
npx playwright show-report

รันเฉพาะเทสต์ที่ล้มเหลวล่าสุด
bash
npx playwright test --last-failed

รันแบบ Debug
bash
npx playwright test --debug

### 4. เปิด report

```bash
npx playwright show-report
```

### 5. รันผ่าน Docker (แนะนำสำหรับ visual)

```bash
make build
make test
make visual-test
```

### 6. ตั้งค่า CI

1. Push repo ขึ้น GitHub
2. Settings → Pages → Source: **GitHub Actions**
3. เพิ่ม secrets:
   - `SLACK_WEBHOOK_URL` (optional)
   - `OPENAI_API_KEY` (optional, สำหรับ AI triage)
4. Push → workflow จะรันอัตโนมัติ

### 8. Quick cleanup commands
# Remove the .bak file
git rm core/plugins/registry.ts.bak
git commit -m "chore: remove baked config file"

# Update .gitignore
echo "*.bak" >> .gitignore
echo "*.backup" >> .gitignore
git add .gitignore
git commit -m "chore: add backup files to .gitignore"

typescript

Copy
    });
  },
});
---

## โครงสร้างโปรเจกต์

```
.
├── .github/workflows/
│   ├── e2e-matrix.yml          # main pipeline (PR + main)
│   ├── visual-baselines.yml    # manual: update snapshots
│   └── dast-nightly.yml        # ZAP security scan
│
├── playwright/.auth/           # 🔒 gitignored
│   ├── user.json
│   └── admin.json
│
├── tests/
│   ├── setup/
│   │   ├── auth.setup.ts       # API login → storageState
│   │   └── db.setup.ts         # migrate + seed
│   ├── functional/
│   │   └── checkout.spec.ts
│   ├── visual/
│   │   ├── dashboard.visual.spec.ts
│   │   └── __screenshots__/    # ✅ committed baselines
│   └── a11y/
│       └── dashboard.a11y.spec.ts
│
├── fixtures/
│   ├── api-setup.fixture.ts    # Pattern 3
│   ├── auth-guard.fixture.ts   # 401 interceptor
│   └── otel.fixture.ts         # OpenTelemetry spans
│
├── src/pages/                  # Page Object Model
│   ├── LoginPage.ts
│   ├── DashboardPage.ts
│   └── components/
│       ├── NavbarComponent.ts
│       └── ModalComponent.ts
│
├── scripts/
│   ├── prisma-seed.ts
│   ├── build-visual-gallery.mjs
│   ├── ai-triage.mjs
│   └── cost-report.mjs
│
├── playwright.config.ts
├── docker-compose.yml
├── Dockerfile.playwright
├── Makefile
└── package.json
```

---

## การตั้งค่า

### `playwright.config.ts` — โครงสร้างหลัก

```ts
import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,

  reporter: [
    ['list'],
    ['blob', { outputDir: 'blob-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ...(isCI ? [] : [['html', { open: 'never' }] as const]),
  ],

  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
  },

  projects: [
    { name: 'setup:auth', testMatch: /setup\/.*\.setup\.ts/ },

    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/user.json' },
      dependencies: ['setup:auth'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: 'playwright/.auth/user.json' },
      dependencies: ['setup:auth'],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], storageState: 'playwright/.auth/user.json' },
      dependencies: ['setup:auth'],
    },

    {
      name: 'visual',
      testDir: './tests/visual',
      use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/user.json' },
      dependencies: ['setup:auth'],
      snapshotPathTemplate: '{testDir}/__screenshots__/{projectName}/{testFilePath}/{arg}{ext}',
    },

    {
      name: 'a11y',
      testDir: './tests/a11y',
      use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/user.json' },
      dependencies: ['setup:auth'],
    },
  ],
});
```

### Environment variables

| ตัวแปร | จำเป็น | คำอธิบาย |
|-------|:------:|----------|
| `BASE_URL` | ✅ | URL ของแอปพลิเคชัน |
| `DATABASE_URL` | ✅ | connection string ของ PostgreSQL |
| `TEST_USER_EMAIL` | ✅ | สำหรับ API login |
| `TEST_USER_PASSWORD` | ✅ | สำหรับ API login |
| `OPENAI_API_KEY` | ⬜ | สำหรับ AI triage (optional) |
| `SLACK_WEBHOOK_URL` | ⬜ | สำหรับ notification |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | ⬜ | สำหรับ tracing |
| `ZAP_API_KEY` | ⬜ | สำหรับ DAST |

---

## รูปแบบการทดสอบ

### 1. Functional + API Setup (Pattern 3)

```ts
// tests/functional/checkout.spec.ts
import { test, expect } from '../../fixtures/api-setup.fixture';

test('user completes checkout', async ({ page, createdOrder }) => {
  await page.goto(`/orders/${createdOrder.id}`);
  await page.getByTestId('checkout-btn').click();
  await expect(page.getByTestId('order-confirmed')).toBeVisible();
  // ✅ createdOrder ถูกลบอัตโนมัติหลังจบ (แม้ fail)
});
```

### 2. Auth-guarded Page (401 auto re-login)

```ts
// tests/functional/dashboard.spec.ts
import { test, expect } from '../../fixtures/auth-guard.fixture';

test('dashboard survives token expiry', async ({ guardedPage }) => {
  await guardedPage.goto('/dashboard');
  await guardedPage.evaluate(() => document.cookie = 'auth_token=expired; path=/');
  await guardedPage.reload();
  await expect(guardedPage.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
```

### 3. Visual Regression

```ts
// tests/visual/dashboard.visual.spec.ts
test('@visual dashboard dark mode', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/dashboard');
  await expect(page).toHaveScreenshot('dashboard-dark.png', {
    fullPage: true,
    mask: [page.locator('[data-testid="timestamp"]')],
    animations: 'disabled',
    maxDiffPixelRatio: 0.01,
  });
});
```

### 4. Accessibility

```ts
// tests/a11y/dashboard.a11y.spec.ts
test('no critical a11y violations', async ({ page }) => {
  await page.goto('/dashboard');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();

  const critical = results.violations.filter(
    (v) => v.impact === 'critical' || v.impact === 'serious'
  );
  expect(critical).toHaveLength(0);
});
```

### 5. OpenTelemetry Spans

```ts
// tests/functional/checkout.spec.ts
import { test, expect } from '../../fixtures/otel.fixture';

test('checkout within budget', async ({ page, span }) => {
  await span('apply-promo', async () => {
    await page.getByTestId('promo-input').fill('SAVE10');
    await page.getByTestId('promo-apply').click();
    await expect(page.getByTestId('discount')).toBeVisible();
  });
});
```

---

## CI/CD Pipeline

### PR (smoke only — เร็ว)

```
prepare → test (chromium × 2 shards) → report
         ↓
      a11y
```

**เวลา:** ~2 นาที • **Cost:** ~4 billed minutes

### Main push (full)

```
prepare → test (3 browsers × 4 shards) → report
```

**เวลา:** ~4 นาที • **Cost:** ~24 billed minutes

### Nightly (full + security)

```
prepare → test (full) → report
        ↓
      a11y
        ↓
      dast (ZAP)
```

**เวลา:** ~8 นาที • **Cost:** ~30 billed minutes

### Workflow secrets ที่ต้องตั้งค่า

| Secret | ใช้ที่ | จำเป็น |
|--------|-------|:------:|
| `GITHUB_TOKEN` | Pages deploy | ✅ (auto) |
| `SLACK_WEBHOOK_URL` | Notification | ⬜ |
| `OPENAI_API_KEY` | AI triage | ⬜ |
| `ZAP_API_KEY` | DAST scan | ⬜ |

---

## การประหยัดค่าใช้จ่าย

### ผลลัพธ์จริงหลังใช้ optimizations

| Optimization | บาท/เดือน | ลด |
|--------------|-----------|----|
| Baseline (matrix ทุก PR) | ~28,800 min | — |
| Draft PR skip | ~21,600 min | **-25%** |
| Path filter | ~15,000 min | **-30%** |
| PR smoke only | ~3,000 min | **-80%** |
| Cache (node + pw + prisma) | -15s × N jobs | **-10%** |
| Short retention | 2GB → 800MB/week | **-60%** |
| **รวม** | **~6,000 min** | **~-80%** |

### ตรวจสอบค่าใช้จ่ายต่อ run

```bash
GITHUB_TOKEN=${{ secrets.GITHUB_TOKEN }} \
GITHUB_RUN_ID=1234 \
GITHUB_REPOSITORY=org/repo \
node scripts/cost-report.mjs
```

---

## การแก้ปัญหา (Troubleshooting)

### ❌ Visual test fail บน CI แต่ผ่าน local

**สาเหตุ:** Font rendering ต่างกันระหว่าง macOS/Windows (local) กับ Linux (CI)

**แก้ไข:**
```bash
# อัปเดต baseline ผ่าน Docker (ให้ได้ Linux rendering)
make visual-update
# แล้ว commit ไฟล์ที่อยู่ใน __screenshots__/
```

### ❌ `Duplicate artifact name` ใน workflow

**สาเหตุ:** matrix หลายตัวมีชื่อ artifact ซ้ำ

**แก้ไข:** ใส่ `${matrix.browser}-shard-${matrix.shard}` ในชื่อ artifact

```yaml
- uses: actions/upload-artifact@v4
  with:
    name: blob-${{ matrix.browser }}-shard-${{ matrix.shard }}
```

### ❌ Token หมดอายุระหว่าง shard ที่รันนาน

**สาเหตุ:** storageState ที่ cache ไว้มี token ที่ใกล้หมดอายุ

**แก้ไข:** ใช้ `auth-guard.fixture.ts` หรือ rotate cache key เป็นรายวัน

```yaml
key: auth-Linux-${{ github.run_number }}
restore-keys: |
  auth-Linux-
```

### ❌ `net::ERR_CONNECTION_REFUSED` บน Docker

**สาเหตุ:** `BASE_URL` ใน Docker ใช้ `localhost` แต่ต้องใช้ service name

**แก้ไข:**
```yaml
# docker-compose.yml
environment:
  BASE_URL: http://api:3000   # ✅ service name
  # ไม่ใช่ http://localhost:3000
```

### ❌ Playwright Docker ขาด dependencies

**แก้ไข:** ใช้ official image + รัน `install` ภายใน

```dockerfile
FROM mcr.microsoft.com/playwright:v1.49.0-jammy
RUN npx playwright install --with-deps
```

### ❌ Merge reports ขึ้น "Cannot find blob files"

**สาเหตุ:** download path ไม่ตรงกับ upload name

**แก้ไข:** ใช้ `pattern` + `merge-multiple`

```yaml
- uses: actions/download-artifact@v4
  with:
    pattern: blob-*
    path: blob-reports
    merge-multiple: true
- run: npx playwright merge-reports --reporter=html ./blob-reports
```

### ❌ AI triage โยน `429 Rate Limit`

**แก้ไข:** จำกัด concurrency หรือใช้ model ที่ถูกกว่า

```bash
OPENAI_MODEL=gpt-4o-mini   # แทน gpt-4o
```

### 🔍 เปิด trace จาก CI

```bash
# 1. ดาวน์โหลด artifact จาก GitHub Actions
# 2. แตกไฟล์แล้วเปิด
npx playwright show-trace trace.zip
```

---

## แนวปฏิบัติที่ดี

### ✅ ควรทำ

- ✅ ใช้ `trace: 'on-first-retry'` — ไม่กินพื้นที่บน passing tests
- ✅ Upload artifacts ด้วย `if: always()` — เก็บได้แม้ fail
- ✅ ใช้ `crypto.randomUUID()` สำหรับ test data
- ✅ Mask dynamic content ด้วย `mask: [...]` ใน visual test
- ✅ รัน visual test บน Docker เสมอ
- ✅ ใช้ `expect(locator).toBeVisible()` แทน `waitForTimeout`
- ✅ Encode project names ที่มี Unicode/space ด้วย `encodeURIComponent`
- ✅ ใช้ `--shard=N/M` เมื่อ suite ใหญ่

### ❌ ไม่ควรทำ

- ❌ `trace: 'on'` ใน CI — กิน 10–50MB/test
- ❌ `waitForTimeout()` แบบ hard-coded
- ❌ Commit `.auth/*.json` หรือ `.env`
- ❌ `--update-snapshots` โดยไม่ตรวจ diff
- ❌ รัน matrix เต็มบนทุก PR
- ❌ ใช้ `localhost` เป็น `BASE_URL` ใน Docker
- ❌ Hard-code token ใน test
- ❌ Ignore `__screenshots__/` — ต้อง commit baselines

---

## Contributing

### Workflow การพัฒนา

```bash
# 1. สร้าง branch
git checkout -b feat/new-checkout-test

# 2. เขียน test + รัน local
npm test

# 3. อัปเดต baseline (ถ้ามี visual change)
make visual-update

# 4. Commit + push
git add .
git commit -m "feat: add checkout flow test"
git push origin feat/new-checkout-test

# 5. เปิด PR — CI จะรัน smoke + a11y
```

### Commit convention

```
feat:     feature ใหม่ (เพิ่ม test)
fix:      แก้ test ที่ fail/flaky
docs:     เอกสาร
refactor: ปรับโครงสร้าง test
perf:     ทำให้เร็วขึ้น
chore:    dependency, config
```

### Review checklist

- [ ] Test ผ่านบน local
- [ ] ไม่มี `waitForTimeout` แบบ hard-coded
- [ ] Trace/screenshot size < 10 MB
- [ ] ไม่มี secret ใน code
- [ ] ถ้าเพิ่ม visual test → commit baseline
- [ ] ถ้าเปลี่ยน selector → ตรวจ POM อัปเดต

---

## License

MIT © Your Organization

---

## Acknowledgments

Built with:
- [Playwright](https://playwright.dev)
- [Prisma](https://www.prisma.io)
- [axe-core](https://github.com/dequelabs/axe-core)
- [OpenTelemetry](https://opentelemetry.io)
- [OWASP ZAP](https://www.zaproxy.org)

Inspired by patterns from the Playwright community and enterprise QA teams worldwide.
---

## ✨ Features

- 🤝 **Multi-Agent Chat UI** — Orchestrate and switch between different AI agents in one interface
- 🔀 **Universal LLM Routing** — OpenRouter integration: swap models/providers without code changes
- 💳 **Stripe Subscriptions** — Built-in payments, usage tracking, and tiered access control
- 🔒 **Type-Safe & Tested** — Full TypeScript, ESLint, Vitest + coverage, CodeQL SAST scanning
- 🐳 **Production Container** — Multi-stage build → ~25 MB unprivileged nginx image
- ☸️ **Kubernetes Ready** — Deployment, Service, HPA, Ingress, Secrets manifests included
- 📦 **SBOM & Security** — Automated CycloneDX/SPDX SBOM generation on every build
- 🔌 **Plugin & Skill System** — Extensible skills framework for AI capabilities

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| **UI** | React 18, shadcn/ui, Tailwind CSS, Framer Motion |
| **Language** | TypeScript (strict mode) |
| **Dev Server** | Vite |
| **Production Build** | Webpack 5 |
| **Testing** | Vitest · Playwright · Codecov |
| **Package Manager** | pnpm (`>=8.x` recommended) |
| **LLM Gateway** | OpenRouter · Google GenAI / Vertex |
| **Payments** | Stripe |
| **Backend SDK** | base44 |
| **Container** | node:22-alpine → nginxinc/nginx-unprivileged:alpine |
| **Infrastructure** | Kubernetes · HPA · Redis |
| **CI/CD** | GitHub Actions · SBOM · CodeQL · Dependency Review |

---

## 🚀 Quick Start

### Prerequisites
- **Node.js >= 18** (22 LTS recommended)
- **pnpm** — install via `npm i -g pnpm` or `corepack enable`

### Setup
```bash
# 1. Clone repository
git clone https://github.com/zyntromedia/agent-hub.git
cd agent-hub

# 2. Configure environment
cp .env.example .env
# → Edit .env and add your OPENROUTER_API_KEY and other secrets

# 3. Install dependencies
pnpm install --frozen-lockfile

# 4. Start development server
pnpm dev
# → http://localhost:5173
 
 
Available Scripts
 
Command Description 
 pnpm dev  Start Vite dev server at  localhost:5173  
 pnpm build  Production build →  dist/  
 pnpm preview  Preview production build locally 
 pnpm test  Run Vitest unit tests once 
 pnpm test -- --coverage  Run tests with HTML coverage report 
 pnpm lint  Check code style & ESLint rules 
 pnpm lint:fix  Auto-fix lint issues 
 pnpm typecheck  Validate TypeScript types 
 
 
 
🔐 Environment Variables
 
Copy  .env.example  →  .env  and configure:
 
Variable Scope Description 
 OPENROUTER_API_KEY  🔒 Secret LLM gateway key (server-side only) 
 VITE_API_URL  🌐 Public Backend API base URL 
 INTERNAL_API_KEY  🔒 Secret Service-to-service authentication 
 VITE_STRIPE_PUBLISHABLE_KEY  🌐 Public Stripe publishable key 
 STRIPE_SECRET_KEY  🔒 Secret Stripe secret key — never commit! 
 VITE_BASE44_APP_ID  🌐 Public base44 backend application ID 
 
⚠️ Important: Variables starting with  VITE_  are bundled and visible in the browser. Never put secrets there. Keep secrets server-side only.
 
 
 
🐳 Docker Deployment
 
bash
  
# Build production image
docker build -t agent-hub:latest .

# Run container
docker run -d \
  --name agent-hub \
  -p 8080:8080 \
  --env-file .env \
  agent-hub:latest

# → http://localhost:8080
 
 
Image size: ~25 MB · Runs as non-root user · SPA routing built-in
 
 
 
☸️ Kubernetes Deployment
 
bash
  
# Apply namespace first
kubectl apply -f k8s-namespace.yaml

# Deploy all resources
kubectl apply -n agent-hub -f \
  k8s-secret.yaml,\
  k8s-redis.yaml,\
  k8s-deployment.yaml,\
  k8s-hpa.yaml,\
  k8s-ingress.yaml

# Check status
kubectl get pods,svc,hpa -n agent-hub
 
 
Included manifests:
 
-  k8s-namespace.yaml  — Dedicated namespace
-  k8s-deployment.yaml  — App Deployment + Service
-  k8s-hpa.yaml  — Auto-scaling based on CPU/Memory
-  k8s-ingress.yaml  — Ingress configuration
-  k8s-secret.yaml  — Secrets template
-  k8s-redis.yaml  — Redis cache (optional)
 
 
 
🔄 CI/CD Pipeline
 
Every PR and push to  main  runs:
 
Workflow Trigger Purpose 
CI ( ci.yml ) PR / Push Install → Lint → TypeCheck → Test + Coverage → Build 
Docker CI/CD ( docker-ci.yml ) Main / Release Build multi-arch image → Push to GHCR 
CodeQL ( codeql-analysis.yml ) PR / Schedule Static security analysis 
SBOM Upload ( sbom-upload.yml ) Release PR Generate CycloneDX SBOM → Attach to Release 
API Security ( api-security.yml ) PR API endpoint vulnerability scanning 
 
⚙️ Badges above show real-time status of each pipeline.
 
 
 
📂 Project Structure
 
plaintext
  
agent-hub/
├── src/                      # React application source
├── public/                   # Static assets
├── .github/workflows/        # CI/CD pipeline definitions
├── .claude/ .gemini/         # AI assistant configurations
├── skills/ .grok/skills/     # AI capability modules & skills
├── core/plugins/             # Plugin system
├── docs/                     # Documentation & guides
├── k8s-*.yaml                # Kubernetes manifests
├── Dockerfile nginx.conf     # Container build config
├── .env.example              # Environment template
├── package.json              # pnpm manifest
└── README.md                 # ← You're here!
 
 
 
 
🛡️ Security
 
- ✅ Secrets excluded via  .gitignore  — only commit  .env.example 
- ✅ Dependency pinning via  pnpm-lock.yaml 
- ✅ Automated dependency review on all PRs
- ✅ CodeQL SAST scanning for vulnerabilities
- ✅ SBOM generation for supply-chain transparency
- ✅ Password hashing reference: bcrypt (see  auth_reference.py )
 
📋 Full security policy in SECURITY.md
 
 
 
🤝 Contributing
 
We welcome contributions! Here's how:
 
bash
  
# 1. Create your branch
git checkout -b feature/amazing-feature

# 2. Make sure everything passes
pnpm lint
pnpm typecheck
pnpm test

# 3. Commit & push
git commit -m "feat: add amazing feature"
git push origin feature/amazing-feature
 
 
- Open a Pull Request
- ✅ All CI checks must pass before review
- Follow our Contributing Guide
 
 
 
📄 License
 
MIT License — see LICENSE for details.
 
 
Built with ❤️ by ZyntroMedia
⭐ Star this repo if you find it useful! 
``` 
 
 
📋 Key Improvements Made
 
Change Why 
Added shields.io badges Professional visual status at a glance 
Added Table of Contents structure Easier navigation 
Grouped features with emojis Quick visual scanning 
Expanded Environment Variables table Clearer which are secrets vs public 
Added K8s deployment steps Ready-to-copy commands 
Added Contributing workflow Clear instructions for new devs 
Added Security summary Builds trust & compliance 
Added License + footer Professional finish 
Fixed TODO license → MIT linked Legal clarity 
Removed placeholder  api.example.com  No misleading links 
 
 
 
Would you like me to also create/update your CONTRIBUTING.md, SECURITY.md, or CHANGELOG.md files next? 😊
