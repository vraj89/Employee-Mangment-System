const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// A single request helper makes every API call use the same base URL and error format.
export async function apiRequest(endpoint, { token, ...options } = {}) {
  const headers = { ...(options.headers || {}) };

  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) throw new Error(data.message || 'Request failed. Please try again.');
  return data;
}
