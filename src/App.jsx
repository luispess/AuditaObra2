import React, { useState, useEffect } from 'react';
import {
  getCachedUser,
  clearCachedUser,
  DEFAULT_PROJECTS,
  DEFAULT_RECEIPTS,
  DEFAULT_ALERTS,
  fetchProjects,
} from './services/api.js';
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

  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [selectedProjectId, setSelectedProjectId] = useState(DEFAULT_PROJECTS[0].id);

  const [receipts, setReceipts] = useState(DEFAULT_RECEIPTS);
  const [selectedReceiptId, setSelectedReceiptId] = useState(DEFAULT_RECEIPTS[0].id);

  const [alerts, setAlerts] = useState(DEFAULT_ALERTS);
  const [savedSavings, setSavedSavings] = useState(1150);

  const [assistentePreset, setAssistentePreset] = useState(null);

  const [auditRules, setAuditRules] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('auditaobra_profile') || '{}');
    return {
      scheduled: saved.rules?.scheduled !== false,
      duplicate: saved.rules?.duplicate !== false,
      cnpj: saved.rules?.cnpj !== false,
      overprice: true,
      personal: true,
    };
  });

  useEffect(() => {
    if (!user) return;
    fetchProjects(user.id).then((extraProjects) => {
      if (extraProjects.length > 0) {
        setProjects([...extraProjects, ...DEFAULT_PROJECTS]);
      }
    });
  }, [user]);

  const activeAlertsCount = alerts.length;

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

  function handleSelectProjectAndOpenReceipts(projectId) {
    setSelectedProjectId(projectId);
    const matchingReceipt = receipts.find((r) => r.projectId === projectId);
    if (matchingReceipt) {
      setSelectedReceiptId(matchingReceipt.id);
    }
    setActiveScreen('recibo');
  }

  function handleOpenAssistenteWithContext(preset) {
    setAssistentePreset({ ...preset, timestamp: Date.now() });
    setActiveScreen('assistente');
  }

  function handleUpdateReceiptStatus(receiptId, nextStatus) {
    setReceipts((prev) =>
      prev.map((r) =>
        r.id === receiptId
          ? {
              ...r,
              status: nextStatus,
              alertBanner:
                nextStatus === 'approved'
                  ? null
                  : 'Recibo reportado para revisão forense detalhada.',
              paymentBadge: nextStatus === 'approved' ? 'APROVADO ✓' : 'REPORTADO ⚠',
              paymentBadgeType: nextStatus === 'approved' ? 'green' : 'orange',
            }
          : r
      )
    );
  }

  function handleChangeReceiptProject(receiptId, newProjectId) {
    const targetProj = projects.find((p) => p.id === newProjectId);
    if (!targetProj) return;
    setReceipts((prev) =>
      prev.map((r) =>
        r.id === receiptId
          ? {
              ...r,
              projectId: targetProj.id,
              projectTitle: targetProj.title,
              clientName: targetProj.client_name || 'Cliente',
            }
          : r
      )
    );
    setSelectedProjectId(targetProj.id);
  }

  function handleResolveAlert(alertId, mode) {
    const target = alerts.find((a) => a.id === alertId);
    if (target && mode === 'save') {
      setSavedSavings((prev) => prev + Number(target.amount || 0));
    }
    setAlerts((prev) => prev.filter((a) => a.id !== alertId));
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
              projects={projects}
              onProjectCreated={(newProj) => setProjects((prev) => [newProj, ...prev])}
              onSelectProject={handleSelectProjectAndOpenReceipts}
              activeAlertsCount={activeAlertsCount}
              savedSavings={savedSavings}
              onNavigate={setActiveScreen}
              onOpenModal={handleOpenModal}
            />
          )}
          {activeScreen === 'recibo' && (
            <ReciboScreen
              user={user}
              projects={projects}
              receipts={receipts}
              selectedReceiptId={selectedReceiptId}
              onSelectReceipt={setSelectedReceiptId}
              onUpdateReceiptStatus={handleUpdateReceiptStatus}
              onChangeReceiptProject={handleChangeReceiptProject}
              onOpenAssistente={handleOpenAssistenteWithContext}
              activeAlertsCount={activeAlertsCount}
              onNavigate={setActiveScreen}
              onOpenModal={handleOpenModal}
            />
          )}
          {activeScreen === 'auditar' && (
            <AuditarScreen
              alerts={alerts}
              savedSavings={savedSavings}
              auditRules={auditRules}
              onUpdateRules={setAuditRules}
              onResolveAlert={handleResolveAlert}
              onOpenAssistente={handleOpenAssistenteWithContext}
              onNavigate={setActiveScreen}
              onOpenModal={handleOpenModal}
            />
          )}
          {activeScreen === 'assistente' && (
            <AssistenteScreen
              user={user}
              projects={projects}
              selectedProjectId={selectedProjectId}
              onSelectProject={setSelectedProjectId}
              preset={assistentePreset}
              activeAlertsCount={activeAlertsCount}
              onNavigate={setActiveScreen}
              onOpenModal={handleOpenModal}
            />
          )}
          {activeScreen === 'conquistas' && (
            <ConquistasScreen
              user={user}
              savedSavings={savedSavings}
              activeAlertsCount={activeAlertsCount}
              onNavigate={setActiveScreen}
              onOpenModal={handleOpenModal}
            />
          )}
          {activeScreen === 'perfil' && (
            <PerfilScreen
              user={user}
              auditRules={auditRules}
              onUpdateRules={setAuditRules}
              onUserUpdated={setUser}
              activeAlertsCount={activeAlertsCount}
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
