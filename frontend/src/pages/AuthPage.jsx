import { useState } from 'react';
import { AuthForm } from '../components/auth/AuthForm';
import { Alert } from '../components/common/Alert';

export function AuthPage() {
  const [message, setMessage] = useState('');
  return <section className="grid">
    <AuthForm onMessage={setMessage} />
    <div className="card info-card"><h3>Manage work with clarity</h3><p>Sign in to see the tasks relevant to your role.</p><ul><li>Admins can assign, update, and remove tasks.</li><li>Employees can update the status of their own work.</li><li>Your session is protected by the backend JWT API.</li></ul>{message && <Alert message={message} />}</div>
  </section>;
}
