import { useState } from 'react';
import { apiRequest } from '../../api/client';
import { useAuth } from '../../context/useAuth';

export function AuthForm({ onMessage }) {
  const { login } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    onMessage('');
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload = mode === 'login'
        ? { email: form.email, password: form.password }
        : form;
      const data = await apiRequest(endpoint, { method: 'POST', body: JSON.stringify(payload) });
      login(data);
      onMessage(data.message);
    } catch (error) {
      onMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return <div className="card auth-card">
    <div className="tabs">
      <button className={mode === 'login' ? 'tab active' : 'tab'} onClick={() => setMode('login')}>Login</button>
      <button className={mode === 'register' ? 'tab active' : 'tab'} onClick={() => setMode('register')}>Register</button>
    </div>
    <form onSubmit={submit} className="form-stack">
      {mode === 'register' && <input aria-label="Full name" placeholder="Full name" value={form.name} onChange={update('name')} required />}
      <input aria-label="Email address" type="email" placeholder="Email address" value={form.email} onChange={update('email')} required />
      <input aria-label="Password" type="password" minLength="6" placeholder="Password (minimum 6 characters)" value={form.password} onChange={update('password')} required />
      <button className="primary-btn" type="submit" disabled={loading}>{loading ? 'Working...' : mode === 'login' ? 'Login' : 'Create employee account'}</button>
    </form>
  </div>;
}
