import React from 'react';
import '../styles/conquistas.css';

export default function ConquistasScreen({ user, onNavigate, onOpenModal }) {
  return (
    <div className="screen-conquistas">
      <div className="detail-header">
        <button
          type="button"
          className="icon-btn"
          onClick={() => onNavigate('dashboard')}
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <div className="header-title-area">
          <h2>Governança &amp; Conquistas</h2>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={() =>
            onOpenModal?.(
              'Programa Indique & Ganhe',
              'Compartilhe seu selo Auditor Elite com outros arquitetos e engenheiros.'
            )
          }
        >
          <i className="fa-solid fa-share-nodes"></i>
        </button>
      </div>

      <div className="content-scroll">
        <div className="level-card">
          <h3>Auditor Elite • Nível 4</h3>
          <p>{user?.name || 'Mariana Silva'} • 100% de conformidade fiscal</p>

          <div className="xp-bar-container">
            <div className="xp-bar-fill" style={{ width: '78%' }}>
              <span className="xp-badge">780 XP</span>
            </div>
          </div>

          <div className="level-stats">
            <div className="stat-box">
              <i className="fa-solid fa-shield-halved"></i>
              <div>
                <h4>R$ 4.8k</h4>
                <p>Protegido</p>
              </div>
            </div>
            <div className="stat-box">
              <i className="fa-solid fa-file-circle-check"></i>
              <div>
                <h4>42</h4>
                <p>Notas OK</p>
              </div>
            </div>
            <div className="stat-box">
              <i className="fa-solid fa-fire"></i>
              <div>
                <h4>14d</h4>
                <p>Sequência</p>
              </div>
            </div>
          </div>
        </div>

        <h3 className="section-title">
          <i className="fa-solid fa-bullseye" style={{ color: '#059669' }}></i>
          <span>Metas de Blindagem</span>
        </h3>

        <div className="challenge-card">
          <div className="challenge-header">
            <div className="challenge-title">
              <h4>Semana Zero PIX Agendado</h4>
              <p>Validar 100% dos comprovantes liquidados</p>
            </div>
            <span className="challenge-reward">+150 XP</span>
          </div>
          <div className="progress-bg">
            <div className="progress-fill" style={{ width: '85%' }}></div>
          </div>
        </div>

        <div className="challenge-card">
          <div className="challenge-header">
            <div className="challenge-title">
              <h4>Prestação Transparente</h4>
              <p>Enviar 3 relatórios semanais ao proprietário</p>
            </div>
            <span className="challenge-reward">+200 XP</span>
          </div>
          <div className="progress-bg">
            <div className="progress-fill" style={{ width: '100%' }}></div>
          </div>
        </div>

        <h3 className="section-title">
          <i className="fa-solid fa-award" style={{ color: '#059669' }}></i>
          <span>Selos Forenses</span>
        </h3>

        <div className="badges-grid">
          <div className="badge-item">
            <i className="fa-solid fa-user-shield"></i>
            <h5>Caçador de Glosa</h5>
          </div>
          <div className="badge-item">
            <i className="fa-solid fa-fingerprint"></i>
            <h5>Guardião SHA-256</h5>
          </div>
          <div className="badge-item">
            <i className="fa-solid fa-bolt"></i>
            <h5>PIX Blindado</h5>
          </div>
        </div>
      </div>
    </div>
  );
}
