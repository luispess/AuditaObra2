import React from 'react';

export default function BottomNav({ activeScreen, onNavigate, alertCount = 3 }) {
  return (
    <nav className="bottom-nav">
      <button
        type="button"
        className={`nav-item ${activeScreen === 'dashboard' ? 'active' : ''}`}
        onClick={() => onNavigate('dashboard')}
      >
        <i className="fas fa-home"></i>
        <span>Início</span>
      </button>

      <button
        type="button"
        className={`nav-item ${activeScreen === 'recibo' ? 'active' : ''}`}
        onClick={() => onNavigate('recibo')}
      >
        <i className="fas fa-file-invoice"></i>
        <span>Recibos</span>
      </button>

      <button
        type="button"
        className={`nav-item ${activeScreen === 'auditar' ? 'active' : ''}`}
        onClick={() => onNavigate('auditar')}
      >
        <div className="nav-item-wrapper">
          <i className="fas fa-search"></i>
          {alertCount > 0 && <span className="nav-badge">{alertCount}</span>}
        </div>
        <span>Auditar</span>
      </button>

      <button
        type="button"
        className={`nav-item ${activeScreen === 'assistente' ? 'active' : ''}`}
        onClick={() => onNavigate('assistente')}
      >
        <i className="fas fa-magic"></i>
        <span>Assistente</span>
      </button>

      <button
        type="button"
        className={`nav-item ${activeScreen === 'conquistas' ? 'active' : ''}`}
        onClick={() => onNavigate('conquistas')}
      >
        <i className="fas fa-trophy"></i>
        <span>Conquistas</span>
      </button>
    </nav>
  );
}
