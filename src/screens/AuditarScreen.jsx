import React, { useState } from 'react';
import '../styles/auditar.css';
import BottomNav from '../components/BottomNav.jsx';
import { downloadTextFile } from '../services/api.js';

export default function AuditarScreen({
  alerts,
  savedSavings,
  auditRules,
  onUpdateRules,
  onResolveAlert,
  onOpenAssistente,
  onNavigate,
  onOpenModal,
}) {
  const [activeFilter, setActiveFilter] = useState('todos');

  const totalAtRisk = alerts.reduce((acc, a) => acc + Number(a.amount || 0), 0);

  const filters = [
    { id: 'todos', label: `Todos (${alerts.length})` },
    { id: 'pix', label: 'PIX Agendado' },
    { id: 'duplicado', label: 'Duplicados' },
    { id: 'cnpj', label: 'CNPJ/Fiscal' },
    { id: 'sobrepreco', label: 'Sobrepreço' },
  ];

  const visibleAlerts =
    activeFilter === 'todos' ? alerts : alerts.filter((a) => a.category === activeFilter);

  function toggleRule(key) {
    const next = { ...auditRules, [key]: !auditRules[key] };
    onUpdateRules(next);
    const saved = JSON.parse(localStorage.getItem('auditaobra_profile') || '{}');
    localStorage.setItem(
      'auditaobra_profile',
      JSON.stringify({
        ...saved,
        rules: {
          scheduled: next.scheduled,
          duplicate: next.duplicate,
          cnpj: next.cnpj,
        },
      })
    );
  }

  function handleExportAuditLog() {
    const logContent = [
      'AUDITAOBRA - LOG FORENSE DE AUDITORIA IA',
      `Data/Hora: ${new Date().toLocaleString('pt-BR')}`,
      `Pendências Ativas: ${alerts.length} (R$ ${totalAtRisk.toLocaleString('pt-BR', { minimumFractionDigits: 2 })})`,
      `Economia Confirmada: R$ ${savedSavings.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
      '------------------------------------------------------------',
      ...alerts.map((a) => `[${a.category.toUpperCase()}] ${a.title} - ${a.subtitle}`),
    ];
    downloadTextFile('Log_Forense_AuditaObra.txt', logContent.join('\n'));
    onOpenModal(
      'Log Forense Exportado! 📄',
      'Relatório completo de auditoria salvo e pronto para envio ao contador.'
    );
  }

  return (
    <div className="screen-auditar">
      <header className="detail-header">
        <button type="button" className="icon-btn" onClick={() => onNavigate('dashboard')}>
          <i className="fas fa-chevron-left"></i>
        </button>
        <div className="header-title-area">
          <h2>Central de Auditoria IA 🛡️</h2>
          <p>
            Auditor Forense • {alerts.length}{' '}
            {alerts.length === 1 ? 'pendência detectada' : 'pendências detectadas'}
          </p>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={() => onNavigate('assistente')}
          title="Abrir Assistente IA"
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
              R$ {totalAtRisk.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}{' '}
              <i className="fas fa-exclamation-triangle" style={{ fontSize: '10px' }}></i>
            </h2>
            <p>
              {alerts.length} {alerts.length === 1 ? 'incidência ativa' : 'incidências ativas'}
            </p>
          </div>
          <div className="kpi-card savings">
            <h4>Economia Mês:</h4>
            <h2>
              R$ {savedSavings.toLocaleString('pt-BR')}{' '}
              <i className="fas fa-trophy" style={{ fontSize: '10px' }}></i>
            </h2>
            <p>Evitado em fraudes</p>
          </div>
          <div className="kpi-card score">
            <h4>Score Integridade:</h4>
            <h2>
              {alerts.length === 0 ? '100%' : '96%'}{' '}
              <i className="fas fa-check-circle" style={{ fontSize: '10px' }}></i>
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
              onOpenModal(
                'Varredura Concluída 🔍',
                `82 recibos analisados em 3 segundos. ${alerts.length} alertas ativos listados abaixo.`
              )
            }
          >
            <span className="scan-badge">Lê em 3s!</span>
            <i className="fas fa-bolt"></i> Rodar Auditoria Completa Agora
          </button>

          <div className="toggle-row">
            <span>Bloqueio Automático de PIX Agendado: {auditRules.scheduled ? 'ON' : 'OFF'}</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={auditRules.scheduled}
                onChange={() => toggleRule('scheduled')}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        {/* Lista Dinâmica de Alertas Conectados */}
        {visibleAlerts.length === 0 ? (
          <div className="summary-card" style={{ textAlign: 'center' }}>
            <div className="summary-title" style={{ justifyContent: 'center', color: 'var(--green)' }}>
              <i className="fas fa-check-circle"></i> Nenhuma pendência neste filtro!
            </div>
            <p style={{ fontSize: '10px', color: 'var(--text-light)' }}>
              Todos os comprovantes desta categoria foram auditados e resolvidos.
            </p>
          </div>
        ) : (
          visibleAlerts.map((alert) => (
            <div key={alert.id} className={`alert-card ${alert.severity}`}>
              <div className="alert-title">
                <i className={alert.icon}></i> {alert.title}
              </div>
              <div className="alert-subtitle">{alert.subtitle}</div>

              <div
                className={`alert-box ${alert.redBox ? 'red-text' : ''}`}
                style={
                  alert.redBox && alert.severity === 'warning'
                    ? { background: '#FFF5F5', borderColor: '#FFCACA' }
                    : undefined
                }
              >
                <i className={alert.boxIcon}></i>
                <span>
                  <strong>{alert.boxLabel}</strong> {alert.boxText}
                </span>
              </div>

              <div className="alert-actions">
                <button
                  type="button"
                  className="btn-alert-outline"
                  onClick={() => {
                    if (alert.assistentePreset) {
                      onOpenAssistente(alert.assistentePreset);
                    } else {
                      onResolveAlert(alert.id, 'save');
                      onOpenModal(
                        'Duplicidade Mesclada! ✅',
                        `Cópia excluída e R$ ${alert.amount.toLocaleString('pt-BR', {
                          minimumFractionDigits: 2,
                        })} adicionados à economia do mês.`
                      );
                    }
                  }}
                >
                  <i className={alert.primaryActionIcon}></i> {alert.primaryActionLabel}
                </button>
                <button
                  type="button"
                  className="btn-alert-solid"
                  onClick={() => {
                    const isReject =
                      alert.secondaryActionLabel.includes('Rejeitar') ||
                      alert.secondaryActionLabel.includes('Bloquear');
                    onResolveAlert(alert.id, isReject ? 'save' : 'dismiss');
                    onOpenModal(
                      isReject ? 'Bloqueado / Rejeitado 🛡️' : 'Pendência Resolvida ✓',
                      isReject
                        ? `Item bloqueado e R$ ${alert.amount.toLocaleString('pt-BR', {
                            minimumFractionDigits: 2,
                          })} protegidos contra prejuízo.`
                        : 'O item foi marcado como revisado na trilha de auditoria.'
                    );
                  }}
                >
                  {alert.secondaryActionLabel} <i className={alert.secondaryActionIcon}></i>
                </button>
              </div>
            </div>
          ))
        )}

        {/* Regras de Auditoria Sincronizadas com Perfil */}
        <div className="rules-card">
          <div className="summary-title">
            Regras de Auditoria Automática <i className="fas fa-cog text-light"></i>
          </div>

          <div className="rule-item">
            <span>Bloquear PIX Agendado automaticamente</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={auditRules.scheduled}
                onChange={() => toggleRule('scheduled')}
              />
              <span className="slider"></span>
            </label>
          </div>
          <div className="rule-item">
            <span>Checar CNPJ &amp; CNAE na Receita Federal</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={auditRules.cnpj}
                onChange={() => toggleRule('cnpj')}
              />
              <span className="slider"></span>
            </label>
          </div>
          <div className="rule-item">
            <span>Detectar notas duplicadas automaticamente</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={auditRules.duplicate}
                onChange={() => toggleRule('duplicate')}
              />
              <span className="slider"></span>
            </label>
          </div>
          <div className="rule-item">
            <span>Alertar sobrepreço acima de 10%</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={auditRules.overprice}
                onChange={() => toggleRule('overprice')}
              />
              <span className="slider"></span>
            </label>
          </div>

          <button
            type="button"
            className="btn-link"
            onClick={() => onNavigate('perfil')}
          >
            <i className="fas fa-cog"></i> Gerenciar Regras no Perfil →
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
              Economia estimada em fraudes e erros:{' '}
              <strong style={{ color: 'var(--green)' }}>
                R$ {savedSavings.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </strong>
            </p>
          </div>

          <button
            type="button"
            className="btn-export-log"
            onClick={handleExportAuditLog}
          >
            Exportar Log Forense para Contador <i className="fas fa-download"></i>
          </button>
        </div>

        {/* Chat IA */}
        <div className="chat-bubble" onClick={() => onNavigate('assistente')} style={{ cursor: 'pointer' }}>
          <div className="avatar">
            <i className="fas fa-robot"></i>
          </div>
          <p>
            <strong>Copiloto IA:</strong> "Quer que eu redija uma cobrança no WhatsApp para alguma dessas pendências? Toque aqui!"
          </p>
        </div>
      </div>

      <BottomNav activeScreen="auditar" onNavigate={onNavigate} alertCount={alerts.length} />
    </div>
  );
}
