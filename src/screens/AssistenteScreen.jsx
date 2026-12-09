import React, { useState } from 'react';
import '../styles/assistente.css';
import BottomNav from '../components/BottomNav.jsx';

export default function AssistenteScreen({ user, onNavigate, onOpenModal }) {
  const [template, setTemplate] = useState('t1');
  const [tone, setTone] = useState('Formal');
  const [selectedReceipts, setSelectedReceipts] = useState({
    r1: true,
    r2: true,
    r3: false,
  });

  const totalSelected =
    (selectedReceipts.r1 ? 1240 : 0) +
    (selectedReceipts.r2 ? 850 : 0) +
    (selectedReceipts.r3 ? 320 : 0);

  function getPreviewText() {
    const sig = user?.pix_key ? `\nChave PIX p/ reembolso: ${user.pix_key}` : '';
    const greeting =
      tone === 'Formal'
        ? 'Olá Sr. Cláudio, segue o resumo auditado da Obra Apto 102 (01/12 a 05/12):'
        : tone === 'Amigável'
        ? 'Oi Sr. Cláudio! Tudo bem? Separei aqui a prestação de contas da Obra Apto 102:'
        : 'Sr. Cláudio, encaminhamos abaixo o fechamento financeiro auditado da Obra Apto 102:';

    if (template === 't2') {
      return `${greeting}\n\n• Reembolso de materiais e serviços aprovados: R$ ${totalSelected.toLocaleString(
        'pt-BR',
        { minimumFractionDigits: 2 }
      )}${sig}\n\nTodos os comprovantes auditados estão anexados.`;
    }
    if (template === 't3') {
      return `Olá Souza Elétrica, identificamos na auditoria do recibo de R$ 320,00 que o CNPJ consta como inapto/baixado. Solicitamos o envio da NF-e válida para liberação do pagamento.`;
    }
    if (template === 't4') {
      return `${greeting}\n\n• Etapas concluídas: Hidráulica, Elétrica e Pintura\n• Investimento auditado: R$ ${totalSelected.toLocaleString(
        'pt-BR',
        { minimumFractionDigits: 2 }
      )}\n• Índice de integridade fiscal: 100% verificado.`;
    }

    const lines = [];
    if (selectedReceipts.r1)
      lines.push('• Material Hidráulico e Elétrico (Depósito Central): R$ 1.240,00');
    if (selectedReceipts.r2) lines.push('• Pintura e Acabamento (Roberto Pintor): R$ 850,00');
    if (selectedReceipts.r3) lines.push('• Serviços Elétricos (Souza Elétrica): R$ 320,00');

    return `${greeting}\n\n${lines.join('\n')}\n\nTotal aprovado: R$ ${totalSelected.toLocaleString(
      'pt-BR',
      { minimumFractionDigits: 2 }
    )}. Todos os comprovantes fiscais estão anexados.${sig}`;
  }

  function handleCopyText() {
    navigator.clipboard?.writeText(getPreviewText());
    onOpenModal('Copiado! 📋', 'Texto da prestação de contas copiado para colar no WhatsApp.');
  }

  function handleSendWhatsapp() {
    const encoded = encodeURIComponent(getPreviewText());
    window.open(`https://wa.me/?text=${encoded}`, '_blank');
  }

  return (
    <div className="screen-assistente">
      <header className="detail-header">
        <button type="button" className="icon-btn" onClick={() => onNavigate('dashboard')}>
          <i className="fas fa-chevron-left"></i>
        </button>
        <div className="header-title-area">
          <h2>Assistente de Escrita IA 🪄✨</h2>
          <p>Especialista Imobiliário & Obras • Conectado aos seus recibos</p>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={() =>
            onOpenModal('Assistente IA', 'Gera textos de prestação de contas e cobrança a partir dos recibos auditados.')
          }
        >
          <i className="fas fa-robot"></i>
        </button>
      </header>

      <div className="content-scroll">
        {/* Projeto Ativo */}
        <div className="project-active">
          <div>
            <h3>Projeto Ativo: Obra Apto 102 • Sr. Cláudio</h3>
            <p>(8 recibos auditados • R$ 12.450,00)</p>
          </div>
          <button
            type="button"
            className="btn-swap"
            onClick={() => onOpenModal('Trocar Projeto', 'Selecione outro projeto para gerar documentos.')}
          >
            Trocar <i className="fas fa-exchange-alt"></i>
          </button>
        </div>

        {/* Templates */}
        <div className="section-title">Templates Inteligentes do Nicho ⚡</div>
        <p style={{ fontSize: '9px', color: 'var(--text-light)', marginBottom: '10px' }}>
          Selecione um modelo para começar
        </p>

        <div className="templates-grid">
          <div
            className={`template-card t1 ${template === 't1' ? 'active' : ''}`}
            onClick={() => setTemplate('t1')}
          >
            <i className="fas fa-file-invoice-dollar"></i>
            <h4>Prestação de Contas p/ Cliente</h4>
            <p>Resumo financeiro e notas anexas</p>
          </div>
          <div
            className={`template-card t2 ${template === 't2' ? 'active' : ''}`}
            onClick={() => setTemplate('t2')}
          >
            <i className="fas fa-envelope-open-text"></i>
            <h4>Cobrança Amigável de Reembolso</h4>
            <p>Notificação elegante de gastos</p>
          </div>
          <div
            className={`template-card t3 ${template === 't3' ? 'active' : ''}`}
            onClick={() => setTemplate('t3')}
          >
            <i className="fas fa-file-alt"></i>
            <h4>Notificar Prestador (PIX/Nota)</h4>
            <p>Solicitar nota ou PIX correto</p>
          </div>
          <div
            className={`template-card t4 ${template === 't4' ? 'active' : ''}`}
            onClick={() => setTemplate('t4')}
          >
            <i className="fas fa-chart-line"></i>
            <h4>Relatório Semanal de Obra</h4>
            <p>Compilado técnico para o cliente</p>
          </div>
        </div>

        {/* Prévia do Documento */}
        <div className="section-title">Prévia do Documento Gerado 📄</div>
        <p style={{ fontSize: '9px', color: 'var(--text-light)', marginBottom: '10px' }}>
          Gerado por IA • Atualizado agora ✨
        </p>

        <div className="card" style={{ padding: '15px' }}>
          <div className="doc-header">
            <div className="doc-user">
              <div className="doc-avatar">👨🏻‍💼</div>
              <div className="doc-user-info">
                <h4>Sr. Cláudio</h4>
                <p>Para: Sr. Cláudio (Cliente)</p>
              </div>
            </div>
            <div className="tone-tags">
              {['Formal', 'Amigável', 'Firme'].map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`tone-tag ${tone === t ? 'active' : ''}`}
                  onClick={() => setTone(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="preview-box">{getPreviewText()}</div>

          <div className="attachments">
            <div className="attachment-pill">
              <i className="fas fa-paperclip"></i> NF-e #8249_DepositoCentral.pdf
            </div>
            <div className="attachment-pill">
              <i className="fas fa-paperclip"></i> Comprovante_PIX_Roberto.pdf
            </div>
          </div>

          <div className="doc-actions">
            <button type="button" className="btn-doc primary" onClick={handleSendWhatsapp}>
              <i className="fab fa-whatsapp"></i> Enviar no WhatsApp
            </button>
            <button
              type="button"
              className="btn-doc secondary"
              onClick={() => onOpenModal('Exportando PDF', 'Gerando PDF formatado da prestação de contas.')}
            >
              <i className="fas fa-download"></i> PDF
            </button>
            <button type="button" className="btn-doc secondary" onClick={handleCopyText}>
              <i className="fas fa-copy"></i> Texto
            </button>
          </div>
        </div>

        {/* Input Chat */}
        <div className="section-title">Peça algo à IA ou envie um áudio 🎙️</div>
        <div className="chat-input-wrapper">
          <div className="chat-input">
            <i className="fas fa-microphone"></i>
            <input type="text" placeholder='Peça algo (ex: "Cobrar nota da Souza Elétrica")...' />
          </div>
          <button
            type="button"
            className="btn-send-circle"
            onClick={() => onOpenModal('Processando IA', 'A IA está adaptando o texto conforme seu pedido...')}
          >
            <i className="fas fa-play"></i>
          </button>
        </div>
        <div
          className="audio-link"
          onClick={() => onOpenModal('Gravando Áudio', 'Fale o comando para gerar a mensagem automaticamente.')}
        >
          <i className="fas fa-microphone"></i> Gravar Áudio
        </div>

        {/* Seletor Granular */}
        <div className="section-title">
          Seletor Granular de Recibos & Itens <i className="fas fa-list text-light"></i>
        </div>
        <p style={{ fontSize: '9px', color: 'var(--text-light)', marginBottom: '10px' }}>
          Marque quais comprovantes entram no documento
        </p>

        <div className="card" style={{ padding: '10px 15px' }}>
          <div className="toggle-row">
            <span>Omitir itens com alerta pendente</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={!selectedReceipts.r3}
                onChange={(e) => setSelectedReceipts((p) => ({ ...p, r3: !e.target.checked }))}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="receipt-check">
            <div className="receipt-left">
              <div
                className={`checkbox-custom ${selectedReceipts.r1 ? 'checked' : ''}`}
                onClick={() => setSelectedReceipts((p) => ({ ...p, r1: !p.r1 }))}
              >
                {selectedReceipts.r1 && <i className="fas fa-check"></i>}
              </div>
              <div className="receipt-info">
                <h4>NF-e #8249 • Depósito Central</h4>
                <span className="receipt-badge badge-green">Aprovado ✓</span>
              </div>
            </div>
            <div className="receipt-value">R$ 1.240,00</div>
          </div>

          <div className="receipt-check">
            <div className="receipt-left">
              <div
                className={`checkbox-custom ${selectedReceipts.r2 ? 'checked' : ''}`}
                onClick={() => setSelectedReceipts((p) => ({ ...p, r2: !p.r2 }))}
              >
                {selectedReceipts.r2 && <i className="fas fa-check"></i>}
              </div>
              <div className="receipt-info">
                <h4>PIX • Roberto Pintor</h4>
                <span className="receipt-badge badge-green">Verificado ✓</span>
              </div>
            </div>
            <div className="receipt-value">R$ 850,00</div>
          </div>

          <div className="receipt-check">
            <div className="receipt-left">
              <div
                className={`checkbox-custom ${selectedReceipts.r3 ? 'checked' : ''}`}
                onClick={() => setSelectedReceipts((p) => ({ ...p, r3: !p.r3 }))}
              >
                {selectedReceipts.r3 && <i className="fas fa-check"></i>}
              </div>
              <div className="receipt-info">
                <h4>Recibo • Souza Elétrica</h4>
                <span className="receipt-badge badge-orange">CNPJ Inapto ⚠</span>
              </div>
            </div>
            <div className="receipt-value">R$ 320,00</div>
          </div>
        </div>

        {/* Personalização */}
        <div className="section-title">
          Personalização, Tradução & Assinatura <i className="fas fa-cog text-light"></i>
        </div>
        <div className="card" style={{ padding: '10px 15px' }}>
          <div className="toggle-row">
            <span>Traduzir códigos técnicos p/ linguagem simples</span>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
          <div className="toggle-row">
            <span>Incluir assinatura e dados PIX p/ reembolso</span>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>

          <p
            style={{
              fontSize: '10px',
              fontWeight: 600,
              color: 'var(--text-dark)',
              marginTop: '15px',
              marginBottom: '5px',
            }}
          >
            Canais e Ações Adicionais
          </p>
          <div className="channels-grid">
            <button
              type="button"
              className="btn-channel"
              onClick={() => onOpenModal('E-mail', 'Abrindo cliente de e-mail...')}
            >
              <i className="fas fa-envelope"></i> Enviar por E-mail
            </button>
            <button
              type="button"
              className="btn-channel"
              onClick={() => onOpenModal('Lembrete', 'Lembrete agendado para daqui a 48h.')}
            >
              <i className="far fa-clock"></i> Agendar Lembrete (48h)
            </button>
            <button
              type="button"
              className="btn-channel"
              style={{ minWidth: '100%' }}
              onClick={() => onOpenModal('Rascunho Salvo', 'Documento salvo nos rascunhos.')}
            >
              <i className="far fa-save"></i> Salvar Rascunho
            </button>
          </div>
        </div>

        {/* Histórico */}
        <div className="section-title">
          Histórico de Comunicações & Rascunhos <i className="far fa-clock text-light"></i>
        </div>
        <div className="card" style={{ padding: '5px 15px' }}>
          <div className="history-item">
            <div className="history-info">
              <h4>05/12 • Prestação de Contas enviada p/ Sr. Cláudio</h4>
              <p>Via WhatsApp • 8 recibos anexados</p>
            </div>
            <span className="history-badge badge-green">Enviado ✓</span>
          </div>
          <div className="history-item">
            <div className="history-info">
              <h4>03/12 • Cobrança de NF-e enviada p/ Souza Elétrica</h4>
              <p>Solicitação de nota válida</p>
            </div>
            <span className="history-badge badge-orange">Aguardando ⏳</span>
          </div>
        </div>

        <div className="chat-bubble">
          <div className="avatar">
            <i className="fas fa-robot"></i>
          </div>
          <p>
            <strong>Copiloto IA:</strong> "Personalize os itens e canais acima. Tudo pronto para disparar!"
          </p>
        </div>
      </div>

      <BottomNav activeScreen="assistente" onNavigate={onNavigate} />
    </div>
  );
}
