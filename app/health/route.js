import { getSql } from '../../lib/db';

export const dynamic = 'force-dynamic';

// Endpoint /health: memeriksa koneksi ke database
export async function GET() {
  try {
    const sql = getSql();
    const rows = await sql`SELECT NOW() AS waktu`;
    return Response.json({
      status: 'ok',
      database: 'connected',
      waktu_database: rows[0].waktu,
    });
  } catch (err) {
    return Response.json(
      { status: 'error', database: 'disconnected', pesan: err.message },
      { status: 503 }
    );
  }
}
