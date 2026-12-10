'use server';

import { revalidatePath } from 'next/cache';
import { getSql, ensureTable } from '../lib/db';

export async function addProduct(formData) {
  const name = String(formData.get('name') || '').trim();
  const price = parseInt(String(formData.get('price') || ''), 10);
  const description = String(formData.get('description') || '').trim();

  if (!name || Number.isNaN(price) || price < 0) return;

  const sql = getSql();
  await ensureTable(sql);
  await sql`INSERT INTO products (name, price, description) VALUES (${name}, ${price}, ${description})`;
  revalidatePath('/');
}
