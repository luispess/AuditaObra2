const LOCAL_PROJECTS_KEY = 'auditaobra_local_projects';

export const DEFAULT_PROJECTS = [
  {
    id: 'proj-apto-102',
    title: 'Obra Apto 102',
    client_name: 'Sr. Cláudio',
    spent: 12450,
    budget: 15000,
    progress: 82,
    statusLabel: '82% auditado • 1 pendência ⚠',
    statusType: 'warn',
    updatedAt: 'hoje, 11:30',
    members: 3,
    receiptCount: 8,
  },
  {
    id: 'proj-casa-jardins',
    title: 'Casa Jardins',
    client_name: 'Dra. Ana',
    spent: 5970,
    budget: 20000,
    progress: 30,
    statusLabel: '100% OK ✓',
    statusType: 'ok',
    updatedAt: 'ontem, 17:15',
    members: 2,
    receiptCount: 5,
  },
  {
    id: 'proj-reforma-studio',
    title: 'Reforma Studio',
    client_name: 'Carlos',
    spent: 2180,
    budget: 8500,
    progress: 26,
    statusLabel: 'Aguardando Notas 🕒',
    statusType: 'pending',
    updatedAt: 'há 2 dias',
    members: 2,
    receiptCount: 2,
  },
];

export const DEFAULT_RECEIPTS = [
  {
    id: 'rec-8249',
    code: '#8249',
    projectId: 'proj-apto-102',
    projectTitle: 'Obra Apto 102',
    clientName: 'Sr. Cláudio',
    category: 'Hidráulica & Elétrica 🛠️',
    supplier: 'Depósito Central de Materiais Ltda',
    cnpj: '12.345.678/0001-90',
    cnpjStatus: 'Ativo ✓',
    dateTime: '05/12/2026 às 14:32',
    amount: 1240.0,
    paymentMethod: 'PIX (Chave CNPJ)',
    paymentBadge: 'AGENDADO',
    paymentBadgeType: 'orange',
    status: 'pending',
    alertBanner: 'Alerta de Auditoria: Comprovante Agendado! (Requer atenção)',
    items: [
      { name: '10 un - Tubo PVC Tigre 50mm', price: 320.0, alert: false },
      { name: '05 un - Cimento Votoran CP-II', price: 195.0, alert: false },
      { name: '02 un - Cabo Flexível 4mm', price: 540.0, alert: true },
      { name: '01 un - Caixa de Passagem', price: 185.0, alert: false },
    ],
    xray: [
      { type: 'check', title: 'CNPJ & Chave PIX', desc: 'Ativo, regular e compatível com atividade comercial.' },
      { type: 'check', title: 'Verificação de Duplicidade', desc: 'Nenhum recibo idêntico encontrado.' },
      { type: 'warn', title: 'Alerta de Pagamento', desc: 'O comprovante anexado é um AGENDAMENTO de PIX para 07/12, não uma transferência concluída!' },
      { type: 'tip', title: 'Preço vs. Mercado', desc: 'Cabo flexível está R$ 540 (média regional: R$ 480). Alerta de sobrepreço.' },
    ],
  },
  {
    id: 'rec-8248',
    code: '#8248',
    projectId: 'proj-apto-102',
    projectTitle: 'Obra Apto 102',
    clientName: 'Sr. Cláudio',
    category: 'Pintura & Acabamento 🎨',
    supplier: 'Roberto Pintor & Acabamentos',
    cnpj: '34.890.112/0001-44',
    cnpjStatus: 'MEI Ativo ✓',
    dateTime: '04/12/2026 às 16:10',
    amount: 850.0,
    paymentMethod: 'PIX Transferência',
    paymentBadge: 'LIQUIDADO ✓',
    paymentBadgeType: 'green',
    status: 'approved',
    alertBanner: null,
    items: [
      { name: 'Diária Mão de Obra Pintura (3 dias)', price: 690.0, alert: false },
      { name: 'Massa Corrida PVA 25kg', price: 160.0, alert: false },
    ],
    xray: [
      { type: 'check', title: 'CNPJ & Chave PIX', desc: 'MEI ativo com CNAE de pintura compatível.' },
      { type: 'check', title: 'Comprovante Liquidado', desc: 'Transferência PIX compensada com autenticação bancária.' },
    ],
  },
  {
    id: 'rec-8247',
    code: '#8247',
    projectId: 'proj-casa-jardins',
    projectTitle: 'Casa Jardins',
    clientName: 'Dra. Ana',
    category: 'Revestimentos & Porcelanato 🏛️',
    supplier: 'Portobello Shop Jardins',
    cnpj: '08.765.432/0001-10',
    cnpjStatus: 'Ativo ✓',
    dateTime: '03/12/2026 às 10:45',
    amount: 5970.0,
    paymentMethod: 'TED / PIX Empresa',
    paymentBadge: 'LIQUIDADO ✓',
    paymentBadgeType: 'green',
    status: 'approved',
    alertBanner: null,
    items: [
      { name: '42 m² - Porcelanato Acetinado 90x90', price: 5460.0, alert: false },
      { name: '10 sc - Argamassa AC-III Branca', price: 510.0, alert: false },
    ],
    xray: [
      { type: 'check', title: 'NF-e Validada na SEFAZ', desc: 'Chave de acesso autêntica e sem divergências fiscais.' },
      { type: 'check', title: 'Preço Dentro da Tabela', desc: 'Valor por m² 4% abaixo da média regional.' },
    ],
  },
  {
    id: 'rec-8246',
    code: '#8246',
    projectId: 'proj-reforma-studio',
    projectTitle: 'Reforma Studio',
    clientName: 'Carlos',
    category: 'Elétrica & Automação ⚡',
    supplier: 'Souza Elétrica Serviços',
    cnpj: '23.456.789/0001-12',
    cnpjStatus: 'Inapto / Baixado ⚠',
    dateTime: '02/12/2026 às 18:05',
    amount: 320.0,
    paymentMethod: 'PIX Chave Aleatória',
    paymentBadge: 'CNPJ INAPTO',
    paymentBadgeType: 'orange',
    status: 'pending',
    alertBanner: 'Alerta Forense: CNPJ do fornecedor consta como INAPTO/BAIXADO na Receita Federal!',
    items: [
      { name: 'Instalação Quadro Distribuição', price: 320.0, alert: true },
    ],
    xray: [
      { type: 'warn', title: 'CNPJ Irregular na Receita', desc: 'CNPJ 23.456.789/0001-12 consta como baixado.' },
      { type: 'tip', title: 'Recomendação IA', desc: 'Solicitar NF-e válida ou recibo RPA antes de aprovar reembolso.' },
    ],
  },
];

export const DEFAULT_ALERTS = [
  {
    id: 'alert-pix',
    category: 'pix',
    severity: 'danger',
    icon: 'fas fa-exclamation-triangle',
    title: 'PIX Agendado (Não Liquidado) • R$ 420,00',
    subtitle: 'Prestador: Elétrica Silva • Obra Apto 102 • Agendado p/ 07/12',
    boxIcon: 'fas fa-search',
    boxLabel: 'Alerta Forense:',
    boxText: 'Comprovante de agendamento, não foi pago de fato. Risco de cancelamento.',
    redBox: true,
    amount: 420,
    primaryActionLabel: 'Cobrar PIX Definitivo (IA)',
    primaryActionIcon: 'fas fa-comments',
    secondaryActionLabel: 'Rejeitar',
    secondaryActionIcon: 'fas fa-times',
    assistentePreset: {
      template: 't3',
      customDraft:
        'Olá Elétrica Silva, identificamos que o comprovante enviado (R$ 420,00 - Obra Apto 102) é um AGENDAMENTO de PIX para 07/12. Por favor, encaminhe o comprovante definitivo após a liquidação bancária para concluirmos a auditoria.',
    },
  },
  {
    id: 'alert-dup',
    category: 'duplicado',
    severity: 'warning',
    icon: 'fas fa-copy',
    title: 'Possível Duplicidade • R$ 185,00',
    subtitle: 'Depósito Central • Nota enviada 2x (03/12 e 05/12)',
    boxIcon: 'fas fa-file-invoice',
    boxLabel: '99% Idênticas:',
    boxText: 'Mesmo valor, data e itens (Cimento CP-II)',
    redBox: false,
    amount: 185,
    primaryActionLabel: 'Mesclar / Excluir Cópia',
    primaryActionIcon: 'fas fa-trash',
    secondaryActionLabel: 'Manter Ambas',
    secondaryActionIcon: 'fas fa-check',
    assistentePreset: null,
  },
  {
    id: 'alert-cnpj',
    category: 'cnpj',
    severity: 'warning',
    icon: 'fas fa-exclamation-triangle',
    title: 'CNPJ Inapto & CNAE Divergente • R$ 320,00',
    subtitle: 'Souza Elétrica • CNPJ 23.456.789/0001-12 baixado na Receita Federal',
    boxIcon: 'fas fa-ban',
    boxLabel: 'Irregular:',
    boxText: 'CNPJ inativo/baixado. Prestador irregular fiscalmente.',
    redBox: true,
    amount: 320,
    primaryActionLabel: 'Solicitar Nota Válida',
    primaryActionIcon: 'fas fa-envelope',
    secondaryActionLabel: 'Bloquear Fornecedor',
    secondaryActionIcon: 'fas fa-lock',
    assistentePreset: {
      template: 't3',
      customDraft:
        'Olá Souza Elétrica, identificamos na auditoria do recibo de R$ 320,00 que o CNPJ 23.456.789/0001-12 consta como inapto/baixado na Receita Federal. Solicitamos o envio de NF-e válida para liberação do pagamento.',
    },
  },
  {
    id: 'alert-sobrepreco',
    category: 'sobrepreco',
    severity: 'warning',
    icon: 'fas fa-lightbulb',
    title: 'Alerta de Sobrepreço • +12% (R$ 60,00)',
    subtitle: 'Depósito Central • Cabo Flexível 4mm 100m',
    boxIcon: 'fas fa-search',
    boxLabel: 'Auditoria Forense:',
    boxText: 'Pago R$ 540,00 vs. Média Regional R$ 480,00',
    redBox: false,
    amount: 60,
    primaryActionLabel: 'Negociar Desconto (IA)',
    primaryActionIcon: 'fas fa-comments',
    secondaryActionLabel: 'Aceitar Valor',
    secondaryActionIcon: 'fas fa-check',
    assistentePreset: {
      template: 't3',
      customDraft:
        'Olá equipe do Depósito Central, tudo bem? Na conferência da NF-e #8249 (Obra Apto 102), notamos que o Cabo Flexível 4mm 100m saiu a R$ 540,00, enquanto nossa referência regional é R$ 480,00. Conseguem aplicar um ajuste ou crédito de R$ 60,00 na próxima compra?',
    },
  },
];

export async function syncUserWithBackend(payload) {
  try {
    const response = await fetch('/api/user', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Erro ao salvar dados no servidor.');
    }

    localStorage.setItem('auditaobra_user', JSON.stringify(data.user));
    return data.user;
  } catch {
    const fallbackUser = {
      id: payload.id || null,
      name: payload.name || 'Mariana Silva',
      whatsapp: payload.whatsapp || '(11) 98765-4321',
      email: payload.email || '',
      pix_key: payload.pix_key || '',
      offlineMode: true,
    };
    localStorage.setItem('auditaobra_user', JSON.stringify(fallbackUser));
    return fallbackUser;
  }
}

export async function fetchProjects(userId) {
  const localSaved = getLocalProjects();
  if (!userId) return localSaved;
  try {
    const res = await fetch(`/api/projects?user_id=${encodeURIComponent(userId)}`);
    if (!res.ok) return localSaved;
    const data = await res.json();
    const dbList = (data.projects || []).map((p) => ({
      ...p,
      spent: Number(p.spent || 0),
      budget: Number(p.budget || 0),
      progress: 12,
      statusLabel: 'Ativo Neon ✓',
      statusType: 'ok',
      updatedAt: 'Sincronizado com PostgreSQL',
      members: 1,
      receiptCount: 0,
    }));
    return [...dbList, ...localSaved];
  } catch {
    return localSaved;
  }
}

export async function createProject(payload) {
  const localItem = {
    id: `local-${Date.now()}`,
    title: payload.title.trim(),
    client_name: (payload.client_name || '').trim(),
    spent: 0,
    budget: Number(payload.budget || 0),
    progress: 10,
    statusLabel: payload.user_id ? 'Ativo Neon ✓' : 'Ativo Local ✓',
    statusType: 'ok',
    updatedAt: 'Criado agora',
    members: 1,
    receiptCount: 0,
  };

  if (!payload.user_id) {
    saveLocalProject(localItem);
    return localItem;
  }

  try {
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erro ao criar obra.');
    return {
      ...data.project,
      spent: 0,
      budget: Number(data.project.budget || 0),
      progress: 10,
      statusLabel: 'Ativo Neon ✓',
      statusType: 'ok',
      updatedAt: 'Sincronizado com PostgreSQL',
      members: 1,
      receiptCount: 0,
    };
  } catch {
    saveLocalProject(localItem);
    return localItem;
  }
}

function getLocalProjects() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_PROJECTS_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveLocalProject(proj) {
  const prev = getLocalProjects();
  localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify([proj, ...prev]));
}

export async function fetchReceipts(userId) {
  if (!userId) return [];
  try {
    const res = await fetch(`/api/receipts?user_id=${encodeURIComponent(userId)}`);
    if (!res.ok) return [];
    const data = await res.json();
    return data.receipts || [];
  } catch {
    return [];
  }
}

export async function createReceipt(payload) {
  const res = await fetch('/api/receipts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erro ao registrar recibo.');
  return data.receipt;
}

export function getCachedUser() {
  try {
    return JSON.parse(localStorage.getItem('auditaobra_user') || 'null');
  } catch {
    return null;
  }
}

export function clearCachedUser() {
  localStorage.removeItem('auditaobra_user');
  localStorage.removeItem('auditaobra_session');
}

export function downloadTextFile(filename, content, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
