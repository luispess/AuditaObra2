import React from 'react';
import '../styles/conquistas.css';
import BottomNav from '../components/BottomNav.jsx';
import { downloadTextFile } from '../services/api.js';

function MascoteAuditaObra() {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Mascote AuditaObra"
    >
      <rect x="8" y="14" width="48" height="40" rx="16" fill="#6C5CE7" />
      <rect x="13" y="20" width="38" height="24" rx="10" fill="#FFFFFF" />
      <circle cx="24" cy="31" r="4" fill="#00B894" />
      <circle cx="40" cy="31" r="4" fill="#00B894" />
      <path
        d="M25 38C27.5 40.5 36.5 40.5 39 38"
        stroke="#6C5CE7"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="29" y="6" width="6" height="8" rx="3" fill="#00B894" />
      <circle cx="32" cy="5" r="4" fill="#55EFC4" />
      <circle cx="52" cy="50" r="10" fill="#00B894" stroke="#FFFFFF" strokeWidth="2.5" />
      <path
        d="M48 50L51 53L56 47.5"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ConquistasScreen({
  user,
  savedSavings,
  activeAlertsCount,
  onNavigate,
  onOpenModal,
}) {
  const userName = user?.name || 'Mariana Silva';
  const firstName = userName.trim().split(' ')[0].toUpperCase().replace(/[^A-Z0-9]/g, '') || 'AUDITA';
  const referralCode = `${firstName}-AUDITIA`;

  function handleDownloadBadge() {
    downloadTextFile(
      'Selo_Operacao_Auditada_IA.txt',
      `SELO DIGITAL OFICIAL: OPERAÇÃO AUDITADA POR IA - AUDITAOBRA\nProfissional: ${userName}\nScore de Integridade: 96% (Nível 4)\nValidado em: ${new Date().toLocaleDateString('pt-BR')}`
    );
    onOpenModal('Selo Baixado! 🏅', 'Seu certificado digital "Operação Auditada IA" foi salvo.');
  }

  return (
    <div className="screen-conquistas">
      <header className="detail-header">
        <button type="button" className="icon-btn" onClick={() => onNavigate('dashboard')}>
          <i className="fas fa-chevron-left"></i>
        </button>
        <div className="header-title-area">
          <h2>Minhas Conquistas 🏆</h2>
        </div>
        <button type="button" className="icon-btn" onClick={() => onNavigate('perfil')} title="Editar Perfil">
          <i className="fas fa-user-cog"></i>
        </button>
      </header>

      <div className="content-scroll">
        {/* Perfil Topo */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '10px',
          }}
        >
          <div className="profile-pill" onClick={() => onNavigate('perfil')} style={{ cursor: 'pointer' }}>
            <div
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: '#F1F2F6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '10px',
              }}
            >
              👩🏻‍💼
            </div>
            <div>
              <span>{userName}</span>
              <small>Nível 4 • Mestre dos Recibos 🥇</small>
            </div>
          </div>
          <MascoteAuditaObra />
        </div>

        {/* Level Card */}
        <div className="level-card">
          <h3>Nível 4 • Organização Nota 10! 🚀</h3>
          <p>820 / 1.000 XP para o Nível 5 (Mestre Auditor)</p>

          <div className="xp-bar-container">
            <div className="xp-bar-fill" style={{ width: '82%' }}>
              <span className="xp-badge">82%</span>
            </div>
          </div>

          <div className="level-stats">
            <div className="stat-box">
              <i className="fas fa-medal"></i>
              <div>
                <h4>3.250</h4>
                <p>XP Totais</p>
              </div>
            </div>
            <div className="stat-box">
              <i className="fas fa-shield-alt"></i>
              <div>
                <h4>R$ {savedSavings.toLocaleString('pt-BR')}</h4>
                <p>Economizados</p>
              </div>
            </div>
            <div className="stat-box">
              <i className="fas fa-bolt"></i>
              <div>
                <h4>42 Dias</h4>
                <p>de Streak</p>
              </div>
            </div>
          </div>
        </div>

        {/* Desafios da Semana */}
        <div className="section-title">Desafios da Semana (Ganha XP) ⚡</div>

        <div className="challenge-card" onClick={() => onNavigate('auditar')} style={{ cursor: 'pointer' }}>
          <div className="challenge-header">
            <div className="challenge-title">
              <span style={{ fontSize: '16px' }}>🕵️</span>
              <div>
                <h4>Caçador de Fraudes</h4>
                <p>Detecte ou revise 3 inconsistências da IA</p>
              </div>
            </div>
            <div className="challenge-reward green">Completado! +150 XP 🎉</div>
          </div>
          <div className="progress-bg">
            <div className="progress-fill" style={{ width: '100%' }}></div>
          </div>
          <div className="challenge-footer">
            <span>3 / 3 concluídos</span>
          </div>
        </div>

        <div className="challenge-card" onClick={() => onNavigate('recibo')} style={{ cursor: 'pointer' }}>
          <div className="challenge-header">
            <div className="challenge-title">
              <span style={{ fontSize: '16px' }}>📄</span>
              <div>
                <h4>Scanner Turbo</h4>
                <p>Digitalize 15 notas/PIX na mesma semana</p>
              </div>
            </div>
            <div className="challenge-reward">80% • +100 XP</div>
          </div>
          <div className="progress-bg">
            <div className="progress-fill blue" style={{ width: '80%' }}></div>
          </div>
          <div className="challenge-footer">
            <span>12 / 15 comprovantes</span>
          </div>
        </div>

        <div className="challenge-card" onClick={() => onNavigate('assistente')} style={{ cursor: 'pointer' }}>
          <div className="challenge-header">
            <div className="challenge-title">
              <span style={{ fontSize: '16px' }}>✍️</span>
              <div>
                <h4>Comunicador de Elite</h4>
                <p>Envie 5 prestações de contas aprovadas</p>
              </div>
            </div>
            <div className="challenge-reward">80% • +120 XP</div>
          </div>
          <div className="progress-bg">
            <div className="progress-fill blue" style={{ width: '80%' }}></div>
          </div>
          <div className="challenge-footer">
            <span>4 / 5 envios</span>
          </div>
        </div>

        {/* Medalhas */}
        <div className="section-title">Medalhas &amp; Emblemas Conquistados (8/12) 🏅</div>

        <div className="badges-grid">
          <div className="badge-item">
            <div className="badge-icon gold">
              <i className="fas fa-trophy"></i>
            </div>
            <h4>Olho Clínico</h4>
            <p>Pegou 1º PIX Agendado</p>
            <span>Concluído ✓</span>
          </div>
          <div className="badge-item">
            <div className="badge-icon gold">
              <i className="fas fa-shield-alt"></i>
            </div>
            <h4>Nota 1000</h4>
            <p>100 notas sem erros</p>
            <span>Concluído ✓</span>
          </div>
          <div className="badge-item">
            <div className="badge-icon blue">
              <i className="fas fa-rocket"></i>
            </div>
            <h4>Sempre em Dia</h4>
            <p>4 semanas sem atrasos</p>
            <span>Concluído ✓</span>
          </div>
          <div className="badge-item">
            <div className="badge-icon gold">
              <i className="fas fa-star"></i>
            </div>
            <h4>Mestre do Zap</h4>
            <p>50 relatórios via WhatsApp</p>
            <span>Concluído ✓</span>
          </div>
          <div className="badge-item" style={{ opacity: 0.7 }}>
            <div className="badge-icon gray">
              <i className="fas fa-lock"></i>
            </div>
            <h4>Auditor Sênior</h4>
            <p>Evitar R$ 5k em fraudes</p>
            <span className="locked">Bloqueado</span>
          </div>
          <div className="badge-item" style={{ opacity: 0.7 }}>
            <div className="badge-icon gray">
              <i className="fas fa-lock"></i>
            </div>
            <h4>Multitarefa</h4>
            <p>10 projetos simultâneos</p>
            <span className="locked">Bloqueado</span>
          </div>
        </div>

        {/* Recompensas */}
        <div className="section-title">Recompensas &amp; Benefícios 🎁</div>

        <div className="reward-card r1">
          <div className="reward-header">
            <i className="fas fa-ticket-alt" style={{ color: 'var(--red)' }}></i>
            <h4>15% OFF no Plano Anual</h4>
          </div>
          <div className="reward-desc">
            <span>
              Desbloqueado por Streak de 30 dias • <strong>Resgatado ✓</strong>
            </span>
          </div>
        </div>

        <div className="reward-card r2">
          <div className="reward-header">
            <i className="fas fa-user-tie" style={{ color: '#d67e10' }}></i>
            <h4>1h de Mentoria Contábil Grátis</h4>
          </div>
          <div className="reward-desc" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '5px' }}>
            <span>Desbloqueie no Nível 5 • Falta 180 XP</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%' }}>
              <div className="progress-bg" style={{ marginBottom: 0 }}>
                <div className="progress-fill" style={{ width: '82%', background: '#d67e10' }}></div>
              </div>
              <span>82%</span>
            </div>
          </div>
        </div>

        <div className="reward-card r3">
          <div className="reward-header">
            <i className="fas fa-certificate" style={{ color: 'var(--green)' }}></i>
            <h4>Selo Digital "Operação Auditada IA"</h4>
          </div>
          <div className="reward-desc">
            <span>Insira no seu site/WhatsApp</span>
            <button
              type="button"
              className="btn-download"
              onClick={handleDownloadBadge}
            >
              Baixar Selo <i className="fas fa-download"></i>
            </button>
          </div>
        </div>

        {/* Ranking */}
        <div className="section-title">Ranking de Organização do Nicho 🏆</div>
        <p className="section-subtitle">Top profissionais da região (Gestão de Obras)</p>

        <div className="ranking-list">
          <div className="rank-item">
            <div className="rank-user">
              <span className="rank-position gold">
                <i className="fas fa-trophy"></i>
              </span>
              <div>1º • Pedro Santos (Engenharia)</div>
            </div>
            <div className="rank-stats">950 XP • 52 dias</div>
          </div>
          <div className="rank-item">
            <div className="rank-user">
              <span className="rank-position silver">
                <i className="fas fa-medal"></i>
              </span>
              <div>2º • Ana Beatriz (Imóveis)</div>
            </div>
            <div className="rank-stats">890 XP • 45 dias</div>
          </div>

          <div className="rank-item highlight">
            <div className="rank-user">
              <span className="rank-position bronze">
                <i className="fas fa-medal"></i>
              </span>
              <div>
                3º • {userName} (Você)
                <span className="rank-badge">Subiu +2 posições! 📈</span>
              </div>
            </div>
            <div className="rank-stats" style={{ color: 'var(--green)', fontWeight: 600 }}>
              820 XP • 42 dias
            </div>
          </div>

          <div className="rank-item">
            <div className="rank-user">
              <span className="rank-position">4</span>
              <div>4º • Lucas Oliveira (Arquitetura)</div>
            </div>
            <div className="rank-stats">780 XP • 38 dias</div>
          </div>

          <button
            type="button"
            className="btn-view-full"
            onClick={() =>
              onOpenModal(
                'Liga Ouro • Top 3 Região 🏆',
                'Você está entre os 5% mais organizados da categoria Obras & Imóveis!'
              )
            }
          >
            Ver Ranking Completo &amp; Ligas <i className="fas fa-arrow-right"></i>
          </button>
        </div>

        {/* Impacto Acumulado */}
        <div className="section-title">Impacto Acumulado no Negócio 📊</div>
        <p className="section-subtitle">O que você conquistou desde que começou</p>

        <div className="impact-grid">
          <div className="impact-card">
            <div className="impact-icon">
              <i className="far fa-clock"></i>
            </div>
            <div className="impact-info">
              <h4>28 horas</h4>
              <p>salvas de burocracia</p>
            </div>
          </div>
          <div className="impact-card">
            <div className="impact-icon" style={{ color: 'var(--green)' }}>
              <i className="fas fa-shield-alt"></i>
            </div>
            <div className="impact-info">
              <h4>R$ 3.250</h4>
              <p>protegidos em fraudes</p>
            </div>
          </div>
          <div className="impact-card full">
            <div className="impact-icon" style={{ color: 'var(--orange)' }}>
              <i className="fas fa-file-invoice"></i>
            </div>
            <div className="impact-info">
              <h4>314 notas organizadas</h4>
              <p>100% categorizadas para o contador</p>
            </div>
          </div>
        </div>

        {/* Indique e Ganhe */}
        <div className="section-title">Indique e Ganhe 🤝</div>
        <div className="referral-card">
          <h3>Indique um colega e ganhe 1 Mês Grátis! 🎁</h3>
          <p>
            Para cada profissional que se cadastrar, você ganha 30 dias grátis + 200 XP e ele ganha 15% de desconto.
          </p>

          <div className="code-box">
            <span>Código: {referralCode}</span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(referralCode);
                onOpenModal('Copiado!', `Código ${referralCode} copiado para a área de transferência.`);
              }}
            >
              Copiar <i className="far fa-copy"></i>
            </button>
          </div>

          <button
            type="button"
            className="btn-share"
            onClick={() =>
              window.open(
                `https://wa.me/?text=${encodeURIComponent(
                  `Conheça o AuditaObra! Use meu código ${referralCode} e ganhe 15% de desconto.`
                )}`,
                '_blank'
              )
            }
          >
            <i className="fab fa-whatsapp"></i> Compartilhar Link no WhatsApp
          </button>
        </div>

        {/* Próximas Conquistas */}
        <div className="section-title">Próximas Conquistas em Breve 🔒</div>
        <div className="next-grid">
          <div className="next-card">
            <i className="fas fa-lock"></i>
            <h4>Auditor Elite</h4>
            <p>Pegue 5 inconsistências</p>
          </div>
          <div className="next-card">
            <i className="fas fa-lock"></i>
            <h4>100 Dias Consecutivos</h4>
            <p>Maratona Inabalável</p>
          </div>
          <div className="next-card">
            <i className="fas fa-lock"></i>
            <h4>Mestre Contábil</h4>
            <p>Exporte 50 relatórios</p>
          </div>
        </div>

        {/* Chat Bubble IA */}
        <div className="chat-bubble" onClick={() => onNavigate('auditar')} style={{ cursor: 'pointer' }}>
          <div className="avatar">
            <i className="fas fa-robot"></i>
          </div>
          <p>
            <strong>Copiloto IA:</strong> "Você está no Top 3 da semana! Continue auditando para chegar no Top 1! 🏆"
          </p>
        </div>
      </div>

      <BottomNav activeScreen="conquistas" onNavigate={onNavigate} alertCount={activeAlertsCount} />
    </div>
  );
}
