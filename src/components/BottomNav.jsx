import React from 'react';

export default function BottomNav({ activeScreen, onNavigate, alertCount = 3 }) {
  return (
    <nav className="bottom-nav">
      <button
        type="button"
        className={`nav-item ${activeScreen === 'dashboard' ? 'active' : ''}`}
        onClick={() => onNavigate('dashboard')}
      >
        <i className="fa-solid fa-chart-pie"></i>
        <span>Início</span>
      </button>

      <button
        type="button"
        className={`nav-item ${activeScreen === 'recibo' ? 'active' : ''}`}
        onClick={() => onNavigate('recibo')}
      >
        <i className="fa-solid fa-vault"></i>
        <span>Recibos</span>
      </button>

      <button
        type="button"
        className={`nav-item ${activeScreen === 'auditar' ? 'active' : ''}`}
        onClick={() => onNavigate('auditar')}
      >
        <div className="nav-item-wrapper">
          <i className="fa-solid fa-shield-halved"></i>
          {alertCount > 0 && <span className="nav-badge">{alertCount}</span>}
        </div>
        <span>Auditar</span>
      </button>

      <button
        type="button"
        className={`nav-item ${activeScreen === 'assistente' ? 'active' : ''}`}
        onClick={() => onNavigate('assistente')}
      >
        <i className="fa-solid fa-wand-magic-sparkles"></i>
        <span>Assistente</span>
      </button>

      <button
        type="button"
        className={`nav-item ${activeScreen === 'conquistas' ? 'active' : ''}`}
        onClick={() => onNavigate('conquistas')}
      >
        <i className="fa-solid fa-trophy"></i>
        <span>Conquistas</span>
      </button>
    </nav>
  );
}
