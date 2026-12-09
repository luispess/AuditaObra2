import React, { useState } from 'react';
import '../styles/auditar.css';
import BottomNav from '../components/BottomNav.jsx';

export default function AuditarScreen({ onNavigate, onOpenModal }) {
  const [activeFilter, setActiveFilter] = useState('todos');
  const [blockScheduled, setBlockScheduled] = useState(true);

  const filters = [
    { id: 'todos', label: 'Todos (3)' },
    { id: 'pix', label: 'PIX Agendado' },
    { id: 'duplicado', label: 'Duplicados' },
    { id: 'cnpj', label: 'CNPJ/Fiscal' },
    { id: 'sobrepreco', label: 'Sobrepreço' },
  ];

  return (
    <div className="screen-auditar">
      <header className="detail-header">
        <button type="button" className="icon-btn" onClick={() => onNavigate('dashboard')}>
          <i className="fas fa-chevron-left"></i>
        </button>
        <div className="header-title-area">
          <h2>Central de Auditoria IA 🛡️</h2>
          <p>Auditor Forense • 3 pendências detectadas</p>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={() =>
            onOpenModal('Auditor Forense IA', 'Varredura automática contra PIX agendado, duplicidade e CNPJ inapto.')
          }
        >
          <i className="fas fa-robot"></i>
        </button>
      </header>

      <div className="content-scroll">
        {/* KPIs */}
        <div className="kpi-grid">
          <div className="kpi-card risk">
            <h4>Em Risco:</h4>
            <h2>
              R$ 925,00 <i className="fas fa-exclamation-triangle" style={{ fontSize: '10px' }}></i>
            </h2>
            <p>3 incidências ativas</p>
          </div>
          <div className="kpi-card savings">
            <h4>Economia Mês:</h4>
            <h2>
              R$ 1.150 <i className="fas fa-trophy" style={{ fontSize: '10px' }}></i>
            </h2>
            <p>Evitado em fraudes</p>
          </div>
          <div className="kpi-card score">
            <h4>Score Integridade:</h4>
            <h2>
              96% <i className="fas fa-check-circle" style={{ fontSize: '10px' }}></i>
            </h2>
            <p>Excelente • Nível 10</p>
          </div>
        </div>

        {/* Filtros */}
        <div className="filters-scroll">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`filter-pill ${activeFilter === f.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Varredura Forense */}
        <div className="scan-card">
          <div className="scan-title">
            Varredura Forense Ativa <i className="fas fa-search text-light" style={{ fontSize: '12px' }}></i>
          </div>
          <div className="scan-desc">IA revisando metadados, chaves PIX e notas em tempo real</div>

          <button
            type="button"
            className="btn-scan"
            onClick={() =>
              onOpenModal('Varredura Iniciada 🔍', 'Analisando todos os recibos em busca de fraudes...')
            }
          >
            <span className="scan-badge">Lê em 3s!</span>
            <i className="fas fa-bolt"></i> Rodar Auditoria Completa Agora
          </button>

          <div className="toggle-row">
            <span>Bloqueio Automático de PIX Agendado: {blockScheduled ? 'ON' : 'OFF'}</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={blockScheduled}
                onChange={(e) => setBlockScheduled(e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        {/* Alerta 1: PIX Agendado */}
        {(activeFilter === 'todos' || activeFilter === 'pix') && (
          <div className="alert-card danger">
            <div className="alert-title">
              <i className="fas fa-exclamation-triangle"></i> PIX Agendado (Não Liquidado) • R$ 420,00
            </div>
            <div className="alert-subtitle">Prestador: Elétrica Silva • Obra Apto 102 • Agendado p/ 07/12</div>

            <div className="alert-box red-text">
              <i className="fas fa-search"></i>
              <span>
                <strong>Alerta Forense:</strong> Comprovante de agendamento, não foi pago de fato. Risco de cancelamento.
              </span>
            </div>

            <div className="alert-actions">
              <button
                type="button"
                className="btn-alert-outline"
                onClick={() =>
                  onOpenModal(
                    'Cobrando Prestador',
                    'IA gerou mensagem para o WhatsApp cobrando o PIX definitivo.'
                  )
                }
              >
                <i className="fas fa-comments"></i> Cobrar PIX Definitivo (IA)
              </button>
              <button
                type="button"
                className="btn-alert-solid"
                onClick={() => onOpenModal('Rejeitado', 'Recibo rejeitado e removido do caixa.')}
              >
                Rejeitar <i className="fas fa-times"></i>
              </button>
            </div>
          </div>
        )}

        {/* Alerta 2: Duplicidade */}
        {(activeFilter === 'todos' || activeFilter === 'duplicado') && (
          <div className="alert-card warning">
            <div className="alert-title">
              <i className="fas fa-copy"></i> Possível Duplicidade • R$ 185,00
            </div>
            <div className="alert-subtitle">Depósito Central • Nota enviada 2x (03/12 e 05/12)</div>

            <div className="alert-box">
              <i className="fas fa-file-invoice"></i>
              <span>
                <strong>99% Idênticas:</strong> Mesmo valor, data e itens (Cimento CP-II)
              </span>
            </div>

            <div className="alert-actions">
              <button
                type="button"
                className="btn-alert-outline"
                onClick={() => onOpenModal('Mesclando', 'Cópia excluída com sucesso.')}
              >
                <i className="fas fa-trash"></i> Mesclar / Excluir Cópia
              </button>
              <button
                type="button"
                className="btn-alert-solid"
                onClick={() => onOpenModal('Mantido', 'Ambos os recibos foram mantidos.')}
              >
                Manter Ambas <i className="fas fa-check"></i>
              </button>
            </div>
          </div>
        )}

        {/* Alerta 3: CNPJ Inapto */}
        {(activeFilter === 'todos' || activeFilter === 'cnpj') && (
          <div className="alert-card warning">
            <div className="alert-title">
              <i className="fas fa-exclamation-triangle"></i> CNPJ Inapto & CNAE Divergente • R$ 320,00
            </div>
            <div className="alert-subtitle">
              Souza Elétrica • CNPJ 23.456.789/0001-12 baixado na Receita Federal
            </div>

            <div className="alert-box red-text" style={{ background: '#FFF5F5', borderColor: '#FFCACA' }}>
              <i className="fas fa-ban"></i>
              <span>
                <strong>Irregular:</strong> CNPJ inativo/baixado. Prestador irregular fiscalmente.
              </span>
            </div>

            <div className="alert-actions">
              <button
                type="button"
                className="btn-alert-outline"
                onClick={() =>
                  onOpenModal('Solicitando', 'E-mail de solicitação de nota válida enviado.')
                }
              >
                <i className="fas fa-envelope"></i> Solicitar Nota Válida
              </button>
              <button
                type="button"
                className="btn-alert-solid"
                onClick={() =>
                  onOpenModal('Bloqueado', 'Fornecedor bloqueado para futuros lançamentos.')
                }
              >
                Bloquear Fornecedor <i className="fas fa-lock"></i>
              </button>
            </div>
          </div>
        )}

        {/* Alerta 4: Sobrepreço */}
        {(activeFilter === 'todos' || activeFilter === 'sobrepreco') && (
          <div className="alert-card warning">
            <div className="alert-title" style={{ color: '#d67e10' }}>
              <i className="fas fa-lightbulb"></i> Alerta de Sobrepreço • +12% (R$ 60,00)
            </div>
            <div className="alert-subtitle">Depósito Central • Cabo Flexível 4mm 100m</div>

            <div className="alert-box">
              <i className="fas fa-search"></i>
              <span>
                <strong>Auditoria Forense:</strong> Pago R$ 540,00 vs. Média Regional R$ 480,00
              </span>
            </div>

            <div className="alert-actions">
              <button
                type="button"
                className="btn-alert-outline"
                onClick={() =>
                  onOpenModal('Negociando', 'IA enviou mensagem ao fornecedor pedindo desconto.')
                }
              >
                <i className="fas fa-comments"></i> Negociar Desconto (IA)
              </button>
              <button
                type="button"
                className="btn-alert-solid"
                onClick={() => onOpenModal('Aceito', 'Valor aceito sem contestação.')}
              >
                Aceitar Valor <i className="fas fa-check"></i>
              </button>
            </div>
          </div>
        )}

        {/* Regras de Auditoria */}
        <div className="rules-card">
          <div className="summary-title">
            Regras de Auditoria Automática <i className="fas fa-cog text-light"></i>
          </div>

          <div className="rule-item">
            <span>Bloquear PIX Agendado automaticamente</span>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
          <div className="rule-item">
            <span>Checar CNPJ & CNAE na Receita Federal</span>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
          <div className="rule-item">
            <span>Alertar sobrepreço acima de 10%</span>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
          <div className="rule-item">
            <span>Detectar itens pessoais / bebidas</span>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>

          <button
            type="button"
            className="btn-link"
            onClick={() => onNavigate('perfil')}
          >
            <i className="fas fa-cog"></i> Gerenciar Regras Customizadas
          </button>
        </div>

        {/* Resumo Concluído */}
        <div className="summary-card">
          <div className="summary-title">
            Resumo de Auditorias Concluídas <i className="fas fa-check-circle" style={{ color: 'var(--green)' }}></i>
          </div>

          <div className="summary-content">
            <h4>
              <i className="fas fa-check-circle"></i> 79 Recibos Aprovados sem Ressalvas
            </h4>
            <p>
              <i className="far fa-clock"></i> Última varredura: Hoje às 14:33
            </p>
            <p>
              Economia estimada em fraudes e erros: <strong style={{ color: 'var(--green)' }}>R$ 1.150,00</strong>
            </p>
          </div>

          <button
            type="button"
            className="btn-export-log"
            onClick={() =>
              onOpenModal(
                'Exportando... 📄',
                'Gerando PDF com o log completo de auditoria para o contador.'
              )
            }
          >
            Exportar Log Forense para Contador (PDF) <i className="fas fa-download"></i>
          </button>
        </div>

        {/* Chat IA */}
        <div className="chat-bubble">
          <div className="avatar">
            <i className="fas fa-robot"></i>
          </div>
          <p>
            <strong>Copiloto IA:</strong> "Tudo verificado por aqui. Alguma dúvida sobre as regras?"
          </p>
        </div>
      </div>

      <BottomNav activeScreen="auditar" onNavigate={onNavigate} />
    </div>
  );
}
