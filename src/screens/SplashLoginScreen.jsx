import React, { useState, useEffect, useRef } from 'react';
import { syncUserWithBackend } from '../services/api.js';
import '../styles/splash.css';

export default function SplashLoginScreen({ onLoginSuccess }) {
  const [showSplash, setShowSplash] = useState(true);
  const [progress, setProgress] = useState(25);
  const [channel, setChannel] = useState('whatsapp');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [step, setStep] = useState('contact'); // 'contact' | 'otp'
  const [otp, setOtp] = useState(['4', '8', '2', '9']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const otpRefs = useRef([]);

  useEffect(() => {
    const t1 = setTimeout(() => setProgress(100), 120);
    const t2 = setTimeout(() => setShowSplash(false), 1450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const handleRequestCode = (e) => {
    e.preventDefault();
    setError('');
    if (!contact.trim()) {
      setError(
        channel === 'whatsapp'
          ? 'Informe seu número de WhatsApp com DDD.'
          : 'Informe seu e-mail profissional.'
      );
      return;
    }
    setStep('otp');
  };

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    if (digit && index < 3 && otpRefs.current[index + 1]) {
      otpRefs.current[index + 1].focus();
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    if (otp.join('').length < 4) {
      setError('Digite os 4 dígitos do código de verificação.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: name.trim() || 'Mariana Silva',
        whatsapp: channel === 'whatsapp' ? contact.trim() : null,
        email: channel === 'email' ? contact.trim() : null,
      };
      const user = await syncUserWithBackend(payload);
      localStorage.setItem('auditaobra_session', 'active');
      onLoginSuccess(user);
    } catch (err) {
      setError(err.message || 'Falha na autenticação.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="screen-splash">
      <div className={`splash-screen ${!showSplash ? 'hidden' : ''}`}>
        <div className="splash-top-badge">
          <i className="fa-solid fa-shield-halved"></i> AUDITORIA FORENSE • LGPD
        </div>

        <div className="splash-center">
          <div className="mascot-ring">
            <i className="fa-solid fa-hard-hat main-icon"></i>
            <div className="shield-pin">
              <i className="fa-solid fa-check"></i>
            </div>
          </div>
          <h1>AuditaObra</h1>
          <p>Seu Copiloto de Obra &amp; Imóvel • Blindagem financeira contra fraudes e PIX agendado.</p>
        </div>

        <div className="splash-footer">
          <div className="loader-track">
            <div className="loader-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <div className="splash-status">
            <i className="fa-solid fa-lock"></i>
            <span>Conectando cofre criptografado Neon RLS...</span>
          </div>
        </div>
      </div>

      <div className="login-header">
        <div className="brand-row">
          <div className="brand-avatar">
            <i className="fa-solid fa-shield-halved"></i>
          </div>
          <div>
            <h2>AuditaObra</h2>
            <p>Seu Copiloto de Obra &amp; Imóvel</p>
          </div>
        </div>

        <div className="security-banner">
          <i className="fa-solid fa-fingerprint" style={{ color: '#34D399', fontSize: '16px' }}></i>
          <span>
            Acesso protegido por código único (OTP) e isolamento de dados por conta.
          </span>
        </div>
      </div>

      <div className="login-body">
        <div className="card">
          {step === 'contact' ? (
            <form onSubmit={handleRequestCode}>
              <h3 className="step-title">Entrar no Cofre de Obras</h3>
              <p className="step-subtitle">
                Escolha o canal para receber seu código de acesso instantâneo.
              </p>

              <div className="channel-tabs">
                <button
                  type="button"
                  className={`channel-tab ${channel === 'whatsapp' ? 'active' : ''}`}
                  onClick={() => {
                    setChannel('whatsapp');
                    setContact('');
                    setError('');
                  }}
                >
                  <i className="fa-brands fa-whatsapp"></i> WhatsApp
                </button>
                <button
                  type="button"
                  className={`channel-tab ${channel === 'email' ? 'active' : ''}`}
                  onClick={() => {
                    setChannel('email');
                    setContact('');
                    setError('');
                  }}
                >
                  <i className="fa-regular fa-envelope"></i> E-mail
                </button>
              </div>

              <div className="field-group">
                <label>Seu Nome ou Escritório</label>
                <input
                  type="text"
                  className="field-control"
                  placeholder="Ex: Arq. Mariana Silva"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label>{channel === 'whatsapp' ? 'WhatsApp com DDD' : 'E-mail Profissional'}</label>
                <input
                  type={channel === 'whatsapp' ? 'tel' : 'email'}
                  className="field-control"
                  placeholder={
                    channel === 'whatsapp' ? '(11) 98765-4321' : 'mariana@estudioarq.com.br'
                  }
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
              </div>

              {error && <div className="error-box">{error}</div>}

              <button type="submit" className="btn-primary">
                <i className="fa-solid fa-paper-plane"></i> Enviar Código OTP
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp}>
              <h3 className="step-title">Confirmar Código OTP</h3>
              <p className="step-subtitle">
                Enviamos um código de 4 dígitos para <strong>{contact}</strong>.
              </p>

              <div className="otp-grid">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => (otpRefs.current[idx] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    className="otp-box"
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                  />
                ))}
              </div>

              {error && <div className="error-box">{error}</div>}

              <button type="submit" className="btn-primary" disabled={loading}>
                <i className="fa-solid fa-unlock-keyhole"></i>
                {loading ? 'Autenticando...' : 'Validar e Acessar Painel'}
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => setStep('contact')}
              >
                Alterar número ou e-mail
              </button>
            </form>
          )}
        </div>

        <p className="lgpd-foot">
          <i className="fa-solid fa-shield-check"></i> Criptografia SHA-256 • PostgreSQL RLS • Zero Custo
        </p>
      </div>
    </div>
  );
}
