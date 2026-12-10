import { getSql, ensureTable } from '../lib/db';
import { addProduct } from './actions';

export const dynamic = 'force-dynamic';

const rupiah = (n) => 'Rp' + Number(n).toLocaleString('id-ID');

async function getProducts() {
  try {
    const sql = getSql();
    await ensureTable(sql);
    const rows = await sql`SELECT id, name, price, description FROM products ORDER BY id DESC`;
    return { rows, error: null };
  } catch (err) {
    return { rows: [], error: err.message };
  }
}

export default async function Home() {
  const { rows, error } = await getProducts();

  return (
    <main className="wrap">
      <header>
        <p className="eyebrow">KATALOG PRODUK</p>
        <h1>Aladin Kebab</h1>
        <p className="sub">Promo hari ini: beli 2 kebab gratis 1 es teh manis!</p>
      </header>

      <div className="grid">
        <section className="card">
          <h2>Tambah produk</h2>
          <p className="muted">Data disimpan ke database Postgres.</p>
          <form action={addProduct}>
            <label htmlFor="name">Nama produk</label>
            <input id="name" name="name" placeholder="Contoh: Kebab Sapi Original" required />

            <label htmlFor="price">Harga (Rp)</label>
            <input id="price" name="price" type="number" min="0" placeholder="15000" required />

            <label htmlFor="description">Deskripsi</label>
            <textarea id="description" name="description" rows="3" placeholder="Keterangan singkat produk" />

            <button type="submit">Simpan produk</button>
          </form>
        </section>

        <section>
          <div className="listhead">
            <h2>Daftar produk</h2>
            <span className="muted">{rows.length} produk</span>
          </div>

          {error && <p className="error">Gagal terhubung ke database: {error}</p>}

          <ul className="list">
            {rows.length === 0 && !error && (
              <li className="empty">Belum ada produk. Tambahkan lewat formulir.</li>
            )}
            {rows.map((p) => (
              <li key={p.id}>
                <div className="row">
                  <strong>{p.name}</strong>
                  <strong>{rupiah(p.price)}</strong>
                </div>
                {p.description && <span className="muted">{p.description}</span>}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer>
        <span>Dibuat oleh Juni Sanjaya, NIM 241011700105 (Kelas 05SIFM001)</span>
        <span>Tugas Cloud Computing, di-deploy di Vercel</span>
      </footer>
    </main>
  );
}
