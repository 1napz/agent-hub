import { defineConfig } from '@playwright/test'; 

const isCI = !!process.env.CI; 
const env = process.env.TEST_ENV || 'local';

const settings = {
  local: {
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    screenshot: 'on',
    retries: 0,
  },

  ci: {
    trace: 'on-first-retry',
    video: 'on-first-retry',
    screenshot: 'only-on-failure',
    retries: 2,
  },

  nightly: {
    trace: 'on',
    video: 'on',
    screenshot: 'on',
    retries: 1,
  },
}[env];

export default defineConfig({
  testDir: './tests',

  timeout: 60_000,

  retries: settings.retries,

  workers: isCI ? 4 : undefined,

  reporter: [
    ['html'],
    ['list'],
  ],

  use: {
    baseURL: process.env.BASE_URL,

    trace: settings.trace,
    video: settings.video,
    screenshot: settings.screenshot,

    actionTimeout: 15000,
    navigationTimeout: 30000,
  },

  projects: [
    {
      name: 'chrome',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    {
      name: 'edge',
      use: {
        ...devices['Desktop Edge'],
        channel: 'msedge',
      },
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },

    {
      name: 'safari',
      use: {
        ...devices['Desktop Safari'],
      },
    },
{
  name: 'mobile-chrome',
  use: {
    ...devices['Pixel 7'],
  },
},

{
  name: 'mobile-safari',
  use: {
    ...devices['iPhone 15'],
  },
},

  ],
});


export default defineConfig({
  testDir: './tests', 

  timeout: 60 * 1000, 

  expect: {
    timeout: 10 * 1000,
  }, 

  retries: isCI ? 2 : 0, 

  workers: isCI ? 4 : undefined, 

  reporter: isCI
    ? [
        ['html'],
        ['github'],
      ]
    : [
        ['html'],
        ['list'],
      ], 

  use: {
    baseURL: 'http://localhost:3000', 

    actionTimeout: 15 * 1000,
    navigationTimeout: 30 * 1000, 

    /* ===== Local ===== */
    screenshot: isCI
      ? 'only-on-failure'
      : 'on', 

    video: isCI
      ? 'on-first-retry'
      : 'retain-on-failure', 

    trace: isCI
      ? 'on-first-retry'
      : 'retain-on-failure',
  },
reporter: process.env.CI
  ? [
      ['blob'],
      ['json', { outputFile: 'test-results/results.json' }],
      ['html']
    ]
  : [
      ['html'],
      ['list']
    ]

});

typescript
// playwright.config.ts
import { defineConfig } from '@playwright/test';

// Helper function ช่วยกรองเส้นทางไฟล์ตามหมวดหมู่โฟลเดอร์ [2]
const filterCategory = (sourcePath: string, targetDir: string) => {
  return (
    sourcePath.includes(targetDir) &&
    !sourcePath.includes('.spec.') &&
    !sourcePath.includes('.test.')
  );
};

export default defineConfig({
  reporter: [
    [
      'monocart-reporter',
      {
        name: 'Enterprise Fullstack Code Coverage Report',
        outputFile: './monocart-report/index.html',

        coverage: {
          // 1. entryFilter: ดักจับเฉพาะ Entries ที่มาจากโฟลเดอร์ซอร์สโค้ด [2, 4]
          entryFilter: (entry) => entry.url.includes('/src/'),

          // 2. sourceFilter หลัก: รวมไฟล์ใน src/ โดยไม่คิดรวมไฟล์ทดสอบ [2, 4]
          sourceFilter: (sourcePath) =>
            sourcePath.includes('src/') &&
            !sourcePath.includes('.spec.') &&
            !sourcePath.includes('.test.'),

          // 3. แยกสร้างรายงานย่อย (Sub-reports) ออกเป็น 2 หมวดหมู่ [2]
          reports: [
            ['v8'],
            ['console-summary'],
            [
              'html',
              {
                subdir: 'frontend-components-coverage',
                // กรองคำนวณเฉพาะไฟล์ใน src/components/ [2]
                sourceFilter: (path: string) => filterCategory(path, 'src/components/'),
              },
            ],
            [
              'html',
              {
                subdir: 'websocket-services-coverage',
                // กรองคำนวณเฉพาะไฟล์ใน src/services/websocket/ หรือ src/ws/ [2]
                sourceFilter: (path: string) => filterCategory(path, 'src/services/websocket/'),
              },
            ],
          ],

          // กำหนดระดับเกณฑ์สีเปอร์เซ็นต์ (Watermarks) ย่อย [4, 5]
          watermarks: {
            lines: [6, 7],
            functions: [6, 7],
            branches: [6, 7],
            statements: [6, 7],
          },
          outputDir: './coverage-results',
        },
      },
    ],
  ],
});

