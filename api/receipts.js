import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  if (!process.env.DATABASE_URL) {
    return res.status(500).json({ error: 'DATABASE_URL não configurada.' });
  }

  const sql = neon(process.env.DATABASE_URL);

  try {
    if (req.method === 'GET') {
      const { user_id, project_id } = req.query;
      if (!user_id) return res.status(400).json({ error: 'user_id obrigatório.' });

      const receipts = project_id
        ? await sql`
            SELECT * FROM receipts
            WHERE user_id = ${user_id}::uuid AND project_id = ${project_id}::uuid
            ORDER BY created_at DESC
          `
        : await sql`
            SELECT * FROM receipts
            WHERE user_id = ${user_id}::uuid
            ORDER BY created_at DESC
          `;
      return res.status(200).json({ receipts });
    }

    if (req.method === 'POST') {
      const { user_id, project_id, supplier_cnpj, amount, audit_status, file_hash, file_url } = req.body || {};
      if (!user_id || !amount) {
        return res.status(400).json({ error: 'user_id e amount são obrigatórios.' });
      }

      const rows = await sql`
        INSERT INTO receipts (user_id, project_id, supplier_cnpj, amount, audit_status, file_hash, file_url)
        VALUES (
          ${user_id}::uuid,
          ${project_id ? project_id : null}::uuid,
          ${supplier_cnpj || null},
          ${Number(amount)},
          ${audit_status || 'pending'},
          ${file_hash || null},
          ${file_url || null}
        )
        RETURNING *
      `;
      return res.status(201).json({ receipt: rows[0] });
    }

    if (req.method === 'PATCH') {
      const { id, user_id, audit_status } = req.body || {};
      if (!id || !user_id || !audit_status) {
        return res.status(400).json({ error: 'id, user_id e audit_status são obrigatórios.' });
      }

      const updated = await sql`
        UPDATE receipts
        SET audit_status = ${audit_status}
        WHERE id = ${id}::uuid AND user_id = ${user_id}::uuid
        RETURNING *
      `;
      return res.status(200).json({ receipt: updated[0] });
    }

    return res.status(405).json({ error: 'Método não permitido.' });
  } catch (err) {
    console.error('Erro Neon/Vercel (/api/receipts):', err);
    return res.status(500).json({ error: 'Erro ao processar recibos.', details: err.message });
  }
}
