export async function syncUserWithBackend(payload) {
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
}
