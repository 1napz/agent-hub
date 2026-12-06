import { execSync } from 'node:child_process';
import { PrismaClient } from '@prisma/client';
import crypto from 'node:crypto';

const prisma = new PrismaClient();

const SAFE_SCHEMA = /^[a-z][a-z0-9_]{0,62}$/;

function assertSafeSchema(schema: string) {
  if (!SAFE_SCHEMA.test(schema)) {
    throw new Error(`Invalid schema name: ${schema}`);
  }
}

function quoteIdent(name: string) {
  return `"${name.replace(/"/g, '""')}"`;
}

async function seedSchema(schema: string) {
  assertSafeSchema(schema);
  const s = quoteIdent(schema);

  await prisma.$executeRawUnsafe(`CREATE SCHEMA IF NOT EXISTS ${s}`);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS ${s}.users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  const users = [
    {
      id: crypto.randomUUID(),
      email: `admin-${schema}@example.com`,
      name: `Admin ${schema}`,
      role: 'admin',
    },
    {
      id: crypto.randomUUID(),
      email: `user-${schema}@example.com`,
      name: `User ${schema}`,
      role: 'user',
    },
  ];

  for (const user of users) {
    await prisma.$executeRawUnsafe(
      `
      INSERT INTO ${s}.users (id, email, name, role)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (email) DO NOTHING
      `,
      user.id,
      user.email,
      user.name,
      user.role
    );
  }
}

async function main() {
  console.log('Running Prisma migrations...');
  execSync('npx prisma migrate deploy', {
    stdio: 'inherit',
    env: process.env,
  });

  const schemas = [
    'public',
    'schema_worker_0',
    'schema_worker_1',
    'schema_worker_2',
    'schema_worker_3',
    'tenant_a',
    'tenant_b',
  ];

  for (const schema of schemas) {
    console.log(`Seeding schema: ${schema}`);
    await seedSchema(schema);
  }

  console.log('Prisma migrate + seed completed.');
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });