import React, { useState, useEffect } from 'react';
import '../styles/dashboard.css';
import BottomNav from '../components/BottomNav.jsx';
import { fetchProjects, createProject } from '../services/api.js';

export default function DashboardScreen({ user, onNavigate, onOpenModal }) {
  const [dbProjects, setDbProjects] = useState([]);
  const [showNewProj, setShowNewProj] = useState(false);
  const [projTitle, setProjTitle] = useState('');
  const [projClient, setProjClient] = useState('');
  const [projBudget, setProjBudget] = useState('');
  const [savingProj, setSavingProj] = useState(false);

  useEffect(() => {
    if (user?.id) {
      fetchProjects(user.id).then(setDbProjects);
    }
  }, [user?.id]);

  async function handleCreateProject(e) {
    e.preventDefault();
    if (!projTitle.trim()) return;
    setSavingProj(true);
    try {
      if (user?.id) {
        const created = await createProject({
          user_id: user.id,
          title: projTitle,
          client_name: projClient,
          budget: projBudget || 0,
        });
        setDbProjects((prev) => [created, ...prev]);
      }
      setProjTitle('');
      setProjClient('');
      setProjBudget('');
      setShowNewProj(false);
      onOpenModal('Obra Criada! 🏗️', `Projeto "${projTitle}" registrado no banco Neon.`);
    } catch (err) {
      onOpenModal('Aviso', err.message);
    } finally {
      setSavingProj(false);
    }
  }

  return (
    <div className="screen-dashboard">
      {/* Header Gradiente */}
      <header className="header">
        <div className="top-bar">
          <div className="user-info" onClick={() => onNavigate('perfil')} title="Abrir Perfil">
            <div className="avatar">👩🏻‍💼</div>
            <div className="user-text">
              <h2>{user?.name || 'Mariana Silva'}</h2>
              <p>Copiloto IA Ativo 🟢</p>
            </div>
          </div>

          <div className="top-actions">
            <div
              className="notification-icon"
              onClick={() =>
                onOpenModal(
                  'Notificações 🔔',
                  'Você tem 3 alertas de auditoria pendentes e 1 projeto aguardando notas.'
                )
              }
            >
              <i className="far fa-bell"></i>
              <span className="badge">3</span>
            </div>
            <div
              className="notification-icon"
              onClick={() => onNavigate('perfil')}
              title="Meu Perfil e Configurações"
            >
              <i className="fas fa-user-cog"></i>
            </div>
          </div>
        </div>

        <div className="kpi-grid">
          <div className="kpi-card">
            <h4>Processado (Mês)</h4>
            <h1>R$ 18.420</h1>
            <p>
              <i className="fas fa-arrow-up" style={{ color: '#55efc4' }}></i> 124 comprovantes
            </p>
          </div>
          <div className="kpi-card">
            <h4>Economia / Recuperado</h4>
            <h1>R$ 1.150</h1>
            <p>
              <i className="fas fa-trophy" style={{ color: '#ffeaa7' }}></i> Evitou prejuízo
            </p>
          </div>
        </div>
      </header>

      <div className="content-scroll">
        {/* Projetos & Centros de Custo */}
        <div className="section-row">
          <h3 className="section-title">
            Projetos & Centros de Custo <i className="fas fa-folder-open"></i>
          </h3>
          <button
            type="button"
            className="btn-add-proj"
            onClick={() => setShowNewProj(!showNewProj)}
          >
            + Nova Obra
          </button>
        </div>

        {showNewProj && (
          <form className="project-card" onSubmit={handleCreateProject}>
            <h4 style={{ fontSize: '12px', marginBottom: '8px', color: 'var(--primary)' }}>
              Cadastrar Obra no Neon PostgreSQL
            </h4>
            <input
              style={{
                width: '100%',
                padding: '9px',
                borderRadius: '10px',
                border: '1px solid #E2E8F0',
                fontSize: '12px',
                marginBottom: '8px',
              }}
              placeholder="Nome da Obra (ex: Reforma Cozinha)"
              value={projTitle}
              onChange={(e) => setProjTitle(e.target.value)}
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
              <input
                style={{
                  width: '100%',
                  padding: '9px',
                  borderRadius: '10px',
                  border: '1px solid #E2E8F0',
                  fontSize: '12px',
                }}
                placeholder="Cliente (ex: Sr. João)"
                value={projClient}
                onChange={(e) => setProjClient(e.target.value)}
              />
              <input
                type="number"
                style={{
                  width: '100%',
                  padding: '9px',
                  borderRadius: '10px',
                  border: '1px solid #E2E8F0',
                  fontSize: '12px',
                }}
                placeholder="Orçamento R$"
                value={projBudget}
                onChange={(e) => setProjBudget(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={savingProj}
              style={{
                width: '100%',
                background: 'var(--green)',
                color: 'white',
                border: 'none',
                padding: '10px',
                borderRadius: '10px',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {savingProj ? 'Salvando...' : 'Salvar Obra'}
            </button>
          </form>
        )}

        {/* Obras Reais do Neon (se cadastradas) */}
        {dbProjects.map((p) => (
          <div key={p.id} className="project-card" onClick={() => onNavigate('recibo')}>
            <div className="project-header">
              <h4>
                {p.title} {p.client_name ? `• ${p.client_name}` : ''}
              </h4>
              <span className="project-status ok">Ativo Neon ✓</span>
            </div>
            <p className="project-value">
              <strong>R$ 0,00</strong> / R$ {Number(p.budget || 0).toLocaleString('pt-BR')}
            </p>
            <div className="progress-bar">
              <div className="progress-fill green" style={{ width: '10%' }}></div>
            </div>
            <div className="project-footer">
              <span>Sincronizado com PostgreSQL</span>
              <span>👥 1</span>
            </div>
          </div>
        ))}

        {/* Protótipo 1 */}
        <div className="project-card" onClick={() => onNavigate('recibo')}>
          <div className="project-header">
            <h4>Obra Apto 102 • Sr. Cláudio</h4>
            <span className="project-status">82% auditado • 1 pendência ⚠</span>
          </div>
          <p className="project-value">
            <strong>R$ 12.450</strong> / R$ 15.000
          </p>
          <div className="progress-bar">
            <div className="progress-fill green" style={{ width: '82%' }}></div>
          </div>
          <div className="project-footer">
            <span>Última atualização: hoje, 11:30</span>
            <span>👥 3</span>
          </div>
        </div>

        {/* Protótipo 2 */}
        <div
          className="project-card"
          onClick={() => onOpenModal('Casa Jardins', 'Projeto da Dra. Ana está 100% auditado e OK.')}
        >
          <div className="project-header">
            <h4>Casa Jardins • Dra. Ana</h4>
            <span className="project-status ok">100% OK ✓</span>
          </div>
          <p className="project-value">
            <strong>R$ 5.970</strong> / R$ 20.000
          </p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '30%' }}></div>
          </div>
        </div>

        {/* Protótipo 3 */}
        <div
          className="project-card"
          onClick={() =>
            onOpenModal('Reforma Studio', 'Aguardando o Carlos enviar as notas no WhatsApp.')
          }
        >
          <div className="project-header">
            <h4>Reforma Studio • Carlos</h4>
            <span className="project-status pending">Aguardando Notas 🕒</span>
          </div>
        </div>

        {/* Fechamento Contábil */}
        <h3 className="section-title" style={{ margin: '18px 0 10px' }}>
          Fechamento & Envio p/ Contador <i className="fas fa-building"></i>
        </h3>
        <div className="closing-card">
          <h3>Fechamento do Mês (Dezembro)</h3>
          <p>82 Recibos, NF-es e PIX auditados prontos para a contabilidade</p>
          <div className="tags">
            <span className="tag">XMLs gerados</span>
            <span className="tag">Sem inconsistências</span>
            <span className="tag">Organizado por Categoria</span>
          </div>
          <button
            type="button"
            className="btn-export"
            onClick={() =>
              onOpenModal(
                'Exportando... 📦',
                'Gerando arquivo ZIP com PDFs e XMLs de todos os 82 recibos auditados.'
              )
            }
          >
            <i className="fas fa-file-export"></i> Exportar Relatório (PDF/Excel/XML)
          </button>
        </div>

        {/* Gamificação */}
        <h3 className="section-title" style={{ margin: '18px 0 10px' }}>
          Game & Conquistas: Nível Nota 10 <i className="fas fa-trophy"></i>
        </h3>
        <div className="game-card" onClick={() => onNavigate('conquistas')} style={{ cursor: 'pointer' }}>
          <div className="game-header">
            <span>Nível 4 (820 / 1.000 XP)</span>
            <span style={{ color: 'var(--text-light)', fontWeight: 400, fontSize: '10px' }}>
              Próximo: Mestre das Notas
            </span>
          </div>
          <div className="game-xp-bar">
            <div className="game-xp-fill" style={{ width: '82%' }}></div>
          </div>

          <div className="badge-row">
            <span style={{ fontSize: '16px', marginRight: '8px' }}>🛡️</span>
            <span>
              <strong>R$ 1.150</strong> em fraudes/erros evitados este mês!
            </span>
          </div>
          <div className="badge-row">
            <span style={{ fontSize: '16px', marginRight: '8px' }}>🚀</span>
            <span>
              Desafio Semanal: 100% dos recibos lançados (+200 XP) • <strong>4/5</strong> concluídos
            </span>
          </div>
        </div>

        {/* Insights IA */}
        <h3 className="section-title" style={{ margin: '18px 0 10px' }}>
          Insights do Copiloto IA <i className="fas fa-lightbulb"></i>
        </h3>
        <div className="insight-card">
          <p>
            💡 <strong>Dica de Preço:</strong> Materiais elétricos estão 8% mais baratos no Depósito Central nesta semana.
          </p>
          <p>
            ⏰ <strong>Lembrete:</strong> 3 prestadores ainda não enviaram NF-e de serviço.
          </p>
        </div>

        {/* Integrações */}
        <h3 className="section-title" style={{ margin: '18px 0 10px' }}>
          Integrações Ativas <i className="fas fa-bolt"></i>
        </h3>
        <div className="integrations-scroll">
          <div
            className="integration-item"
            onClick={() =>
              onOpenModal('WhatsApp Conectado', 'O bot está online e pronto para receber áudios e fotos.')
            }
          >
            <i className="fab fa-whatsapp" style={{ color: '#25D366' }}></i>
            <span>Bot WhatsApp</span>
            <small>
              <i className="fas fa-circle" style={{ fontSize: '6px' }}></i> Conectado
            </small>
          </div>
          <div
            className="integration-item"
            onClick={() =>
              onOpenModal('Validador CNPJ', 'Integração com a Receita Federal ativa.')
            }
          >
            <i className="fas fa-search-dollar" style={{ color: '#0984e3' }}></i>
            <span>Validador CNPJ</span>
            <small>
              <i className="fas fa-circle" style={{ fontSize: '6px' }}></i> Ativo
            </small>
          </div>
          <div
            className="integration-item"
            onClick={() =>
              onOpenModal('Google Drive', 'Sincronizando pastas de recibos automaticamente.')
            }
          >
            <i className="fab fa-google-drive" style={{ color: '#f1c40f' }}></i>
            <span>Google Drive</span>
            <small>
              <i className="fas fa-circle" style={{ fontSize: '6px' }}></i> Sincronizado
            </small>
          </div>
          <div
            className="integration-item"
            onClick={() =>
              onOpenModal('Banco / PIX', 'Lendo comprovantes e verificando status de agendamento.')
            }
          >
            <i className="fas fa-university" style={{ color: '#2c3e50' }}></i>
            <span>Banco / PIX</span>
            <small>
              <i className="fas fa-circle" style={{ fontSize: '6px' }}></i> Conectado
            </small>
          </div>
        </div>

        <div className="chat-footer" onClick={() => onNavigate('assistente')}>
          🤖 Copiloto IA: "Precisa de ajuda com algum recibo? Me chama!"
        </div>
      </div>

      <BottomNav activeScreen="dashboard" onNavigate={onNavigate} />
    </div>
  );
}
