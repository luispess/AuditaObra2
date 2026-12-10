import React, { useState, useEffect } from 'react';
import {
  getCachedUser,
  clearCachedUser,
  fetchProjects,
  fetchReceipts,
} from './services/api.js';
import SplashLoginScreen from './screens/SplashLoginScreen.jsx';
import DashboardScreen from './screens/DashboardScreen.jsx';
import ReciboScreen from './screens/ReciboScreen.jsx';
import AuditarScreen from './screens/AuditarScreen.jsx';
import AssistenteScreen from './screens/AssistenteScreen.jsx';
import ConquistasScreen from './screens/ConquistasScreen.jsx';
import PerfilScreen from './screens/PerfilScreen.jsx';
import BottomNav from './components/BottomNav.jsx';
import './App.css';

export default function App() {
  const [user, setUser] = useState(() => getCachedUser());
  const [activeScreen, setActiveScreen] = useState(() =>
    getCachedUser() ? 'dashboard' : 'login'
  );
  const [projects, setProjects] = useState([]);
  const [receipts, setReceipts] = useState([]);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [modal, setModal] = useState({ open: false, title: '', body: '' });

  useEffect(() => {
    if (!user?.id) return;
    let mounted = true;
    Promise.all([fetchProjects(user.id), fetchReceipts(user.id)]).then(
      ([projs, recs]) => {
        if (!mounted) return;
        setProjects(projs);
        setReceipts(recs);
        if (projs.length > 0 && !activeProjectId) {
          setActiveProjectId(projs[0].id);
        }
      }
    );
    return () => {
      mounted = false;
    };
  }, [user?.id]);

  const handleLoginSuccess = (loggedUser) => {
    setUser(loggedUser);
    setActiveScreen('dashboard');
  };

  const handleLogout = () => {
    clearCachedUser();
    setUser(null);
    setProjects([]);
    setReceipts([]);
    setActiveScreen('login');
  };

  const openModal = (title, body) => {
    setModal({ open: true, title, body });
  };

  const closeModal = () => {
    setModal({ open: false, title: '', body: '' });
  };

  const showBottomNav = activeScreen !== 'login';

  return (
    <div className="mobile-container">
      {activeScreen === 'login' && (
        <SplashLoginScreen onLoginSuccess={handleLoginSuccess} />
      )}

      {activeScreen === 'dashboard' && (
        <DashboardScreen
          user={user}
          projects={projects}
          receipts={receipts}
          activeProjectId={activeProjectId}
          onSelectProject={setActiveProjectId}
          onProjectCreated={(newProj) => {
            setProjects((prev) => [newProj, ...prev]);
            setActiveProjectId(newProj.id);
          }}
          onNavigate={setActiveScreen}
          onOpenModal={openModal}
        />
      )}

      {activeScreen === 'recibo' && (
        <ReciboScreen
          user={user}
          activeProjectId={activeProjectId}
          receipts={receipts}
          onReceiptCreated={(newRec) => setReceipts((prev) => [newRec, ...prev])}
          onNavigate={setActiveScreen}
          onOpenModal={openModal}
        />
      )}

      {activeScreen === 'auditar' && (
        <AuditarScreen onNavigate={setActiveScreen} onOpenModal={openModal} />
      )}

      {activeScreen === 'assistente' && (
        <AssistenteScreen
          user={user}
          projects={projects}
          activeProjectId={activeProjectId}
          onNavigate={setActiveScreen}
          onOpenModal={openModal}
        />
      )}

      {activeScreen === 'conquistas' && (
        <ConquistasScreen
          user={user}
          onNavigate={setActiveScreen}
          onOpenModal={openModal}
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

      {showBottomNav && (
        <BottomNav
          activeScreen={activeScreen}
          onNavigate={setActiveScreen}
          alertCount={3}
        />
      )}

      <div
        className={`modal-overlay ${modal.open ? 'active' : ''}`}
        onClick={closeModal}
      >
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-icon">
            <i className="fa-solid fa-shield-halved"></i>
          </div>
          <h2>{modal.title}</h2>
          <p>{modal.body}</p>
          <button type="button" className="btn-close" onClick={closeModal}>
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
