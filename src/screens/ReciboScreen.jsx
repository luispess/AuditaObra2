import React, { useState } from 'react';
import '../styles/recibo.css';
import BottomNav from '../components/BottomNav.jsx';

export default function ReciboScreen({ user, onNavigate, onOpenModal }) {
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([
    {
      author: 'Mariana Silva',
      time: 'Há 5 min',
      text: 'Falar com Depósito Central antes de aprovar o cabo flexível',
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

  return (
    <div className="screen-recibo">
      <header className="detail-header">
        <button type="button" className="icon-btn" onClick={() => onNavigate('dashboard')}>
          <i className="fas fa-chevron-left"></i>
        </button>
        <h2>Recibo #8249 • Obra Apto 102</h2>
        <button
          type="button"
          className="icon-btn"
          onClick={() => onOpenModal('Opções do Recibo', 'Exportar PDF, duplicar ou vincular novo anexo.')}
        >
          <i className="fas fa-ellipsis-h"></i>
        </button>
      </header>
      <div className="subtitle">Cupom Fiscal + Comprovante PIX • Cliente: Sr. Cláudio 🧾</div>

      <div className="content-scroll">
        <div className="alert-banner">
          <i className="fas fa-exclamation-triangle"></i>
          <span>Alerta de Auditoria: Comprovante Agendado! (Requer atenção)</span>
        </div>

        {/* 1. Visualização do Documento */}
        <div className="card">
          <div className="card-title">Visualização do Documento 📸</div>
          <div className="doc-viewer">
            <div
              className="doc-image"
              onClick={() => onOpenModal('Cupom Fiscal #8249', 'Emitido por Depósito Central de Materiais Ltda • R$ 1.240,00')}
            >
              <i className="fas fa-receipt"></i>
              <span>Cupom Fiscal</span>
              <span className="doc-badge">R$ 1.240,00</span>
            </div>
            <div
              className="doc-image"
              onClick={() => onOpenModal('Comprovante PIX', 'Atenção: Status AGENDADO para 07/12.')}
            >
              <i className="fas fa-money-check-alt"></i>
              <span>Comprovante PIX</span>
              <span className="doc-badge" style={{ background: 'var(--orange)' }}>
                Agendado
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              className="btn-outline"
              style={{ flex: 1 }}
              onClick={() => onOpenModal('Zoom Original', 'Exibindo documento em alta resolução.')}
            >
              <i className="fas fa-search-plus"></i> Zoom / Original
            </button>
            <button
              type="button"
              className="btn-outline"
              style={{ flex: 1 }}
              onClick={() => onOpenModal('Reescanear OCR', 'Reprocessando leitura inteligente do recibo...')}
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
          <div className="total-highlight">R$ 1.240,00</div>
          <div className="data-row">
            <span className="data-label">Emitente</span>
            <span className="data-value">
              Depósito Central de Materiais Ltda
              <br />
              <small>CNPJ: 12.345.678/0001-90 • Ativo ✓</small>
            </span>
          </div>
          <div className="data-row">
            <span className="data-label">Data & Hora</span>
            <span className="data-value">05/12/2026 às 14:32</span>
          </div>
          <div className="data-row">
            <span className="data-label">Forma Pgto.</span>
            <span className="data-value">
              PIX (Chave CNPJ) • <span className="badge-orange">AGENDADO</span>
            </span>
          </div>
          <div className="data-row">
            <span className="data-label">Centro de Custo</span>
            <span className="data-value">Obra Apto 102 • Hidráulica & Elétrica 🛠️</span>
          </div>
        </div>

        {/* 3. Itens Discriminados */}
        <div className="card">
          <div className="card-title">
            Itens Discriminados <i className="fas fa-chevron-up text-light" style={{ fontSize: '12px' }}></i>
          </div>
          <div className="item-row">
            <span>10 un - Tubo PVC Tigre 50mm</span>
            <span>R$ 320,00</span>
          </div>
          <div className="item-row">
            <span>05 un - Cimento Votoran CP-II</span>
            <span>R$ 195,00</span>
          </div>
          <div className="item-row">
            <span>
              02 un - Cabo Flexível 4mm <i className="fas fa-exclamation-triangle item-alert"></i>
            </span>
            <span style={{ color: 'var(--red)', fontWeight: 600 }}>R$ 540,00</span>
          </div>
          <div className="item-row">
            <span>01 un - Caixa de Passagem</span>
            <span>R$ 185,00</span>
          </div>
          <div className="total-row">
            <span>Total (Desc: R$ 0,00)</span>
            <span>R$ 1.240,00</span>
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
            <div className="xray-item">
              <i className="fas fa-check-circle xray-icon icon-check"></i>
              <div className="xray-text">
                <strong>CNPJ & Chave PIX</strong>
                <span>Ativo, regular e compatível com atividade comercial.</span>
              </div>
            </div>
            <div className="xray-item">
              <i className="fas fa-check-circle xray-icon icon-check"></i>
              <div className="xray-text">
                <strong>Verificação de Duplicidade</strong>
                <span>Nenhum recibo idêntico encontrado.</span>
              </div>
            </div>
            <div className="xray-item">
              <i className="fas fa-exclamation-triangle xray-icon icon-warn"></i>
              <div className="xray-text">
                <strong>Alerta de Pagamento</strong>
                <span>
                  O comprovante anexado é um AGENDAMENTO de PIX para 07/12, não uma transferência concluída!
                </span>
              </div>
            </div>
            <div className="xray-item">
              <i className="fas fa-lightbulb xray-icon icon-tip"></i>
              <div className="xray-text">
                <strong>Preço vs. Mercado</strong>
                <span>Cabo flexível está R$ 540 (média regional: R$ 480). Alerta de sobrepreço.</span>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Assistente de Escrita */}
        <div className="card">
          <div className="card-title">Assistente de Escrita Contextual IA 🪄</div>
          <div className="ai-btn" onClick={() => onNavigate('assistente')}>
            <div className="ai-btn-icon bg-green">
              <i className="fab fa-whatsapp"></i>
            </div>
            <div className="ai-btn-content">
              <h4>Gerar Prestação de Contas (Sr. Cláudio)</h4>
              <p>
                Olá Sr. Cláudio! Segue a prestação de contas de hoje: Material Hidráulico/Elétrico no valor de R$ 1.240,00...
              </p>
            </div>
          </div>
          <div
            className="ai-btn"
            onClick={() =>
              onOpenModal(
                'Cobrança de PIX Definitivo',
                'Mensagem redigida solicitando o comprovante liquidado ao fornecedor.'
              )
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
              onOpenModal('Notificação Gerada', 'Alerta de sobrepreço no Cabo Flexível pronto para envio.')
            }
          >
            <div className="ai-btn-icon bg-orange">
              <i className="fas fa-exclamation-triangle"></i>
            </div>
            <div className="ai-btn-content">
              <h4>Notificar Fornecedor sobre divergência</h4>
              <p>Alerta de preço acima da média no Cabo Flexível.</p>
            </div>
          </div>
        </div>

        {/* 6. Ações de Fluxo */}
        <div className="card">
          <div className="card-title">
            Ações de Fluxo & Contabilidade <i className="fas fa-cog text-light"></i>
          </div>
          <div className="action-grid">
            <button
              type="button"
              className="btn-action"
              onClick={() => onOpenModal('Editar Dados', 'Modo de edição manual dos campos extraídos.')}
            >
              <i className="fas fa-pen"></i> Editar Dados
            </button>
            <button
              type="button"
              className="btn-action"
              onClick={() => onOpenModal('Mudar Projeto', 'Selecione outro centro de custo para vincular.')}
            >
              <i className="fas fa-folder"></i> Mudar Projeto
            </button>
            <button
              type="button"
              className="btn-action"
              onClick={() => onOpenModal('Enviar p/ Contador', 'XML e PDF encaminhados para a contabilidade.')}
            >
              <i className="fas fa-building"></i> Enviar p/ Contador
            </button>
          </div>
          <div className="action-row-bottom">
            <button
              type="button"
              className="btn-report"
              onClick={() => onOpenModal('Inconsistência Reportada', 'Recibo marcado para revisão forense.')}
            >
              <i className="fas fa-exclamation-triangle"></i> Reportar
            </button>
            <button
              type="button"
              className="btn-approve"
              onClick={() => onOpenModal('Aprovado! ✅', 'Recibo #8249 aprovado e lançado no caixa da obra.')}
            >
              Aprovar & Lançar (R$ 1.240,00) <i className="fas fa-check"></i>
            </button>
          </div>
        </div>

        {/* 7. Histórico e Trilha */}
        <div className="card">
          <div className="card-title">
            Histórico & Trilha de Auditoria <i className="far fa-clock text-light"></i>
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
                  <span className="timeline-time">14:32</span> Leitura OCR & Validação Receita Federal concluída (3s)
                </h4>
                <p>CNPJ 12.345.678/0001-90 ativo e regular</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-icon warning">
                <i className="fas fa-exclamation-triangle"></i>
              </div>
              <div className="timeline-content">
                <h4>
                  <span className="timeline-time">14:33</span> Alerta gerado: Comprovante PIX Agendado + Sobrepreço em Cabo Flexível
                </h4>
                <p>Auditor Forense IA • Requer revisão manual antes de liquidar</p>
              </div>
            </div>
          </div>
        </div>

        {/* 8. Comentários */}
        <div className="card">
          <div className="card-title">
            Comentários & Notas da Equipe <i className="far fa-comments text-light"></i>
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
              placeholder="Adicionar observação ou áudio..."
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
          <div className="doc-item">
            <div className="doc-info">
              <div className="doc-icon xml">
                <i className="fas fa-file-code"></i>
              </div>
              <div className="doc-text">
                <h4>XML_NFe_8249.xml</h4>
                <p>XML • 12 KB</p>
              </div>
            </div>
            <i
              className="fas fa-download"
              onClick={() => onOpenModal('Download XML', 'Baixando XML_NFe_8249.xml...')}
            ></i>
          </div>
          <div className="doc-item">
            <div className="doc-info">
              <div className="doc-icon pdf">
                <i className="fas fa-file-pdf"></i>
              </div>
              <div className="doc-text">
                <h4>Comprovante_PIX_Original.pdf</h4>
                <p>PDF • 184 KB</p>
              </div>
            </div>
            <i
              className="fas fa-download"
              onClick={() => onOpenModal('Download PDF', 'Baixando Comprovante_PIX_Original.pdf...')}
            ></i>
          </div>
        </div>

        {/* 10. Impacto no Orçamento */}
        <div className="card">
          <div className="card-title">
            Impacto no Orçamento da Obra <i className="fas fa-chart-bar text-light"></i>
          </div>
          <div className="budget-title">Obra Apto 102 • Hidráulica & Elétrica</div>
          <div className="budget-bar">
            <div className="budget-fill" style={{ width: '82%' }}></div>
          </div>
          <div className="budget-values">
            R$ 13.690,00 <span>/ R$ 15.000,00</span>
          </div>
          <div className="budget-desc">+ R$ 1.240,00 adicionados (82% do teto planejado)</div>
          <div className="budget-badge">R$ 1.310,00 disponíveis</div>
        </div>
      </div>

      <BottomNav activeScreen="recibo" onNavigate={onNavigate} />
    </div>
  );
}
