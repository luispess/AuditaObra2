import React, { useState } from 'react';
import '../styles/perfil.css';
import BottomNav from '../components/BottomNav.jsx';
import { syncUserWithBackend } from '../services/api.js';

export default function PerfilScreen({ user, onUserUpdated, onNavigate, onLogout }) {
  const savedExtra = JSON.parse(localStorage.getItem('auditaobra_profile') || '{}');

  const [name, setName] = useState(user?.name || savedExtra.name || 'Mariana Silva');
  const [role, setRole] = useState(savedExtra.role || 'Arquiteta(o) & Urbanista');
  const [doc, setDoc] = useState(savedExtra.doc || '');
  const [whatsapp, setWhatsapp] = useState(user?.whatsapp || savedExtra.whatsapp || '(11) 98765-4321');
  const [pixType, setPixType] = useState(savedExtra.pixType || 'CPF/CNPJ');
  const [pixKey, setPixKey] = useState(user?.pix_key || savedExtra.pixKey || '');
  const [signature, setSignature] = useState(
    savedExtra.signature || `Atenciosamente, ${user?.name || 'Mariana Silva'} • AuditaObra`
  );
  const [ruleScheduled, setRuleScheduled] = useState(savedExtra.rules?.scheduled !== false);
  const [ruleDuplicate, setRuleDuplicate] = useState(savedExtra.rules?.duplicate !== false);
  const [ruleCnpj, setRuleCnpj] = useState(savedExtra.rules?.cnpj !== false);

  const [toastVisible, setToastVisible] = useState(false);
  const [saving, setSaving] = useState(false);

  function getInitials(n) {
    const parts = (n || 'MS').trim().split(' ');
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  async function handleSave() {
    setSaving(true);
    const cleanName = name.trim() || 'Mariana Silva';

    const profileData = {
      name: cleanName,
      role,
      doc: doc.trim(),
      whatsapp: whatsapp.trim(),
      pixType,
      pixKey: pixKey.trim(),
      signature: signature.trim(),
      rules: {
        scheduled: ruleScheduled,
        duplicate: ruleDuplicate,
        cnpj: ruleCnpj,
      },
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem('auditaobra_profile', JSON.stringify(profileData));

    const updatedUser = await syncUserWithBackend({
      id: user?.id,
      name: cleanName,
      whatsapp: whatsapp.trim(),
      email: user?.email,
      pix_key: pixKey.trim(),
    });

    onUserUpdated(updatedUser);
    setSaving(false);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2500);
  }

  return (
    <div className="screen-perfil">
      <div className={`toast-banner ${toastVisible ? 'show' : ''}`}>
        <i className="fas fa-check-circle" style={{ color: '#55EFC4' }}></i>
        <span>Perfil salvo e sincronizado!</span>
      </div>

      {/* CABEÇALHO DO PERFIL */}
      <header className="profile-header">
        <div className="top-nav-row">
          <button
            type="button"
            className="icon-circle-btn"
            onClick={() => onNavigate('dashboard')}
            title="Voltar ao Início"
          >
            <i className="fas fa-arrow-left"></i>
          </button>
          <span className="header-title">Meu Perfil</span>
          <button
            type="button"
            className="icon-circle-btn"
            onClick={onLogout}
            title="Sair da Conta"
          >
            <i className="fas fa-sign-out-alt"></i>
          </button>
        </div>

        <div className="user-summary">
          <div className="avatar-box">{getInitials(name)}</div>
          <div className="user-meta">
            <h2>{name}</h2>
            <p>{role}</p>
            <span className="status-pill">
              <i className="fas fa-shield-alt"></i> WhatsApp Vinculado • Fase 0
            </span>
          </div>
        </div>
      </header>

      {/* FORMULÁRIO DE CONFIGURAÇÕES */}
      <main className="profile-body">
        {/* 1. IDENTIDADE PROFISSIONAL */}
        <section className="section-card">
          <div className="card-header">
            <i className="fas fa-id-badge" style={{ background: 'var(--green-light)', color: 'var(--green)' }}></i>
            <h3>Dados Profissionais</h3>
          </div>

          <div className="field-group">
            <label htmlFor="prof-name">Nome Completo ou Nome do Escritório</label>
            <input
              type="text"
              id="prof-name"
              className="field-control"
              placeholder="Ex: Mariana Silva Arquitetura"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="two-cols">
            <div className="field-group">
              <label htmlFor="prof-role">Especialidade</label>
              <select
                id="prof-role"
                className="field-control"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="Arquiteta(o) & Urbanista">Arquiteta(o)</option>
                <option value="Engenheiro(a) / Mestre de Obras">Engenheiro / Obra</option>
                <option value="Corretor(a) de Imóveis">Corretor(a)</option>
                <option value="Gestor(a) / Proprietário">Gestor / Proprietário</option>
              </select>
            </div>
            <div className="field-group">
              <label htmlFor="prof-doc">CAU / CREA / CRECI</label>
              <input
                type="text"
                id="prof-doc"
                className="field-control"
                placeholder="Opcional"
                value={doc}
                onChange={(e) => setDoc(e.target.value)}
              />
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="prof-whatsapp">WhatsApp de Envio de Recibos</label>
            <input
              type="tel"
              id="prof-whatsapp"
              className="field-control"
              placeholder="(11) 98765-4321"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
            />
          </div>
        </section>

        {/* 2. REEMBOLSO E ASSINATURA */}
        <section className="section-card">
          <div className="card-header">
            <i className="fas fa-wallet" style={{ background: 'var(--blue-light)', color: 'var(--blue)' }}></i>
            <h3>Reembolso & Prestação de Contas</h3>
          </div>

          <div className="two-cols">
            <div className="field-group">
              <label htmlFor="pix-type">Tipo de Chave PIX</label>
              <select
                id="pix-type"
                className="field-control"
                value={pixType}
                onChange={(e) => setPixType(e.target.value)}
              >
                <option value="CPF/CNPJ">CPF / CNPJ</option>
                <option value="Celular">Celular</option>
                <option value="E-mail">E-mail</option>
                <option value="Aleatória">Chave Aleatória</option>
              </select>
            </div>
            <div className="field-group">
              <label htmlFor="pix-key">Sua Chave PIX Padrão</label>
              <input
                type="text"
                id="pix-key"
                className="field-control"
                placeholder="Para receber reembolsos"
                value={pixKey}
                onChange={(e) => setPixKey(e.target.value)}
              />
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="report-signature">Assinatura Automática nos Relatórios</label>
            <input
              type="text"
              id="report-signature"
              className="field-control"
              placeholder="Ex: Atenciosamente, Mariana Silva • AuditaObra"
              value={signature}
              onChange={(e) => setSignature(e.target.value)}
            />
          </div>
        </section>

        {/* 3. REGRAS DE AUDITORIA FORENSE */}
        <section className="section-card">
          <div className="card-header">
            <i className="fas fa-robot" style={{ background: 'var(--orange-light)', color: '#D35400' }}></i>
            <h3>Regras do Copiloto Auditor</h3>
          </div>

          <div className="toggle-row">
            <div className="toggle-info">
              <h4>Bloquear PIX Agendado</h4>
              <p>Sinaliza alerta crítico se o comprovante for agendamento</p>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={ruleScheduled}
                onChange={(e) => setRuleScheduled(e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="toggle-row">
            <div className="toggle-info">
              <h4>Detectar Nota Duplicada</h4>
              <p>Compara hash digital e valor para impedir cobrança dupla</p>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={ruleDuplicate}
                onChange={(e) => setRuleDuplicate(e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="toggle-row">
            <div className="toggle-info">
              <h4>Validar CNPJ na Receita</h4>
              <p>Verifica se o fornecedor está ativo e no CNAE compatível</p>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={ruleCnpj}
                onChange={(e) => setRuleCnpj(e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>
        </section>

        <button type="button" className="btn-save" onClick={handleSave} disabled={saving}>
          <i className="fas fa-check"></i> {saving ? 'Sincronizando...' : 'Salvar Alterações do Perfil'}
        </button>

        <button type="button" className="btn-logout" onClick={onLogout}>
          <i className="fas fa-sign-out-alt"></i> Encerrar Sessão neste Celular
        </button>
      </main>

      <BottomNav activeScreen="perfil" onNavigate={onNavigate} />
    </div>
  );
}
