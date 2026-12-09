import { getSql, ensureSchema } from './_db.js';

export default async function handler(req, res) {
  const sql = getSql();
  if (!sql) {
    return res.status(500).json({ error: 'Variável DATABASE_URL não configurada na Vercel.' });
  }

  try {
    await ensureSchema(sql);

    if (req.method === 'GET') {
      const { contact } = req.query;
      if (!contact) {
        const check = await sql`SELECT NOW() AS server_time`;
        return res.status(200).json({ ok: true, db_time: check[0].server_time });
      }

      const rows = await sql`
        SELECT id, name, whatsapp, email, pix_key, created_at
        FROM users
        WHERE whatsapp = ${contact} OR email = ${contact}
        LIMIT 1
      `;
      return res.status(200).json({ user: rows[0] || null });
    }

    if (req.method === 'POST') {
      const { id, name, whatsapp, email, pix_key } = req.body || {};
      const cleanName = (name || 'Mariana Silva').trim();
      const cleanWhatsapp = whatsapp ? whatsapp.trim() : null;
      const cleanEmail = email ? email.trim().toLowerCase() : null;
      const cleanPix = pix_key !== undefined && pix_key !== null ? pix_key.trim() : null;

      if (id) {
        const updated = await sql`
          UPDATE users
          SET
            name = ${cleanName},
            whatsapp = COALESCE(${cleanWhatsapp}, whatsapp),
            email = COALESCE(${cleanEmail}, email),
            pix_key = COALESCE(${cleanPix}, pix_key)
          WHERE id = ${id}::uuid
          RETURNING id, name, whatsapp, email, pix_key
        `;
        return res.status(200).json({ user: updated[0] });
      }

      if (cleanWhatsapp) {
        const result = await sql`
          INSERT INTO users (name, whatsapp, pix_key)
          VALUES (${cleanName}, ${cleanWhatsapp}, ${cleanPix})
          ON CONFLICT (whatsapp)
          DO UPDATE SET
            name = COALESCE(NULLIF(${cleanName}, 'Mariana Silva'), users.name),
            pix_key = COALESCE(${cleanPix}, users.pix_key)
          RETURNING id, name, whatsapp, email, pix_key
        `;
        return res.status(200).json({ user: result[0] });
      }

      if (cleanEmail) {
        const result = await sql`
          INSERT INTO users (name, email, pix_key)
          VALUES (${cleanName}, ${cleanEmail}, ${cleanPix})
          ON CONFLICT (email)
          DO UPDATE SET
            name = COALESCE(NULLIF(${cleanName}, 'Mariana Silva'), users.name),
            pix_key = COALESCE(${cleanPix}, users.pix_key)
          RETURNING id, name, whatsapp, email, pix_key
        `;
        return res.status(200).json({ user: result[0] });
      }

      return res.status(400).json({ error: 'Informe WhatsApp ou E-mail para autenticar.' });
    }

    return res.status(405).json({ error: 'Método não permitido.' });
  } catch (err) {
    console.error('Erro Neon/Vercel (/api/user):', err);
    return res.status(500).json({ error: 'Falha ao comunicar com o banco Neon.', details: err.message });
  }
}
