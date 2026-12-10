import { neon } from '@neondatabase/serverless';

// Kredensial HANYA dibaca dari environment variable (diisi otomatis oleh Vercel + Neon)
export function getSql() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) {
    throw new Error('Environment variable DATABASE_URL belum diatur');
  }
  return neon(url);
}

export async function ensureTable(sql) {
  await sql`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      price INTEGER NOT NULL,
      description TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;
}
