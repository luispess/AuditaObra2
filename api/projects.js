import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  if (!process.env.DATABASE_URL) {
    return res.status(500).json({ error: 'DATABASE_URL não configurada.' });
  }

  const sql = neon(process.env.DATABASE_URL);

  try {
    if (req.method === 'GET') {
      const { user_id } = req.query;
      if (!user_id) return res.status(400).json({ error: 'user_id obrigatório.' });

      const projects = await sql`
        SELECT id, user_id, title, client_name, budget, created_at
        FROM projects
        WHERE user_id = ${user_id}::uuid
        ORDER BY created_at DESC
      `;
      return res.status(200).json({ projects });
    }

    if (req.method === 'POST') {
      const { user_id, title, client_name, budget } = req.body || {};
      if (!user_id || !title) {
        return res.status(400).json({ error: 'user_id e title são obrigatórios.' });
      }

      const rows = await sql`
        INSERT INTO projects (user_id, title, client_name, budget)
        VALUES (${user_id}::uuid, ${title.trim()}, ${(client_name || '').trim()}, ${Number(budget || 0)})
        RETURNING id, user_id, title, client_name, budget, created_at
      `;
      return res.status(201).json({ project: rows[0] });
    }

    return res.status(405).json({ error: 'Método não permitido.' });
  } catch (err) {
    console.error('Erro Neon/Vercel (/api/projects):', err);
    return res.status(500).json({ error: 'Erro ao processar projetos.', details: err.message });
  }
}
