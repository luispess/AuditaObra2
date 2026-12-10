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
  } catch (err) {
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
  if (!userId) return [];
  try {
    const res = await fetch(`/api/projects?user_id=${encodeURIComponent(userId)}`);
    if (!res.ok) return [];
    const data = await res.json();
    return data.projects || [];
  } catch {
    return [];
  }
}

export async function createProject(payload) {
  const res = await fetch('/api/projects', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erro ao criar obra.');
  return data.project;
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

export async function updateReceiptStatus(payload) {
  const res = await fetch('/api/receipts', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erro ao atualizar status do recibo.');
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
