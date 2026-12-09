import React, { useState } from 'react';
import './App.css';
import { syncUserWithBackend, getCachedUser, clearCachedUser } from './services/api.js';

export default function App() {
  const [user, setUser] = useState(() => getCachedUser());
  const [activeTab, setActiveTab] = useState('perfil');

  const [channel, setChannel] = useState('whatsapp');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState('');

  const [pixKey, setPixKey] = useState(user?.pix_key || '');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  function handleRequestOtp(e) {
    e.preventDefault();
    setFeedback({ type: '', text: '' });

    if (channel === 'whatsapp' && whatsapp.replace(/\D/g, '').length < 10) {
      return setFeedback({ type: 'error', text: 'Digite um WhatsApp válido com DDD.' });
    }
    if (channel === 'email' && !email.includes('@')) {
      return setFeedback({ type: 'error', text: 'Digite um e-mail válido.' });
    }
    setOtpStep(true);
  }

  async function handleConfirmLogin(e) {
    e.preventDefault();
    if (otpCode.trim().length < 6) {
      return setFeedback({ type: 'error', text: 'Digite os 6 números do código (ex: 123456).' });
    }

    setLoading(true);
    setFeedback({ type: '', text: '' });
    try {
      const savedUser = await syncUserWithBackend({
        name: name || 'Profissional AuditaObra',
        whatsapp: channel === 'whatsapp' ? whatsapp : null,
        email: channel === 'email' ? email : null,
      });
      setUser(savedUser);
      setName(savedUser.name || '');
      setWhatsapp(savedUser.whatsapp || '');
      setEmail(savedUser.email || '');
      setPixKey(savedUser.pix_key || '');
      setActiveTab('perfil');
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveProfile(e) {
    e.preventDefault();
    setLoading(true);
    setFeedback({ type: '', text: '' });
    try {
      const updated = await syncUserWithBackend({
        id: user.id,
        name,
        whatsapp,
        email,
        pix_key: pixKey,
      });
      setUser(updated);
      setFeedback({ type: 'success', text: 'Dados gravados no Neon PostgreSQL com sucesso!' });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    clearCachedUser();
    setUser(null);
    setOtpStep(false);
    setOtpCode('');
  }

  if (!user) {
    return (
      <div className="mobile-container">
        <header className="brand-header">
          <div className="brand-row">
            <div className="brand-avatar"><i className="fas fa-robot"></i></div>
            <div>
              <h2 style={{ fontSize: '19px', fontWeight: 700 }}>AuditaObra</h2>
              <p style={{ fontSize: '11px', opacity: 0.9 }}>Seu Copiloto de Obra & Imóvel</p>
            </div>
          </div>
          <span className="status-badge">
            <i className="fas fa-database"></i> Conectado ao Neon PostgreSQL
          </span>
        </header>

        <main className="screen-body">
          {feedback.text && (
            <div className={feedback.type === 'error' ? 'error-box' : 'success-box'}>
              {feedback.text}
            </div>
          )}

          {!otpStep ? (
            <form className="card" onSubmit={handleRequestOtp}>
              <h3 style={{ fontSize: '15px', marginBottom: '4px' }}>Entrar ou Criar Conta</h3>
              <p style={{ fontSize: '11px', color: 'var(--text-light)', marginBottom: '14px' }}>
                Seu cadastro será salvo direto na tabela <strong>users</strong> do banco.
              </p>

              <div className="channel-tabs">
                <button
                  type="button"
                  className={`channel-tab ${channel === 'whatsapp' ? 'active' : ''}`}
                  onClick={() => setChannel('whatsapp')}
                >
                  <i className="fab fa-whatsapp"></i> WhatsApp
                </button>
                <button
                  type="button"
                  className={`channel-tab ${channel === 'email' ? 'active' : ''}`}
                  onClick={() => setChannel('email')}
                >
                  <i className="far fa-envelope"></i> E-mail
                </button>
              </div>

              {channel === 'whatsapp' ? (
                <div className="field-group">
                  <label>WhatsApp com DDD</label>
                  <input
                    className="field-control"
                    placeholder="(11) 98765-4321"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                  />
                </div>
              ) : (
                <div className="field-group">
                  <label>E-mail Profissional</label>
                  <input
                    className="field-control"
                    type="email"
                    placeholder="voce@escritorio.com.br"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              )}

              <div className="field-group">
                <label>Seu Nome ou Escritório</label>
                <input
                  className="field-control"
                  placeholder="Ex: Mariana Silva"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-primary">
                Receber Código OTP <i className="fas fa-arrow-right"></i>
              </button>
            </form>
          ) : (
            <form className="card" onSubmit={handleConfirmLogin}>
              <h3 style={{ fontSize: '15px', marginBottom: '4px' }}>Confirme o Código 🔐</h3>
              <p style={{ fontSize: '11px', color: 'var(--text-light)', marginBottom: '12px' }}>
                Fase 0: digite qualquer 6 números (ex: <strong>123456</strong>) para criar seu registro no Neon.
              </p>

              <div className="field-group">
                <label>Código de 6 dígitos</label>
                <input
                  className="field-control"
                  maxLength={6}
                  placeholder="123456"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                />
              </div>

              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Gravando no Neon...' : 'Validar e Entrar'}
              </button>

              <button
                type="button"
                onClick={() => setOtpStep(false)}
                style={{
                  marginTop: '10px',
                  background: 'none',
                  border: 'none',
                  color: 'var(--primary)',
                  fontSize: '11px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                ← Voltar
              </button>
            </form>
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="mobile-container">
      <header className="brand-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="brand-row" style={{ marginBottom: 0 }}>
            <div className="brand-avatar">{(user.name || 'AO').slice(0, 2).toUpperCase()}</div>
            <div>
              <h2 style={{ fontSize: '17px', fontWeight: 700 }}>{user.name}</h2>
              <p style={{ fontSize: '10px', opacity: 0.9 }}>ID: {user.id?.slice(0, 8)}...</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              color: 'white',
              padding: '8px 12px',
              borderRadius: '10px',
              fontSize: '11px',
              cursor: 'pointer',
            }}
          >
            Sair
          </button>
        </div>
      </header>

      <main className="screen-body">
        {feedback.text && (
          <div className={feedback.type === 'error' ? 'error-box' : 'success-box'}>
            {feedback.text}
          </div>
        )}

        {activeTab === 'perfil' ? (
          <form className="card" onSubmit={handleSaveProfile}>
            <h3 style={{ fontSize: '14px', marginBottom: '12px' }}>
              <i className="fas fa-user-shield" style={{ color: 'var(--green)', marginRight: '6px' }}></i>
              Perfil & Reembolso (Sincronizado com Neon)
            </h3>

            <div className="field-group">
              <label>Nome Completo ou Escritório</label>
              <input
                className="field-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label>WhatsApp Vinculado</label>
              <input
                className="field-control"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label>E-mail</label>
              <input
                className="field-control"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label>Chave PIX para Reembolsos</label>
              <input
                className="field-control"
                placeholder="CPF, CNPJ, e-mail ou telefone"
                value={pixKey}
                onChange={(e) => setPixKey(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Salvando no Banco...' : 'Salvar no Neon PostgreSQL'}
            </button>
          </form>
        ) : (
          <div className="card">
            <h3 style={{ fontSize: '14px', marginBottom: '6px', textTransform: 'capitalize' }}>
              Tela: {activeTab}
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--text-light)' }}>
              Sessão ativa com o banco Neon. Próximo passo: conectar as tabelas <strong>projects</strong> e <strong>receipts</strong> aqui.
            </p>
          </div>
        )}
      </main>

      <nav className="bottom-nav">
        <button className={`nav-item ${activeTab === 'inicio' ? 'active' : ''}`} onClick={() => setActiveTab('inicio')}>
          <i className="fas fa-home"></i>
          <span>Início</span>
        </button>
        <button className={`nav-item ${activeTab === 'recibos' ? 'active' : ''}`} onClick={() => setActiveTab('recibos')}>
          <i className="fas fa-receipt"></i>
          <span>Recibos</span>
        </button>
        <button className="nav-fab" onClick={() => setActiveTab('auditar')} title="Auditar Recibo">
          <i className="fas fa-camera"></i>
        </button>
        <button className={`nav-item ${activeTab === 'assistente' ? 'active' : ''}`} onClick={() => setActiveTab('assistente')}>
          <i className="fas fa-robot"></i>
          <span>Assistente</span>
        </button>
        <button className={`nav-item ${activeTab === 'perfil' ? 'active' : ''}`} onClick={() => setActiveTab('perfil')}>
          <i className="fas fa-user-cog"></i>
          <span>Perfil</span>
        </button>
      </nav>
    </div>
  );
}
