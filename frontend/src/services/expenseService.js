async function request(url, options) {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}
const body = (b) => JSON.stringify(b);

export const expenseService = {
  getAll: () => request('/api/expenses'),
  getOne: (id) => request(`/api/expenses/${id}`),
  getSummary: () => request('/api/expenses/summary'),
  create: (e) => request('/api/expenses', { method: 'POST', body: body(e) }),
  update: (id, e) => request(`/api/expenses/${id}`, { method: 'PUT', body: body(e) }),
  remove: (id) => request(`/api/expenses/${id}`, { method: 'DELETE' }),
  getCategories: () => request('/api/categories'),
  createCategory: (name) => request('/api/categories', { method: 'POST', body: body({ name }) }),
  updateCategory: (id, name) => request(`/api/categories/${id}`, { method: 'PUT', body: body({ name }) }),
  removeCategory: (id, reassignTo) =>
    request(`/api/categories/${id}${reassignTo ? `?reassignTo=${encodeURIComponent(reassignTo)}` : ''}`, { method: 'DELETE' }),
};
