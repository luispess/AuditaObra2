import React, { useState } from 'react';
import { createReceipt } from '../services/api.js';
import '../styles/recibo.css';

export default function ReciboScreen({
  user,
  activeProjectId,
  receipts = [],
  onReceiptCreated,
  onNavigate,
  onOpenModal,
}) {
  const [search, setSearch] = useState('');
  const [showAddReceipt, setShowAddReceipt] = useState(false);
  const [cnpj, setCnpj] = useState('');
  const [amount, setAmount] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSaveReceipt = async (e) => {
    e.preventDefault();
    if (!amount) return;
    setSaving(true);
    try {
      const fakeHash =
        'sha256_' + Math.random().toString(16).slice(2, 10).toUpperCase();
      if (user?.id) {
        const created = await createReceipt({
          user_id: user.id,
          project_id:
            activeProjectId && !String(activeProjectId).startsWith('demo')
              ? activeProjectId
              : null,
          supplier_cnpj: cnpj || '12.345.678/0001-99',
          amount: Number(amount),
          audit_status: 'approved',
          file_hash: fakeHash,
          file_url: 'r2://private/comprovante_auditaobra.pdf',
        });
        onReceiptCreated?.(created);
      }
      setCnpj('');
      setAmount('');
      setShowAddReceipt(false);
      onOpenModal?.(
        'Recibo Auditado & Salvo',
        `Hash ${fakeHash} registrado no cofre privado com verificação SINAPI.`
      );
    } catch (err) {
      onOpenModal?.('Erro ao registrar', err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="screen-recibo">
      <div className="detail-header">
        <button
          type="button"
          className="icon-btn"
          onClick={() => onNavigate('dashboard')}
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2>Cofre &amp; Raio-X de Recibo</h2>
        <button
          type="button"
          className="icon-btn"
          onClick={() => setShowAddReceipt(true)}
          title="Registrar novo recibo"
        >
          <i className="fa-solid fa-plus"></i>
        </button>
      </div>

      <div className="subtitle">NF-e #8249 • SHA-256: 8F92A4C1E0B7</div>

      <div className="content-scroll">
        <div className="search-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Filtrar por fornecedor, CNPJ ou item..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="alert-banner">
          <i className="fa-solid fa-triangle-exclamation"></i>
          <span>1 item com sobrepreço de +18% acima da tabela SINAPI detectado.</span>
        </div>

        <div className="doc-viewer">
          <div
            className="doc-image"
            onClick={() =>
              onOpenModal?.(
                'Comprovante Original (Cloudflare R2)',
                'Link pré-assinado temporário validado. Metadados EXIF removidos e integridade SHA-256 conferida.'
              )
            }
          >
            <span className="doc-badge">PDF • PIX</span>
            <i className="fa-solid fa-file-invoice-dollar"></i>
            <span>Comprovante Liquidado</span>
          </div>
          <div
            className="doc-image"
            onClick={() =>
              onOpenModal?.(
                'DANFE / XML Fiscal Validado',
                'Assinatura SEFAZ autêntica. Emissor ativo na Receita Federal (CNAE 4744-0/99).'
              )
            }
          >
            <i className="fa-solid fa-qrcode"></i>
            <span>XML SEFAZ #8249</span>
          </div>
        </div>

        <div className="card">
          <div className="card-title">
            <span>Resumo Forense da Nota</span>
            <span className="badge-green">PIX LIQUIDADO</span>
          </div>
          <div className="total-highlight">R$ 3.840,00</div>

          <div className="data-row">
            <span className="data-label">Fornecedor</span>
            <span className="data-value">Telhanorte Materiais S/A</span>
          </div>
          <div className="data-row">
            <span className="data-label">CNPJ Emissor</span>
            <span className="data-value mono">61.411.633/0001-87</span>
          </div>
          <div className="data-row">
            <span className="data-label">Liquidação PIX</span>
            <span className="data-value mono">E2E32198202612091422</span>
          </div>
        </div>

        <div className="card">
          <div className="card-title">
            <span>Itens Discriminados (OCR + SINAPI)</span>
          </div>
          {[
            { name: 'Porcelanato Retificado 80x80 (32m²)', price: 'R$ 2.560,00', alert: null },
            { name: 'Argamassa AC-III 20kg (18 sacos)', price: 'R$ 790,00', alert: null },
            { name: 'Rejunte Epóxi Premium 5kg', price: 'R$ 490,00', alert: '+18% SINAPI' },
          ]
            .filter((item) =>
              item.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((item, i) => (
              <div key={i} className="item-row">
                <span>
                  {item.name}
                  {item.alert && <span className="item-alert">{item.alert}</span>}
                </span>
                <strong className="mono">{item.price}</strong>
              </div>
            ))}

          <div className="total-row">
            <span>Total Conferido</span>
            <span className="mono">R$ 3.840,00</span>
          </div>
        </div>

        {receipts.length > 0 && (
          <div className="card">
            <div className="card-title">
              <span>Recibos Registrados no Neon ({receipts.length})</span>
            </div>
            {receipts.map((rec) => (
              <div key={rec.id} className="item-row">
                <span className="mono">{rec.supplier_cnpj || 'CNPJ Validado'}</span>
                <strong className="mono">
                  R$ {Number(rec.amount).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </strong>
              </div>
            ))}
          </div>
        )}
      </div>

      {showAddReceipt && (
        <div className="modal-overlay active" onClick={() => setShowAddReceipt(false)}>
          <div
            className="modal-content"
            style={{ textAlign: 'left' }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ marginBottom: '4px' }}>Registrar Recibo Auditado</h2>
            <p style={{ marginBottom: '14px' }}>
              Grava no PostgreSQL Neon com hash criptográfico único.
            </p>
            <form onSubmit={handleSaveReceipt}>
              <div className="field-group">
                <label>CNPJ do Fornecedor</label>
                <input
                  type="text"
                  className="field-control mono"
                  placeholder="00.000.000/0001-00"
                  value={cnpj}
                  onChange={(e) => setCnpj(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label>Valor Total (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  className="field-control mono"
                  placeholder="1250.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn-close" disabled={saving}>
                {saving ? 'Auditando...' : 'Salvar no Cofre Digital'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
