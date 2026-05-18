/**
 * Run this once to initialize the database tables.
 * Usage: npx ts-node --project tsconfig.json lib/initDb.ts
 * Or copy the SQL from lib/schema.sql and run it directly in phpMyAdmin.
 */
import { pool } from './db';
import { readFileSync } from 'fs';
import { join } from 'path';

async function initDb() {
  const sql = readFileSync(join(__dirname, 'schema.sql'), 'utf-8');
  const statements = sql
    .split(';')
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && !s.startsWith('--'));

  console.log(`Running ${statements.length} SQL statements…`);
  for (const stmt of statements) {
    try {
      await pool.execute(stmt);
      console.log('✓', stmt.slice(0, 60));
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('already exists')) {
        console.log('(exists)', stmt.slice(0, 60));
      } else {
        console.error('✗ ERROR:', msg);
      }
    }
  }
  console.log('Done!');
  process.exit(0);
}

initDb().catch((err) => {
  console.error(err);
  process.exit(1);
});
