import React, { useState } from 'react';
import { getCachedUser, clearCachedUser } from './services/api.js';
import SplashLoginScreen from './screens/SplashLoginScreen.jsx';
import DashboardScreen from './screens/DashboardScreen.jsx';
import ReciboScreen from './screens/ReciboScreen.jsx';
import AuditarScreen from './screens/AuditarScreen.jsx';
import AssistenteScreen from './screens/AssistenteScreen.jsx';
import ConquistasScreen from './screens/ConquistasScreen.jsx';
import PerfilScreen from './screens/PerfilScreen.jsx';

export default function App() {
  const [user, setUser] = useState(() => getCachedUser());
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [modal, setModal] = useState({ open: false, title: '', desc: '' });

  function handleOpenModal(title, desc) {
    setModal({ open: true, title, desc });
  }

  function handleCloseModal() {
    setModal((prev) => ({ ...prev, open: false }));
  }

  function handleLogout() {
    clearCachedUser();
    setUser(null);
    setActiveScreen('dashboard');
  }

  return (
    <div className="mobile-container">
      {!user ? (
        <SplashLoginScreen
          onLoginSuccess={(loggedUser) => {
            setUser(loggedUser);
            setActiveScreen('dashboard');
          }}
        />
      ) : (
        <>
          {activeScreen === 'dashboard' && (
            <DashboardScreen
              user={user}
              onNavigate={setActiveScreen}
              onOpenModal={handleOpenModal}
            />
          )}
          {activeScreen === 'recibo' && (
            <ReciboScreen
              user={user}
              onNavigate={setActiveScreen}
              onOpenModal={handleOpenModal}
            />
          )}
          {activeScreen === 'auditar' && (
            <AuditarScreen
              onNavigate={setActiveScreen}
              onOpenModal={handleOpenModal}
            />
          )}
          {activeScreen === 'assistente' && (
            <AssistenteScreen
              user={user}
              onNavigate={setActiveScreen}
              onOpenModal={handleOpenModal}
            />
          )}
          {activeScreen === 'conquistas' && (
            <ConquistasScreen
              user={user}
              onNavigate={setActiveScreen}
              onOpenModal={handleOpenModal}
            />
          )}
          {activeScreen === 'perfil' && (
            <PerfilScreen
              user={user}
              onUserUpdated={setUser}
              onNavigate={setActiveScreen}
              onLogout={handleLogout}
            />
          )}
        </>
      )}

      {/* Modal Interativo Global */}
      <div className={`modal-overlay ${modal.open ? 'active' : ''}`}>
        <div className="modal-content">
          <div className="modal-icon">
            <i className="fas fa-robot"></i>
          </div>
          <h2>{modal.title}</h2>
          <p>{modal.desc}</p>
          <button type="button" className="btn-close" onClick={handleCloseModal}>
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
