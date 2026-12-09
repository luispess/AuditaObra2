# AuditaObra • Seu Copiloto de Obra & Imóvel

Aplicativo Mobile-First (React + Vite + Vercel Serverless + Neon PostgreSQL) para auditoria forense de recibos e comprovantes PIX de obras e imóveis.

## Como rodar localmente (Custo Zero)
```bash
npm install
npm run dev
```

## Variável de Ambiente (Vercel + Neon)
Configure `DATABASE_URL` nas variáveis de ambiente do projeto na Vercel. As tabelas (`users`, `projects`, `receipts`) são criadas automaticamente na primeira requisição ou via `database/schema.sql`.
