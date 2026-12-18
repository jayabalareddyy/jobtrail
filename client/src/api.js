async function request(path = '', options = {}) {
  const res = await fetch(`/api/applications${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok || data === null) throw new Error(data?.error ?? 'Cannot reach the server');
  return data;
}

export const listApplications = () => request();
export const createApplication = (body) => request('', { method: 'POST', body: JSON.stringify(body) });
export const updateApplication = (id, body) => request(`/${id}`, { method: 'PATCH', body: JSON.stringify(body) });
export const deleteApplication = (id) => request(`/${id}`, { method: 'DELETE' });
