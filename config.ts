{
  name: 'a11y',
  testDir: './tests/a11y',
  use: {
    ...devices['Desktop Chrome'],
    storageState: 'playwright/.auth/user.json',
  },
  dependencies: ['setup:auth'],
},