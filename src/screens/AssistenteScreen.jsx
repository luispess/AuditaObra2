import React, { useState } from 'react';
import '../styles/assistente.css';

export default function AssistenteScreen({
  user,
  projects = [],
  activeProjectId,
  onNavigate,
  onOpenModal,
}) {
  const [template, setTemplate] = useState('prestacao');
  const [tone, setTone] = useState('Formal');

  const currentProject =
    projects.find((p) => p.id === activeProjectId) || {
      title: 'Residencial Villa Verde',
      client_name: 'Carlos Eduardo',
      budget: 85000,
    };

  const pixKey = user?.pix_key || 'mariana@estudioarq.com.br';

  const getMessageBody = () => {
    if (template === 'prestacao') {
      return `📊 *PRESTAÇÃO DE CONTAS • ${currentProject.title.toUpperCase()}*
Olá, ${
        currentProject.client_name || 'Cliente'
      }! Segue o fechamento auditado desta semana:

• Orçamento aprovado: R$ ${Number(
        currentProject.budget || 85000
      ).toLocaleString('pt-BR')}
• Total auditado (Notas & PIX): R$ 54.280,00
• Economia gerada (glosas evitadas): R$ 4.890,00

Todos os comprovantes possuem hash SHA-256 verificado.
Chave PIX para reembolso: ${pixKey}`;
    }
    if (template === 'cobranca') {
      return `🛡️ *NOTIFICAÇÃO DE AUDITORIA • PIX AGENDADO*
Prezado fornecedor, identificamos que o comprovante enviado consta como *PIX Agendado*.

Para liberação da entrega na obra *${currentProject.title}*, solicitamos o envio do comprovante efetivamente liquidado.`;
    }
    if (template === 'glosa') {
      return `⚖️ *SOLICITAÇÃO DE REVISÃO COMERCIAL (SINAPI)*
Olá! Na conferência da NF #8249 para *${currentProject.title}*, identificamos variação de +18% em relação à referência regional.

Solicitamos a carta de correção ou desconto no próximo faturamento.`;
    }
    return `📁 *FECHAMENTO CONTÁBIL MENSAL*
Enviando pacote consolidado de XMLs fiscais, comprovantes liquidados e trilha forense da obra *${currentProject.title}* para escrituração.`;
  };

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(getMessageBody()).catch(() => {});
    }
    onOpenModal?.(
      'Relatório Pronto no Clipboard!',
      'Mensagem formatada com valores auditados e sua chave PIX copiada para o WhatsApp.'
    );
  };

  return (
    <div className="screen-assistente">
      <div className="detail-header">
        <button
          type="button"
          className="icon-btn"
          onClick={() => onNavigate('dashboard')}
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <div className="header-title-area">
          <h2>Copiloto de Comunicação</h2>
          <p>Prestação de Contas &amp; Cobranças em 1 Toque</p>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={() => onNavigate('perfil')}
        >
          <i className="fa-solid fa-key"></i>
        </button>
      </div>

      <div className="content-scroll">
        <div className="project-active">
          <div>
            <h3>{currentProject.title}</h3>
            <p>Chave PIX vinculada: {pixKey}</p>
          </div>
          <i className="fa-solid fa-shield-halved" style={{ color: '#34D399' }}></i>
        </div>

        <div className="templates-grid">
          <div
            className={`template-card ${template === 'prestacao' ? 'active' : ''}`}
            onClick={() => setTemplate('prestacao')}
          >
            <i className="fa-solid fa-file-invoice"></i>
            <h4>Prestação de Contas</h4>
            <p>Resumo semanal transparente para o proprietário.</p>
          </div>

          <div
            className={`template-card ${template === 'cobranca' ? 'active' : ''}`}
            onClick={() => setTemplate('cobranca')}
          >
            <i className="fa-solid fa-ban"></i>
            <h4>Bloquear PIX Agendado</h4>
            <p>Exige comprovante liquidado antes da entrega.</p>
          </div>

          <div
            className={`template-card ${template === 'glosa' ? 'active' : ''}`}
            onClick={() => setTemplate('glosa')}
          >
            <i className="fa-solid fa-scale-balanced"></i>
            <h4>Glosa de Sobrepreço</h4>
            <p>Contesta itens acima da tabela SINAPI.</p>
          </div>

          <div
            className={`template-card ${template === 'contador' ? 'active' : ''}`}
            onClick={() => setTemplate('contador')}
          >
            <i className="fa-solid fa-calculator"></i>
            <h4>Pacote Contador</h4>
            <p>Consolida XMLs e notas fiscais do mês.</p>
          </div>
        </div>

        <div className="card">
          <div className="doc-header">
            <strong style={{ fontSize: '12px' }}>Prévia Inteligente</strong>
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

          <div className="preview-box">{getMessageBody()}</div>

          <button type="button" className="btn-copy-wa" onClick={handleCopy}>
            <i className="fa-brands fa-whatsapp"></i> Copiar Mensagem para WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
