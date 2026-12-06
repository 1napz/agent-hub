import { test as setup } from '@playwright/test';
import { execSync } from 'node:child_process';

setup('prisma migrate + seed database', async () => {
  execSync('npx tsx scripts/prisma-seed.ts', {
    stdio: 'inherit',
    env: process.env,
  });
});