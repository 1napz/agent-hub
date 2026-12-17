import 'reflect-metadata';
import { DataSource } from 'typeorm';
import crypto from 'node:crypto';
import { User } from '../src/entities/User';

const SAFE_SCHEMA = /^[a-z][a-z0-9_]{0,62}$/;

function quoteIdent(name: string) {
  if (!SAFE_SCHEMA.test(name)) throw new Error(`Invalid schema: ${name}`);
  return `"${name.replace(/"/g, '""')}"`;
}

async function main() {
  const ds = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 5432),
    username: process.env.DB_USER ?? 'postgres',
    password: process.env.DB_PASS ?? 'postgres',
    database: process.env.DB_NAME ?? 'app',
    entities: [User],
    migrations: ['src/migrations/*.ts'],
    synchronize: false,
  });

  await ds.initialize();
  console.log('Running TypeORM migrations...');
  await ds.runMigrations();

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
    const q = quoteIdent(schema);
    console.log(`Seeding schema: ${schema}`);

    await ds.query(`CREATE SCHEMA IF NOT EXISTS ${q}`);
    await ds.query(`
      CREATE TABLE IF NOT EXISTS ${q}.users (
        id TEXT PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'user',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    const users = [
      { id: crypto.randomUUID(), email: `admin-${schema}@example.com`, name: `Admin ${schema}`, role: 'admin' },
      { id: crypto.randomUUID(), email: `user-${schema}@example.com`, name: `User ${schema}`, role: 'user' },
    ];

    for (const u of users) {
      await ds.query(
        `INSERT INTO ${q}.users (id, email, name, role)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (email) DO NOTHING`,
        [u.id, u.email, u.name, u.role]
      );
    }
  }

  await ds.destroy();
  console.log('TypeORM migrate + seed completed.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});