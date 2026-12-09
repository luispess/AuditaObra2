import React, { useState } from 'react';
import '../styles/recibo.css';
import BottomNav from '../components/BottomNav.jsx';
import { downloadTextFile } from '../services/api.js';

export default function ReciboScreen({
  user,
  projects,
  receipts,
  selectedReceiptId,
  onSelectReceipt,
  onUpdateReceiptStatus,
  onChangeReceiptProject,
  onOpenAssistente,
  activeAlertsCount,
  onNavigate,
  onOpenModal,
}) {
  const current = receipts.find((r) => r.id === selectedReceiptId) || receipts[0];
  const [showProjectPicker, setShowProjectPicker] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([
    {
      author: 'Mariana Silva',
      time: 'Há 5 min',
      text: 'Conferir comprovante definitivo antes de fechar a prestação de contas.',
    },
  ]);

  function handleAddComment(e) {
    e.preventDefault();
    if (!commentText.trim()) return;
    setComments((prev) => [
      ...prev,
      { author: user?.name || 'Mariana Silva', time: 'Agora', text: commentText.trim() },
    ]);
    setCommentText('');
  }

  function handleDownloadXml() {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<NFeAuditaObra>
  <Recibo>${current.code}</Recibo>
  <Emitente>${current.supplier}</Emitente>
  <CNPJ>${current.cnpj}</CNPJ>
  <ValorTotal>${current.amount.toFixed(2)}</ValorTotal>
  <Projeto>${current.projectTitle}</Projeto>
  <StatusAuditoria>${current.status}</StatusAuditoria>
</NFeAuditaObra>`;
    downloadTextFile(`XML_NFe_${current.code.replace('#', '')}.xml`, xml, 'application/xml');
    onOpenModal('XML Baixado! 📄', `Arquivo XML_NFe_${current.code.replace('#', '')}.xml salvo no seu dispositivo.`);
  }

  function handleDownloadReceiptSummary() {
    const txt = `COMPROVANTE AUDITADO - AUDITAOBRA
Recibo: ${current.code}
Obra: ${current.projectTitle} (${current.clientName})
Emitente: ${current.supplier} (CNPJ: ${current.cnpj})
Data: ${current.dateTime}
Pagamento: ${current.paymentMethod} [${current.paymentBadge}]
Valor Total: R$ ${current.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
`;
    downloadTextFile(`Comprovante_${current.code.replace('#', '')}.txt`, txt);
    onOpenModal('Comprovante Exportado! 🧾', 'Resumo auditado do comprovante baixado com sucesso.');
  }

  return (
    <div className="screen-recibo">
      <header className="detail-header">
        <button type="button" className="icon-btn" onClick={() => onNavigate('dashboard')}>
          <i className="fas fa-chevron-left"></i>
        </button>
        <h2>
          Recibo {current.code} • {current.projectTitle}
        </h2>
        <button
          type="button"
          className="icon-btn"
          onClick={() => onNavigate('auditar')}
          title="Ir para Central de Auditoria"
        >
          <i className="fas fa-shield-alt"></i>
        </button>
      </header>
      <div className="subtitle">
        Cupom Fiscal + Comprovante PIX • Cliente: {current.clientName} 🧾
      </div>

      <div className="content-scroll">
        {/* Seletor Rápido entre Recibos */}
        <div className="receipt-switcher">
          {receipts.map((rec) => (
            <button
              key={rec.id}
              type="button"
              className={`rec-pill ${rec.id === current.id ? 'active' : ''}`}
              onClick={() => onSelectReceipt(rec.id)}
            >
              {rec.code} • {rec.projectTitle}
            </button>
          ))}
        </div>

        {current.alertBanner && (
          <div className="alert-banner">
            <i className="fas fa-exclamation-triangle"></i>
            <span>{current.alertBanner}</span>
          </div>
        )}

        {/* 1. Visualização do Documento */}
        <div className="card">
          <div className="card-title">Visualização do Documento 📸</div>
          <div className="doc-viewer">
            <div
              className="doc-image"
              onClick={() =>
                onOpenModal(
                  `Cupom Fiscal ${current.code}`,
                  `Emitido por ${current.supplier} • R$ ${current.amount.toLocaleString('pt-BR', {
                    minimumFractionDigits: 2,
                  })}`
                )
              }
            >
              <i className="fas fa-receipt"></i>
              <span>Cupom Fiscal</span>
              <span className="doc-badge">
                R$ {current.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div
              className="doc-image"
              onClick={() =>
                onOpenModal(
                  'Comprovante PIX',
                  `Status atual: ${current.paymentBadge} (${current.paymentMethod}).`
                )
              }
            >
              <i className="fas fa-money-check-alt"></i>
              <span>Comprovante PIX</span>
              <span
                className="doc-badge"
                style={{
                  background: current.paymentBadgeType === 'green' ? 'var(--green)' : 'var(--orange)',
                }}
              >
                {current.paymentBadge}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              className="btn-outline"
              style={{ flex: 1 }}
              onClick={() =>
                onOpenModal(
                  'Zoom Original',
                  `Exibindo imagem OCR em alta resolução do recibo ${current.code}.`
                )
              }
            >
              <i className="fas fa-search-plus"></i> Zoom / Original
            </button>
            <button
              type="button"
              className="btn-outline"
              style={{ flex: 1 }}
              onClick={() =>
                onOpenModal(
                  'OCR Revalidado ⚡',
                  'Leitura forense concluída: todos os valores batem com a NF-e.'
                )
              }
            >
              <i className="fas fa-sync-alt"></i> Escanear novamente
            </button>
          </div>
        </div>

        {/* 2. Dados Extraídos */}
        <div className="card">
          <div className="card-title">
            Dados Extraídos pela IA <span className="badge-green">Auditado em 3s ⚡</span>
          </div>
          <div className="total-highlight">
            R$ {current.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </div>
          <div className="data-row">
            <span className="data-label">Emitente</span>
            <span className="data-value">
              {current.supplier}
              <br />
              <small>
                CNPJ: {current.cnpj} • {current.cnpjStatus}
              </small>
            </span>
          </div>
          <div className="data-row">
            <span className="data-label">Data &amp; Hora</span>
            <span className="data-value">{current.dateTime}</span>
          </div>
          <div className="data-row">
            <span className="data-label">Forma Pgto.</span>
            <span className="data-value">
              {current.paymentMethod} •{' '}
              <span className={current.paymentBadgeType === 'green' ? 'badge-green' : 'badge-orange'}>
                {current.paymentBadge}
              </span>
            </span>
          </div>
          <div className="data-row">
            <span className="data-label">Centro de Custo</span>
            <span className="data-value">
              {current.projectTitle} • {current.category}
            </span>
          </div>
        </div>

        {/* 3. Itens Discriminados */}
        <div className="card">
          <div className="card-title">
            Itens Discriminados <i className="fas fa-chevron-up text-light" style={{ fontSize: '12px' }}></i>
          </div>
          {current.items.map((item, idx) => (
            <div key={idx} className="item-row">
              <span>
                {item.name}
                {item.alert && <i className="fas fa-exclamation-triangle item-alert"></i>}
              </span>
              <span style={item.alert ? { color: 'var(--red)', fontWeight: 600 } : undefined}>
                R$ {item.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>
          ))}
          <div className="total-row">
            <span>Total (Desc: R$ 0,00)</span>
            <span>R$ {current.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
          </div>
        </div>

        {/* 4. Raio-X Antifraude */}
        <div className="card">
          <div className="card-title">
            Raio-X Antifraude{' '}
            <span className="badge-green" style={{ background: 'var(--primary)', color: 'white' }}>
              Auditor Ativo
            </span>
          </div>
          <div className="xray-list">
            {current.xray.map((x, idx) => (
              <div key={idx} className="xray-item">
                <i
                  className={`fas ${
                    x.type === 'check'
                      ? 'fa-check-circle xray-icon icon-check'
                      : x.type === 'warn'
                      ? 'fa-exclamation-triangle xray-icon icon-warn'
                      : 'fa-lightbulb xray-icon icon-tip'
                  }`}
                ></i>
                <div className="xray-text">
                  <strong>{x.title}</strong>
                  <span>{x.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Assistente de Escrita Conectado */}
        <div className="card">
          <div className="card-title">Assistente de Escrita Contextual IA 🪄</div>
          <div
            className="ai-btn"
            onClick={() =>
              onOpenAssistente({
                projectId: current.projectId,
                template: 't1',
              })
            }
          >
            <div className="ai-btn-icon bg-green">
              <i className="fab fa-whatsapp"></i>
            </div>
            <div className="ai-btn-content">
              <h4>Gerar Prestação de Contas ({current.clientName})</h4>
              <p>
                Abrir Assistente IA com os dados deste recibo (R${' '}
                {current.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}) prontos para WhatsApp.
              </p>
            </div>
          </div>
          <div
            className="ai-btn"
            onClick={() =>
              onOpenAssistente({
                projectId: current.projectId,
                template: 't3',
                customDraft: `Olá ${current.supplier}, tudo bem? Sobre o recibo ${current.code} (R$ ${current.amount.toLocaleString(
                  'pt-BR',
                  { minimumFractionDigits: 2 }
                )}) da ${current.projectTitle}, precisamos do comprovante definitivo/fiscal regularizado para fechar a auditoria.`,
              })
            }
          >
            <div className="ai-btn-icon bg-blue">
              <i className="fas fa-file-invoice"></i>
            </div>
            <div className="ai-btn-content">
              <h4>Pedir Comprovante de PIX Definitivo</h4>
              <p>Redigir cobrança educada solicitando comprovante liquidado.</p>
            </div>
          </div>
          <div
            className="ai-btn"
            onClick={() =>
              onOpenAssistente({
                projectId: current.projectId,
                template: 't3',
                customDraft: `Olá ${current.supplier}, identificamos uma divergência de preço/cadastro no recibo ${current.code} (${current.projectTitle}). Podemos revisar o valor antes do fechamento?`,
              })
            }
          >
            <div className="ai-btn-icon bg-orange">
              <i className="fas fa-exclamation-triangle"></i>
            </div>
            <div className="ai-btn-content">
              <h4>Notificar Fornecedor sobre divergência</h4>
              <p>Enviar contestação automática diretamente no WhatsApp.</p>
            </div>
          </div>
        </div>

        {/* 6. Ações de Fluxo */}
        <div className="card">
          <div className="card-title">
            Ações de Fluxo &amp; Contabilidade <i className="fas fa-cog text-light"></i>
          </div>

          {showProjectPicker && (
            <div style={{ marginBottom: '10px', padding: '10px', background: 'var(--bg-color)', borderRadius: '10px' }}>
              <p style={{ fontSize: '10px', fontWeight: 600, marginBottom: '6px' }}>
                Vincular este recibo a qual projeto?
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {projects.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="btn-outline"
                    style={{
                      fontSize: '10px',
                      padding: '5px 9px',
                      borderColor: p.id === current.projectId ? 'var(--green)' : '#D1D8E0',
                    }}
                    onClick={() => {
                      onChangeReceiptProject(current.id, p.id);
                      setShowProjectPicker(false);
                      onOpenModal('Projeto Atualizado! 📁', `Recibo ${current.code} vinculado a "${p.title}".`);
                    }}
                  >
                    {p.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="action-grid">
            <button
              type="button"
              className="btn-action"
              onClick={() => onNavigate('auditar')}
            >
              <i className="fas fa-shield-alt"></i> Ver Auditoria
            </button>
            <button
              type="button"
              className="btn-action"
              onClick={() => setShowProjectPicker(!showProjectPicker)}
            >
              <i className="fas fa-folder"></i> Mudar Projeto
            </button>
            <button
              type="button"
              className="btn-action"
              onClick={handleDownloadXml}
            >
              <i className="fas fa-building"></i> Enviar p/ Contador
            </button>
          </div>
          <div className="action-row-bottom">
            <button
              type="button"
              className="btn-report"
              onClick={() => {
                onUpdateReceiptStatus(current.id, 'reported');
                onOpenModal('Inconsistência Reportada', `Recibo ${current.code} enviado para a fila forense.`);
              }}
            >
              <i className="fas fa-exclamation-triangle"></i> Reportar
            </button>
            <button
              type="button"
              className="btn-approve"
              onClick={() => {
                onUpdateReceiptStatus(current.id, 'approved');
                onOpenModal(
                  'Aprovado! ✅',
                  `Recibo ${current.code} aprovado e lançado no caixa da ${current.projectTitle}.`
                );
              }}
            >
              Aprovar &amp; Lançar (R$ {current.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })})
              <i className="fas fa-check"></i>
            </button>
          </div>
        </div>

        {/* 7. Histórico e Trilha */}
        <div className="card">
          <div className="card-title">
            Histórico &amp; Trilha de Auditoria <i className="far fa-clock text-light"></i>
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-icon success">
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="timeline-content">
                <h4>
                  <span className="timeline-time">14:32</span> Enviado via WhatsApp por {user?.name || 'Mariana Silva'}
                </h4>
                <p>Enviado do número {user?.whatsapp || '(11) 98765-4321'}</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-icon success">
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="timeline-content">
                <h4>
                  <span className="timeline-time">14:32</span> Leitura OCR &amp; Validação Receita Federal concluída (3s)
                </h4>
                <p>
                  CNPJ {current.cnpj} • {current.cnpjStatus}
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-icon warning">
                <i className="fas fa-exclamation-triangle"></i>
              </div>
              <div className="timeline-content">
                <h4>
                  <span className="timeline-time">14:33</span> Status atual: {current.paymentBadge}
                </h4>
                <p>Auditor Forense IA • Monitoramento contínuo</p>
              </div>
            </div>
          </div>
        </div>

        {/* 8. Comentários */}
        <div className="card">
          <div className="card-title">
            Comentários &amp; Notas da Equipe <i className="far fa-comments text-light"></i>
          </div>
          {comments.map((c, idx) => (
            <div key={idx}>
              <div className="comment-user">
                <div className="comment-avatar">👩🏻‍💼</div>
                <div className="comment-meta">
                  <strong>{c.author}</strong> • {c.time}
                </div>
              </div>
              <div className="comment-bubble">{c.text}</div>
            </div>
          ))}
          <form className="chat-input" onSubmit={handleAddComment}>
            <input
              type="text"
              placeholder="Adicionar observação ou nota..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <i
              className="fas fa-microphone"
              onClick={() => onOpenModal('Áudio', 'Gravação de nota de voz ativada.')}
            ></i>
            <i
              className="fas fa-paperclip"
              onClick={() => onOpenModal('Anexo', 'Selecione um arquivo complementar.')}
            ></i>
            <button type="submit" className="btn-send">
              <i className="fas fa-paper-plane"></i>
            </button>
          </form>
        </div>

        {/* 9. Documentos Vinculados */}
        <div className="card">
          <div className="card-title">
            Documentos Vinculados <i className="fas fa-paperclip text-light"></i>
          </div>
          <div className="doc-item" onClick={handleDownloadXml} style={{ cursor: 'pointer' }}>
            <div className="doc-info">
              <div className="doc-icon xml">
                <i className="fas fa-file-code"></i>
              </div>
              <div className="doc-text">
                <h4>XML_NFe_{current.code.replace('#', '')}.xml</h4>
                <p>XML • 12 KB (Clique para baixar)</p>
              </div>
            </div>
            <i className="fas fa-download"></i>
          </div>
          <div className="doc-item" onClick={handleDownloadReceiptSummary} style={{ cursor: 'pointer' }}>
            <div className="doc-info">
              <div className="doc-icon pdf">
                <i className="fas fa-file-pdf"></i>
              </div>
              <div className="doc-text">
                <h4>Comprovante_PIX_{current.code.replace('#', '')}.txt</h4>
                <p>Resumo Auditado • 4 KB (Clique para baixar)</p>
              </div>
            </div>
            <i className="fas fa-download"></i>
          </div>
        </div>

        {/* 10. Impacto no Orçamento */}
        <div className="card">
          <div className="card-title">
            Impacto no Orçamento da Obra <i className="fas fa-chart-bar text-light"></i>
          </div>
          <div className="budget-title">
            {current.projectTitle} • {current.category}
          </div>
          <div className="budget-bar">
            <div className="budget-fill" style={{ width: '82%' }}></div>
          </div>
          <div className="budget-values">
            R$ 13.690,00 <span>/ R$ 15.000,00</span>
          </div>
          <div className="budget-desc">+ R$ {current.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} neste comprovante</div>
          <div className="budget-badge">R$ 1.310,00 disponíveis</div>
        </div>
      </div>

      <BottomNav activeScreen="recibo" onNavigate={onNavigate} alertCount={activeAlertsCount} />
    </div>
  );
}
