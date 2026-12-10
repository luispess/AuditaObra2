import React, { useState } from 'react';
import { createProject } from '../services/api.js';
import '../styles/dashboard.css';

const DEFAULT_PROJECTS = [
  {
    id: 'demo-1',
    title: 'Residencial Villa Verde',
    client_name: 'Carlos Eduardo',
    budget: 85000,
    spent: 54280,
    saved: 4890,
    alerts: 2,
    stage: 'Acabamento • 64%',
  },
  {
    id: 'demo-2',
    title: 'Reforma Apt. 402 Jardins',
    client_name: 'Fernanda Lima',
    budget: 42000,
    spent: 28900,
    saved: 1950,
    alerts: 1,
    stage: 'Elétrica & Hidráulica • 69%',
  },
];

export default function DashboardScreen({
  user,
  projects = [],
  receipts = [],
  activeProjectId,
  onSelectProject,
  onProjectCreated,
  onNavigate,
  onOpenModal,
}) {
  const [showNewModal, setShowNewModal] = useState(false);
  const [title, setTitle] = useState('');
  const [clientName, setClientName] = useState('');
  const [budget, setBudget] = useState('');
  const [saving, setSaving] = useState(false);

  const displayProjects = projects.length > 0 ? projects : DEFAULT_PROJECTS;
  const activeProject =
    displayProjects.find((p) => p.id === activeProjectId) || displayProjects[0];

  const totalBudget = Number(activeProject?.budget || 85000);
  const projectReceipts = receipts.filter(
    (r) => !activeProject?.id || r.project_id === activeProject.id
  );
  const totalSpent =
    projectReceipts.length > 0
      ? projectReceipts.reduce((acc, r) => acc + Number(r.amount || 0), 0)
      : Number(activeProject?.spent || 54280);
  const totalSaved = Number(activeProject?.saved || 4890);
  const pctUsed = Math.min(100, Math.round((totalSpent / (totalBudget || 1)) * 100));

  const initials = (user?.name || 'MS')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      if (user?.id) {
        const created = await createProject({
          user_id: user.id,
          title: title.trim(),
          client_name: clientName.trim(),
          budget: Number(budget || 0),
        });
        onProjectCreated?.(created);
      } else {
        onProjectCreated?.({
          id: `local-${Date.now()}`,
          title: title.trim(),
          client_name: clientName.trim() || 'Cliente Piloto',
          budget: Number(budget || 50000),
          spent: 0,
          saved: 0,
          alerts: 0,
          stage: 'Início • 0%',
        });
      }
      setTitle('');
      setClientName('');
      setBudget('');
      setShowNewModal(false);
    } catch (err) {
      onOpenModal?.('Erro ao criar obra', err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="screen-dashboard">
      <header className="header">
        <div className="top-bar">
          <div className="user-info" onClick={() => onNavigate('perfil')}>
            <div className="avatar">{initials}</div>
            <div className="user-text">
              <h2>Olá, {user?.name || 'Mariana Silva'}</h2>
              <p>
                <span className="live-dot"></span> Radar Forense Ativo
              </p>
            </div>
          </div>

          <div className="top-actions">
            <button
              type="button"
              className="notification-icon"
              onClick={() => onNavigate('auditar')}
              aria-label="Alertas forenses"
            >
              <i className="fa-regular fa-bell" style={{ color: 'white' }}></i>
              <span className="badge">3</span>
            </button>
          </div>
        </div>

        <div className="kpi-grid">
          <div className="kpi-card">
            <h4>Executado na Obra</h4>
            <h1 className="mono">
              R$ {totalSpent.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}
            </h1>
            <p>
              <i className="fa-solid fa-chart-line" style={{ color: '#38BDF8' }}></i>
              {pctUsed}% de R$ {totalBudget.toLocaleString('pt-BR')}
            </p>
          </div>

          <div className="kpi-card emerald">
            <h4>Economia Protegida</h4>
            <h1 className="mono">
              R$ {totalSaved.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}
            </h1>
            <p>
              <i className="fa-solid fa-shield-halved" style={{ color: '#34D399' }}></i>
              PIX agendado &amp; glosas
            </p>
          </div>
        </div>
      </header>

      <div className="content-scroll">
        <div className="section-row">
          <h3 className="section-title">
            <i className="fa-solid fa-building-user"></i> Obras Monitoradas
          </h3>
          <button
            type="button"
            className="btn-add-proj"
            onClick={() => setShowNewModal(true)}
          >
            <i className="fa-solid fa-plus"></i> Nova Obra
          </button>
        </div>

        {displayProjects.map((proj) => {
          const isSelected = proj.id === activeProject?.id;
          const pBudget = Number(proj.budget || 50000);
          const pSpent = Number(proj.spent || 0);
          const pPct = Math.min(100, Math.round((pSpent / (pBudget || 1)) * 100));
          const hasAlerts = (proj.alerts || 0) > 0;

          return (
            <div
              key={proj.id}
              className={`project-card ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelectProject?.(proj.id)}
            >
              <div className="project-header">
                <h4>{proj.title}</h4>
                <span className={`project-status ${!hasAlerts ? 'ok' : ''}`}>
                  {hasAlerts ? `${proj.alerts} alertas forenses` : '100% Auditada'}
                </span>
              </div>
              <div className="project-value">
                <span>Cliente: {proj.client_name || 'Proprietário'}</span>
                <strong>R$ {pBudget.toLocaleString('pt-BR')}</strong>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${pPct || 35}%` }}></div>
              </div>
              <div className="project-meta">
                <span>{proj.stage || 'Em andamento'}</span>
                <span className="mono">{pPct || 35}% do teto</span>
              </div>
            </div>
          );
        })}

        <div className="section-row">
          <h3 className="section-title">
            <i className="fa-solid fa-bolt"></i> Últimas Auditorias WhatsApp
          </h3>
        </div>

        <div className="activity-card" onClick={() => onNavigate('auditar')}>
          <div className="act-left">
            <div className="act-icon warn">
              <i className="fa-solid fa-clock"></i>
            </div>
            <div className="act-info">
              <h4>Elétrica &amp; Hidráulica Silva</h4>
              <p>CNPJ 34.812.901/0001-44 • PIX AGENDADO</p>
            </div>
          </div>
          <div className="act-right">
            <strong>R$ 2.450,00</strong>
            <span className="act-tag warn">BLOQUEADO</span>
          </div>
        </div>

        <div className="activity-card" onClick={() => onNavigate('recibo')}>
          <div className="act-left">
            <div className="act-icon ok">
              <i className="fa-solid fa-check-double"></i>
            </div>
            <div className="act-info">
              <h4>Telhanorte Materiais S/A</h4>
              <p>SHA-256 #8F92A • SINAPI OK</p>
            </div>
          </div>
          <div className="act-right">
            <strong>R$ 3.840,00</strong>
            <span className="act-tag ok">APROVADO</span>
          </div>
        </div>
      </div>

      {showNewModal && (
        <div className="modal-overlay active" onClick={() => setShowNewModal(false)}>
          <div
            className="modal-content"
            style={{ textAlign: 'left' }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ marginBottom: '4px' }}>Cadastrar Nova Obra</h2>
            <p style={{ marginBottom: '14px' }}>
              Salvo com isolamento RLS no banco Neon PostgreSQL.
            </p>
            <form onSubmit={handleCreateProject}>
              <div className="field-group">
                <label>Nome da Obra / Imóvel</label>
                <input
                  type="text"
                  className="field-control"
                  placeholder="Ex: Casa Condomínio Ipês"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="field-group">
                <label>Nome do Cliente / Proprietário</label>
                <input
                  type="text"
                  className="field-control"
                  placeholder="Ex: Roberto Almeida"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label>Orçamento Previsto (R$)</label>
                <input
                  type="number"
                  className="field-control mono"
                  placeholder="65000"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn-close" disabled={saving}>
                {saving ? 'Salvando no Neon...' : 'Criar Centro de Custo'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
