import React, { useState, useEffect, useRef } from 'react';
import '../styles/splash.css';
import { syncUserWithBackend } from '../services/api.js';

export default function SplashLoginScreen({ onLoginSuccess }) {
  const [splashDone, setSplashDone] = useState(false);
  const [loaderWidth, setLoaderWidth] = useState('0%');
  const [splashText, setSplashText] = useState('Iniciando auditoria forense...');

  const [channel, setChannel] = useState('whatsapp');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [step, setStep] = useState('identify');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const otpRefs = useRef([]);

  useEffect(() => {
    const t1 = setTimeout(() => setLoaderWidth('100%'), 80);
    const t2 = setTimeout(() => setSplashText('Verificando sessão do dispositivo...'), 850);
    const t3 = setTimeout(() => setSplashDone(true), 1750);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  function maskPhone(raw) {
    let v = raw.replace(/\D/g, '');
    if (v.length > 11) v = v.slice(0, 11);
    if (v.length > 6) return `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
    if (v.length > 2) return `(${v.slice(0, 2)}) ${v.slice(2)}`;
    if (v.length > 0) return `(${v}`;
    return '';
  }

  function handleSendOtp() {
    setErrorMsg('');
    if (channel === 'whatsapp') {
      if (phone.replace(/\D/g, '').length < 10) {
        return setErrorMsg('Digite um número de WhatsApp válido com DDD.');
      }
    } else {
      if (!email.includes('@') || !email.includes('.')) {
        return setErrorMsg('Digite um endereço de e-mail válido.');
      }
    }
    setStep('otp');
    setTimeout(() => otpRefs.current[0]?.focus(), 50);
  }

  function handleOtpChange(idx, val) {
    const clean = val.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[idx] = clean;
    setOtpDigits(next);
    if (clean && idx < 5) {
      otpRefs.current[idx + 1]?.focus();
    }
  }

  function handleOtpKeyDown(idx, e) {
    if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    }
  }

  function handleOtpPaste(e) {
    e.preventDefault();
    const pasted = (e.clipboardData || window.clipboardData)
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, 6);
    if (!pasted) return;
    const next = ['', '', '', '', '', ''];
    pasted.split('').forEach((c, i) => {
      next[i] = c;
    });
    setOtpDigits(next);
    otpRefs.current[Math.min(pasted.length, 5)]?.focus();
  }

  async function completeLogin(userPayload, contactLabel, authChannel) {
    setLoading(true);
    try {
      const savedUser = await syncUserWithBackend(userPayload);
      localStorage.setItem(
        'auditaobra_session',
        JSON.stringify({
          name: savedUser.name || userPayload.name,
          contact: contactLabel,
          channel: authChannel,
          loggedAt: new Date().toISOString(),
        })
      );
      onLoginSuccess(savedUser);
    } catch (err) {
      setErrorMsg(err.message || 'Erro ao validar acesso.');
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp() {
    const code = otpDigits.join('');
    if (code.length < 6) {
      return setErrorMsg('Digite os 6 números do código para continuar.');
    }

    setErrorMsg('');
    const finalName = name.trim() || 'Mariana Silva';
    await completeLogin(
      {
        name: finalName,
        whatsapp: channel === 'whatsapp' ? phone : null,
        email: channel === 'email' ? email : null,
      },
      channel === 'whatsapp' ? phone : email,
      channel
    );
  }

  async function handleDemoQuickLogin() {
    setErrorMsg('');
    await completeLogin(
      {
        name: name.trim() || 'Mariana Silva',
        whatsapp: '(11) 98765-4321',
        email: 'mariana@auditaobra.com.br',
      },
      '(11) 98765-4321',
      'demo'
    );
  }

  return (
    <div className="screen-splash">
      {/* 1. SPLASH SCREEN */}
      <section className={`splash-screen ${splashDone ? 'hidden' : ''}`}>
        <div className="splash-top-badge">
          <i className="fas fa-lock"></i> Ambiente Protegido • LGPD
        </div>

        <div className="splash-center">
          <div className="mascot-ring">
            <i className="fas fa-robot"></i>
            <span className="shield-pin">
              <i className="fas fa-shield-alt"></i>
            </span>
          </div>
          <h1>AuditaObra</h1>
          <p>Seu Copiloto de Obra &amp; Imóvel</p>
        </div>

        <div className="splash-footer">
          <div className="loader-track">
            <div className="loader-fill" style={{ width: loaderWidth }}></div>
          </div>
          <div className="splash-status">
            <i className="fas fa-circle-notch fa-spin"></i>
            <span>{splashText}</span>
          </div>
        </div>
      </section>

      {/* 2. CABEÇALHO DO LOGIN */}
      <header className="login-header">
        <div className="brand-row">
          <div className="brand-avatar">
            <i className="fas fa-robot"></i>
          </div>
          <div>
            <h2>AuditaObra</h2>
            <p>Seu Copiloto de Obra &amp; Imóvel</p>
          </div>
        </div>
        <div className="security-banner">
          <i className="fas fa-shield-alt" style={{ fontSize: '15px' }}></i>
          <span>
            <strong>Acesso sem senha (OTP):</strong> vincule seu WhatsApp para enviar recibos direto da obra com isolamento total de dados.
          </span>
        </div>
      </header>

      {/* 3. CORPO DO LOGIN */}
      <main className="login-body">
        <div>
          {step === 'identify' ? (
            <div className="card">
              <h3 className="step-title">Entrar ou Criar Conta</h3>
              <p className="step-subtitle">
                Escolha como deseja receber seu código de acesso rápido de 6 dígitos.
              </p>

              <div className="channel-tabs">
                <button
                  type="button"
                  className={`channel-tab ${channel === 'whatsapp' ? 'active' : ''}`}
                  onClick={() => {
                    setChannel('whatsapp');
                    setErrorMsg('');
                  }}
                >
                  <i className="fab fa-whatsapp"></i> WhatsApp
                </button>
                <button
                  type="button"
                  className={`channel-tab ${channel === 'email' ? 'active' : ''}`}
                  onClick={() => {
                    setChannel('email');
                    setErrorMsg('');
                  }}
                >
                  <i className="far fa-envelope"></i> E-mail
                </button>
              </div>

              {channel === 'whatsapp' ? (
                <div className="input-group">
                  <label htmlFor="phone-input">Número do WhatsApp (com DDD)</label>
                  <div className="input-box">
                    <i className="fab fa-whatsapp"></i>
                    <input
                      type="tel"
                      id="phone-input"
                      placeholder="(11) 98765-4321"
                      maxLength={15}
                      value={phone}
                      onChange={(e) => setPhone(maskPhone(e.target.value))}
                    />
                  </div>
                </div>
              ) : (
                <div className="input-group">
                  <label htmlFor="email-input">E-mail Profissional</label>
                  <div className="input-box">
                    <i className="far fa-envelope"></i>
                    <input
                      type="email"
                      id="email-input"
                      placeholder="mariana@arquitetura.com.br"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
              )}

              <div className="input-group">
                <label htmlFor="name-input">Seu Nome ou Escritório (opcional no 1º acesso)</label>
                <div className="input-box">
                  <i className="far fa-user"></i>
                  <input
                    type="text"
                    id="name-input"
                    placeholder="Ex: Mariana Silva"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              {errorMsg && <p className="error-msg">{errorMsg}</p>}

              <button type="button" className="btn-primary" onClick={handleSendOtp}>
                Receber Código de Acesso <i className="fas fa-arrow-right"></i>
              </button>

              <button
                type="button"
                className="btn-demo-quick"
                onClick={handleDemoQuickLogin}
                disabled={loading}
              >
                <i className="fas fa-bolt"></i> Entrar Direto no Modo Demo (Fase 0)
              </button>
            </div>
          ) : (
            <div className="card">
              <h3 className="step-title">Confirme seu Código 🔐</h3>
              <p className="step-subtitle">
                Enviamos um código de 6 dígitos para <strong>{channel === 'whatsapp' ? phone : email}</strong>.
              </p>

              <div className="otp-grid" onPaste={handleOtpPaste}>
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => (otpRefs.current[idx] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    className="otp-input"
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                  />
                ))}
              </div>

              <div className="demo-hint">
                <i className="fas fa-info-circle" style={{ marginTop: '2px' }}></i>
                <span>
                  <strong>Fase 0 (Teste Local):</strong> digite qualquer 6 números (ex: <code>123456</code>) para validar a entrada.
                </span>
              </div>

              {errorMsg && <p className="error-msg">{errorMsg}</p>}

              <button
                type="button"
                className="btn-primary"
                onClick={handleVerifyOtp}
                disabled={loading}
              >
                {loading ? 'Conectando...' : 'Validar e Entrar no Painel'}{' '}
                <i className="fas fa-check-circle"></i>
              </button>

              <div className="link-row">
                <button
                  type="button"
                  className="text-link"
                  onClick={() => {
                    setStep('identify');
                    setErrorMsg('');
                  }}
                >
                  ← Alterar contato
                </button>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => setErrorMsg('Novo código enviado! Digite qualquer 6 dígitos.')}
                >
                  Reenviar código
                </button>
              </div>
            </div>
          )}

          {/* PILARES DO APP */}
          <div className="trust-list">
            <div className="trust-item">
              <div className="trust-icon" style={{ background: 'var(--green-light)', color: 'var(--green)' }}>
                <i className="fas fa-search-dollar"></i>
              </div>
              <div>
                <h4>Auditoria Forense Automática</h4>
                <p>Detecta PIX agendado, nota duplicada e CNPJ inapto</p>
              </div>
            </div>
            <div className="trust-item">
              <div className="trust-icon" style={{ background: 'var(--blue-light)', color: 'var(--blue)' }}>
                <i className="fas fa-file-invoice"></i>
              </div>
              <div>
                <h4>Prestação de Contas Pronta</h4>
                <p>Relatórios organizados por obra para enviar ao cliente</p>
              </div>
            </div>
          </div>
        </div>

        <p className="lgpd-note">
          Ao continuar, você concorda com o tratamento seguro dos comprovantes conforme a LGPD. Nenhum dado é compartilhado sem sua autorização.
        </p>
      </main>
    </div>
  );
}
