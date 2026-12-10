import React, { useState } from 'react';
import { syncUserWithBackend } from '../services/api.js';
import '../styles/perfil.css';

export default function PerfilScreen({ user, onUserUpdated, onNavigate, onLogout }) {
  const [name, setName] = useState(user?.name || 'Mariana Silva');
  const [whatsapp, setWhatsapp] = useState(user?.whatsapp || '');
  const [email, setEmail] = useState(user?.email || '');
  const [pixKey, setPixKey] = useState(user?.pix_key || '');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  const initials = (name || 'MS')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback('');
    try {
      const updated = await syncUserWithBackend({
        id: user?.id || null,
        name,
        whatsapp,
        email,
        pix_key: pixKey,
      });
      onUserUpdated?.(updated);
      setFeedback('Dados e Chave PIX sincronizados com o banco Neon.');
    } catch (err) {
      setFeedback(err.message || 'Erro ao salvar perfil.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="screen-perfil">
      <div className="profile-header">
        <div className="top-nav-row">
          <button
            type="button"
            className="icon-circle-btn"
            onClick={() => onNavigate('dashboard')}
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <span className="header-title">Perfil &amp; Segurança</span>
          <div style={{ width: '36px' }}></div>
        </div>

        <div className="user-summary">
          <div className="avatar-box">{initials}</div>
          <div className="user-meta">
            <h2>{name}</h2>
            <p>{whatsapp || email || 'Conta Piloto Verificada'}</p>
            <span className="status-pill">
              <i className="fa-solid fa-shield-halved"></i> NEON RLS ATIVO
            </span>
          </div>
        </div>
      </div>

      <div className="profile-body">
        <form onSubmit={handleSave}>
          <div className="section-card">
            <div className="card-header">
              <i className="fa-solid fa-id-card"></i>
              <h3>Identidade &amp; Reembolso PIX</h3>
            </div>

            <div className="field-group">
              <label>Nome Completo / Escritório</label>
              <input
                type="text"
                className="field-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label>WhatsApp Vinculado</label>
              <input
                type="text"
                className="field-control mono"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="(11) 98765-4321"
              />
            </div>

            <div className="field-group">
              <label>E-mail</label>
              <input
                type="email"
                className="field-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="mariana@estudioarq.com.br"
              />
            </div>

            <div className="field-group">
              <label>Chave PIX Padrão (para Prestação de Contas)</label>
              <input
                type="text"
                className="field-control mono"
                value={pixKey}
                onChange={(e) => setPixKey(e.target.value)}
                placeholder="CPF, E-mail ou Chave Aleatória"
              />
            </div>
          </div>

          {feedback && <div className="success-box">{feedback}</div>}

          <button type="submit" className="btn-save" disabled={saving}>
            <i className="fa-solid fa-floppy-disk"></i>
            {saving ? 'Salvando...' : 'Salvar Alterações'}
          </button>
        </form>

        <button type="button" className="btn-logout" onClick={onLogout}>
          <i className="fa-solid fa-right-from-bracket"></i> Encerrar Sessão Segura
        </button>
      </div>
    </div>
  );
}
