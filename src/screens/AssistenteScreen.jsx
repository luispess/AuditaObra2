import React, { useState, useEffect } from 'react';
import '../styles/assistente.css';
import BottomNav from '../components/BottomNav.jsx';
import { downloadTextFile } from '../services/api.js';

export default function AssistenteScreen({
  user,
  projects,
  selectedProjectId,
  onSelectProject,
  preset,
  activeAlertsCount,
  onNavigate,
  onOpenModal,
}) {
  const activeProject = projects.find((p) => p.id === selectedProjectId) || projects[0];
  const clientName = activeProject?.client_name || 'Sr. Cláudio';

  const [template, setTemplate] = useState('t1');
  const [tone, setTone] = useState('Formal');
  const [customDraft, setCustomDraft] = useState('');
  const [aiPrompt, setAiPrompt] = useState('');
  const [showProjectSwitcher, setShowProjectSwitcher] = useState(false);

  const [translateTerms, setTranslateTerms] = useState(true);
  const [includeSignature, setIncludeSignature] = useState(true);

  const [selectedReceipts, setSelectedReceipts] = useState({
    r1: true,
    r2: true,
    r3: false,
  });

  const [historyList, setHistoryList] = useState([
    {
      title: '05/12 • Prestação de Contas enviada p/ Sr. Cláudio',
      sub: 'Via WhatsApp • 8 recibos anexados',
      badge: 'Enviado ✓',
      badgeClass: 'badge-green',
    },
    {
      title: '03/12 • Cobrança de NF-e enviada p/ Souza Elétrica',
      sub: 'Solicitação de nota válida',
      badge: 'Aguardando ⏳',
      badgeClass: 'badge-orange',
    },
  ]);

  useEffect(() => {
    if (!preset) return;
    if (preset.projectId) onSelectProject(preset.projectId);
    if (preset.template) setTemplate(preset.template);
    setCustomDraft(preset.customDraft || '');
  }, [preset]);

  const totalSelected =
    (selectedReceipts.r1 ? 1240 : 0) +
    (selectedReceipts.r2 ? 850 : 0) +
    (selectedReceipts.r3 ? 320 : 0);

  function getPreviewText() {
    if (customDraft) return customDraft;

    const savedProfile = JSON.parse(localStorage.getItem('auditaobra_profile') || '{}');
    const sigLines = [];
    if (includeSignature) {
      if (user?.pix_key) sigLines.push(`Chave PIX p/ reembolso: ${user.pix_key}`);
      if (savedProfile.signature) sigLines.push(savedProfile.signature);
    }
    const sig = sigLines.length > 0 ? `\n\n${sigLines.join('\n')}` : '';

    const greeting =
      tone === 'Formal'
        ? `Olá ${clientName}, segue o resumo auditado da ${activeProject.title}:`
        : tone === 'Amigável'
        ? `Oi ${clientName}! Tudo bem? Separei aqui a prestação de contas da ${activeProject.title}:`
        : `${clientName}, encaminhamos abaixo o fechamento financeiro auditado da ${activeProject.title}:`;

    if (template === 't2') {
      return `${greeting}\n\n• Reembolso de materiais e serviços aprovados: R$ ${totalSelected.toLocaleString(
        'pt-BR',
        { minimumFractionDigits: 2 }
      )}\n\nTodos os comprovantes auditados estão anexados.${sig}`;
    }
    if (template === 't3') {
      return `Olá Souza Elétrica, identificamos na auditoria do recibo de R$ 320,00 (${activeProject.title}) que o CNPJ consta como inapto/baixado. Solicitamos o envio da NF-e válida para liberação do pagamento.${sig}`;
    }
    if (template === 't4') {
      return `${greeting}\n\n• Etapas concluídas: Hidráulica, Elétrica e Pintura\n• Investimento auditado: R$ ${totalSelected.toLocaleString(
        'pt-BR',
        { minimumFractionDigits: 2 }
      )}\n• Índice de integridade fiscal: 100% verificado.${sig}`;
    }

    const lines = [];
    if (selectedReceipts.r1) {
      lines.push(
        translateTerms
          ? '• Tubos, conexões e cabos elétricos (Depósito Central): R$ 1.240,00'
          : '• NF-e #8249 NCM 3917/8544 (Depósito Central): R$ 1.240,00'
      );
    }
    if (selectedReceipts.r2) {
      lines.push('• Pintura e Acabamento (Roberto Pintor): R$ 850,00');
    }
    if (selectedReceipts.r3) {
      lines.push('• Serviços Elétricos (Souza Elétrica): R$ 320,00');
    }

    return `${greeting}\n\n${lines.join('\n')}\n\nTotal aprovado: R$ ${totalSelected.toLocaleString(
      'pt-BR',
      { minimumFractionDigits: 2 }
    )}. Todos os comprovantes fiscais estão anexados.${sig}`;
  }

  function handleRunAiCommand(e) {
    e?.preventDefault();
    if (!aiPrompt.trim()) return;
    const cmd = aiPrompt.trim();
    setCustomDraft(
      `Olá ${clientName}, conforme solicitado ("${cmd}"), segue atualização da ${activeProject.title}: valor auditado de R$ ${totalSelected.toLocaleString(
        'pt-BR',
        { minimumFractionDigits: 2 }
      )} com comprovantes conferidos pelo Copiloto AuditaObra.`
    );
    setAiPrompt('');
    onOpenModal('Texto Adaptado pela IA ✨', 'A prévia acima foi atualizada conforme o seu comando.');
  }

  function handleCopyText() {
    navigator.clipboard?.writeText(getPreviewText());
    onOpenModal('Copiado! 📋', 'Texto da prestação de contas copiado para colar no WhatsApp.');
  }

  function handleSendWhatsapp() {
    const text = getPreviewText();
    setHistoryList((prev) => [
      {
        title: `Agora • Enviado p/ ${clientName} (${activeProject.title})`,
        sub: 'Disparado via WhatsApp • Auditado IA',
        badge: 'Enviado ✓',
        badgeClass: 'badge-green',
      },
      ...prev,
    ]);
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  }

  function handleExportDocument() {
    downloadTextFile(
      `Prestacao_Contas_${activeProject.title.replace(/\s+/g, '_')}.txt`,
      getPreviewText()
    );
    onOpenModal('Documento Exportado! 📄', 'Prestação de contas salva no seu dispositivo.');
  }

  function handleSaveDraft() {
    setHistoryList((prev) => [
      {
        title: `Agora • Rascunho salvo (${activeProject.title})`,
        sub: `Destinatário: ${clientName}`,
        badge: 'Rascunho 📝',
        badgeClass: 'badge-orange',
      },
      ...prev,
    ]);
    onOpenModal('Rascunho Salvo! 💾', 'Seu texto foi salvo no histórico abaixo.');
  }

  return (
    <div className="screen-assistente">
      <header className="detail-header">
        <button type="button" className="icon-btn" onClick={() => onNavigate('dashboard')}>
          <i className="fas fa-chevron-left"></i>
        </button>
        <div className="header-title-area">
          <h2>Assistente de Escrita IA 🪄✨</h2>
          <p>Especialista Imobiliário &amp; Obras • Conectado aos seus recibos</p>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={() => onNavigate('recibo')}
          title="Ver Recibos"
        >
          <i className="fas fa-file-invoice"></i>
        </button>
      </header>

      <div className="content-scroll">
        {/* Projeto Ativo */}
        <div className="project-active">
          <div>
            <h3>
              Projeto Ativo: {activeProject.title} • {clientName}
            </h3>
            <p>
              ({activeProject.receiptCount || 8} recibos auditados • R${' '}
              {Number(activeProject.spent || 12450).toLocaleString('pt-BR', {
                minimumFractionDigits: 2,
              })}
              )
            </p>
          </div>
          <button
            type="button"
            className="btn-swap"
            onClick={() => setShowProjectSwitcher(!showProjectSwitcher)}
          >
            Trocar <i className="fas fa-exchange-alt"></i>
          </button>
        </div>

        {showProjectSwitcher && (
          <div className="card" style={{ padding: '10px 12px', marginBottom: '14px' }}>
            <p style={{ fontSize: '10px', fontWeight: 600, marginBottom: '8px' }}>
              Selecione o projeto ativo:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {projects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`tone-tag ${p.id === activeProject.id ? 'active' : ''}`}
                  style={{ padding: '6px 10px', fontSize: '10px' }}
                  onClick={() => {
                    onSelectProject(p.id);
                    setCustomDraft('');
                    setShowProjectSwitcher(false);
                  }}
                >
                  {p.title} ({p.client_name || 'Cliente'})
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Templates */}
        <div className="section-title">Templates Inteligentes do Nicho ⚡</div>
        <p style={{ fontSize: '9px', color: 'var(--text-light)', marginBottom: '10px' }}>
          Selecione um modelo para começar
        </p>

        <div className="templates-grid">
          <div
            className={`template-card t1 ${template === 't1' && !customDraft ? 'active' : ''}`}
            onClick={() => {
              setTemplate('t1');
              setCustomDraft('');
            }}
          >
            <i className="fas fa-file-invoice-dollar"></i>
            <h4>Prestação de Contas p/ Cliente</h4>
            <p>Resumo financeiro e notas anexas</p>
          </div>
          <div
            className={`template-card t2 ${template === 't2' && !customDraft ? 'active' : ''}`}
            onClick={() => {
              setTemplate('t2');
              setCustomDraft('');
            }}
          >
            <i className="fas fa-envelope-open-text"></i>
            <h4>Cobrança Amigável de Reembolso</h4>
            <p>Notificação elegante de gastos</p>
          </div>
          <div
            className={`template-card t3 ${template === 't3' && !customDraft ? 'active' : ''}`}
            onClick={() => {
              setTemplate('t3');
              setCustomDraft('');
            }}
          >
            <i className="fas fa-file-alt"></i>
            <h4>Notificar Prestador (PIX/Nota)</h4>
            <p>Solicitar nota ou PIX correto</p>
          </div>
          <div
            className={`template-card t4 ${template === 't4' && !customDraft ? 'active' : ''}`}
            onClick={() => {
              setTemplate('t4');
              setCustomDraft('');
            }}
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
                <h4>{clientName}</h4>
                <p>Para: {clientName} (Cliente)</p>
              </div>
            </div>
            <div className="tone-tags">
              {['Formal', 'Amigável', 'Firme'].map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`tone-tag ${tone === t ? 'active' : ''}`}
                  onClick={() => {
                    setTone(t);
                    setCustomDraft('');
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="preview-box">{getPreviewText()}</div>

          <div className="attachments">
            <div className="attachment-pill" onClick={() => onNavigate('recibo')} style={{ cursor: 'pointer' }}>
              <i className="fas fa-paperclip"></i> NF-e #8249_DepositoCentral.pdf
            </div>
            <div className="attachment-pill" onClick={() => onNavigate('recibo')} style={{ cursor: 'pointer' }}>
              <i className="fas fa-paperclip"></i> Comprovante_PIX_Roberto.pdf
            </div>
          </div>

          <div className="doc-actions">
            <button type="button" className="btn-doc primary" onClick={handleSendWhatsapp}>
              <i className="fab fa-whatsapp"></i> WhatsApp
            </button>
            <button type="button" className="btn-doc secondary" onClick={handleExportDocument}>
              <i className="fas fa-download"></i> Arquivo
            </button>
            <button type="button" className="btn-doc secondary" onClick={handleCopyText}>
              <i className="fas fa-copy"></i> Copiar
            </button>
          </div>
        </div>

        {/* Input Chat Funcional */}
        <div className="section-title">Peça algo à IA ou envie um áudio 🎙️</div>
        <form className="chat-input-wrapper" onSubmit={handleRunAiCommand}>
          <div className="chat-input">
            <i className="fas fa-microphone"></i>
            <input
              type="text"
              placeholder='Peça algo (ex: "Cobrar nota da Souza Elétrica")...'
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-send-circle">
            <i className="fas fa-play"></i>
          </button>
        </form>
        <div
          className="audio-link"
          onClick={() =>
            onOpenModal('Gravando Áudio 🎙️', 'Fale o comando para gerar a mensagem automaticamente.')
          }
        >
          <i className="fas fa-microphone"></i> Gravar Áudio
        </div>

        {/* Seletor Granular */}
        <div className="section-title">
          Seletor Granular de Recibos &amp; Itens <i className="fas fa-list text-light"></i>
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
                onChange={(e) => {
                  setCustomDraft('');
                  setSelectedReceipts((p) => ({ ...p, r3: !e.target.checked }));
                }}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="receipt-check">
            <div className="receipt-left">
              <div
                className={`checkbox-custom ${selectedReceipts.r1 ? 'checked' : ''}`}
                onClick={() => {
                  setCustomDraft('');
                  setSelectedReceipts((p) => ({ ...p, r1: !p.r1 }));
                }}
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
                onClick={() => {
                  setCustomDraft('');
                  setSelectedReceipts((p) => ({ ...p, r2: !p.r2 }));
                }}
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
                onClick={() => {
                  setCustomDraft('');
                  setSelectedReceipts((p) => ({ ...p, r3: !p.r3 }));
                }}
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
          Personalização, Tradução &amp; Assinatura <i className="fas fa-cog text-light"></i>
        </div>
        <div className="card" style={{ padding: '10px 15px' }}>
          <div className="toggle-row">
            <span>Traduzir códigos técnicos p/ linguagem simples</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={translateTerms}
                onChange={(e) => {
                  setCustomDraft('');
                  setTranslateTerms(e.target.checked);
                }}
              />
              <span className="slider"></span>
            </label>
          </div>
          <div className="toggle-row">
            <span>Incluir assinatura e dados PIX p/ reembolso</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={includeSignature}
                onChange={(e) => {
                  setCustomDraft('');
                  setIncludeSignature(e.target.checked);
                }}
              />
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
              onClick={() =>
                window.open(
                  `mailto:?subject=${encodeURIComponent(
                    `Prestação de Contas - ${activeProject.title}`
                  )}&body=${encodeURIComponent(getPreviewText())}`,
                  '_blank'
                )
              }
            >
              <i className="fas fa-envelope"></i> Enviar por E-mail
            </button>
            <button
              type="button"
              className="btn-channel"
              onClick={() =>
                onOpenModal('Lembrete Agendado ⏰', 'O Copiloto lembrará você em 48h caso o cliente não responda.')
              }
            >
              <i className="far fa-clock"></i> Agendar Lembrete (48h)
            </button>
            <button
              type="button"
              className="btn-channel"
              style={{ minWidth: '100%' }}
              onClick={handleSaveDraft}
            >
              <i className="far fa-save"></i> Salvar Rascunho
            </button>
          </div>
        </div>

        {/* Histórico */}
        <div className="section-title">
          Histórico de Comunicações &amp; Rascunhos <i className="far fa-clock text-light"></i>
        </div>
        <div className="card" style={{ padding: '5px 15px' }}>
          {historyList.map((item, idx) => (
            <div key={idx} className="history-item">
              <div className="history-info">
                <h4>{item.title}</h4>
                <p>{item.sub}</p>
              </div>
              <span className={`history-badge ${item.badgeClass}`}>{item.badge}</span>
            </div>
          ))}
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

      <BottomNav activeScreen="assistente" onNavigate={onNavigate} alertCount={activeAlertsCount} />
    </div>
  );
}
