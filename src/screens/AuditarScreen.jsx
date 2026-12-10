import React, { useState } from 'react';
import '../styles/auditar.css';

const ALERTS_DATA = [
  {
    id: 'al-1',
    type: 'pix',
    severity: 'critical',
    badge: 'PIX AGENDADO BLOQUEADO',
    supplier: 'Elétrica & Hidráulica Silva',
    amount: 'R$ 2.450,00',
    desc: 'Comprovante enviado com status "Agendado para 14/12". Risco alto de cancelamento pós-entrega.',
    waText:
      'Olá! Identificamos que o comprovante de R$ 2.450,00 está como PIX Agendado. Pelo protocolo AuditaObra, aguardamos o comprovante liquidado para liberar a etapa.',
  },
  {
    id: 'al-2',
    type: 'duplicidade',
    severity: 'critical',
    badge: 'DUPLICIDADE SHA-256',
    supplier: 'Depósito São Jorge Ltda',
    amount: 'R$ 1.180,00',
    desc: 'Assinatura binária idêntica ao recibo #8214 pago em 02/12/2026.',
    waText:
      'Atenção: este comprovante de R$ 1.180,00 possui o mesmo hash digital de um pagamento já liquidado em 02/12 (#8214). Favor revisar.',
  },
  {
    id: 'al-3',
    type: 'sobrepreco',
    severity: 'warning',
    badge: 'SOBREPREÇO +18% SINAPI',
    supplier: 'Telhanorte Materiais S/A',
    amount: 'R$ 490,00',
    desc: 'Rejunte Epóxi cobrado R$ 75,00 acima da média regional de insumos.',
    waText:
      'Olá! No fechamento da NF #8249, o item Rejunte Epóxi apresentou variação de +18% sobre a tabela SINAPI. Podemos aplicar o desconto comercial?',
  },
];

export default function AuditarScreen({ onNavigate, onOpenModal }) {
  const [filter, setFilter] = useState('todos');
  const [scanning, setScanning] = useState(false);
  const [scanStep, setScanStep] = useState(4);

  const runForensicScan = () => {
    setScanning(true);
    setScanStep(0);
    [1, 2, 3, 4].forEach((step, idx) => {
      setTimeout(() => {
        setScanStep(step);
        if (step === 4) setScanning(false);
      }, (idx + 1) * 380);
    });
  };

  const handleCopyContest = (text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    onOpenModal?.(
      'Contestação Copiada!',
      'Texto jurídico-amigável pronto para colar no WhatsApp do fornecedor.'
    );
  };

  const filtered =
    filter === 'todos'
      ? ALERTS_DATA
      : ALERTS_DATA.filter((a) => a.type === filter);

  return (
    <div className="screen-auditar">
      <div className="detail-header">
        <button
          type="button"
          className="icon-btn"
          onClick={() => onNavigate('dashboard')}
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <div className="header-title-area">
          <h2>Motor Forense</h2>
          <p>4 Camadas de Validação Determinística</p>
        </div>
        <button type="button" className="icon-btn" onClick={runForensicScan}>
          <i className="fa-solid fa-rotate"></i>
        </button>
      </div>

      <div className="content-scroll">
        <div className="kpi-grid">
          <div className="kpi-card risk">
            <h4>RISCO BLOQUEADO</h4>
            <h2>R$ 3.630</h2>
            <p>2 fraudes barradas</p>
          </div>
          <div className="kpi-card savings">
            <h4>ECONOMIA REAL</h4>
            <h2>R$ 4.890</h2>
            <p>Glosas evitadas</p>
          </div>
          <div className="kpi-card score">
            <h4>SCORE OBRA</h4>
            <h2>96/100</h2>
            <p>Auditoria elite</p>
          </div>
        </div>

        <div className="scan-card">
          <div className="scan-title">
            <i className="fa-solid fa-microchip" style={{ color: '#34D399' }}></i>
            <span>Varredura Forense Instantânea</span>
          </div>
          <p className="scan-desc">
            Confere Receita Federal, status PIX, colisão SHA-256 e SINAPI.
          </p>

          <button type="button" className="btn-scan" onClick={runForensicScan}>
            <i className="fa-solid fa-shield-halved"></i>
            {scanning ? 'Executando Perícia...' : 'Rodar Auditoria Completa'}
          </button>

          <div className="steps-list">
            <div className={`step-chip ${scanStep >= 1 ? 'done' : ''}`}>
              <i className="fa-solid fa-building-circle-check"></i> 1. CNPJ &amp; CNAE
            </div>
            <div className={`step-chip ${scanStep >= 2 ? 'done' : ''}`}>
              <i className="fa-solid fa-ban"></i> 2. Trava PIX Agendado
            </div>
            <div className={`step-chip ${scanStep >= 3 ? 'done' : ''}`}>
              <i className="fa-solid fa-fingerprint"></i> 3. Hash SHA-256
            </div>
            <div className={`step-chip ${scanStep >= 4 ? 'done' : ''}`}>
              <i className="fa-solid fa-scale-balanced"></i> 4. Benchmark SINAPI
            </div>
          </div>
        </div>

        <div className="filters-scroll">
          {[
            { id: 'todos', label: 'Todos (3)' },
            { id: 'pix', label: 'PIX Agendado' },
            { id: 'duplicidade', label: 'Duplicidade' },
            { id: 'sobrepreco', label: 'Sobrepreço' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              className={`filter-pill ${filter === f.id ? 'active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {filtered.map((item) => (
          <div
            key={item.id}
            className={`alert-card ${item.severity}`}
          >
            <div className="alert-top">
              <span
                className={`alert-badge ${
                  item.severity === 'warning' ? 'warn' : ''
                }`}
              >
                {item.badge}
              </span>
              <strong className="mono" style={{ fontSize: '12px' }}>
                {item.amount}
              </strong>
            </div>
            <h4>{item.supplier}</h4>
            <p>{item.desc}</p>
            <div className="alert-actions">
              <button
                type="button"
                className="btn-block-pix"
                onClick={() =>
                  onOpenModal?.(
                    'Trava Forense Confirmada',
                    `Pagamento de ${item.amount} mantido em quarentena até regularização.`
                  )
                }
              >
                Manter Bloqueio
              </button>
              <button
                type="button"
                className="btn-wa"
                onClick={() => handleCopyContest(item.waText)}
              >
                <i className="fa-brands fa-whatsapp"></i> Cobrar Ajuste
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
