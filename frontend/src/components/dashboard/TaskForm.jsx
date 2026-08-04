import { useState } from 'react';

export function TaskForm({ employees, onSubmit, loading }) {
  const [form, setForm] = useState({ title: '', description: '', assignedTo: '', status: 'pending' });
  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    const wasCreated = await onSubmit(form);
    if (wasCreated) setForm({ title: '', description: '', assignedTo: '', status: 'pending' });
  };
  return <div className="card"><h3>Assign a task</h3><form onSubmit={submit} className="form-stack">
    <input placeholder="Task title" value={form.title} onChange={update('title')} required />
    <textarea placeholder="Task details (optional)" value={form.description} onChange={update('description')} rows="3" />
    <select value={form.assignedTo} onChange={update('assignedTo')} required><option value="">Select employee</option>{employees.map((employee) => <option key={employee._id} value={employee._id}>{employee.name} ({employee.email})</option>)}</select>
    <select value={form.status} onChange={update('status')}><option value="pending">Pending</option><option value="in progress">In progress</option><option value="completed">Completed</option></select>
    <button className="primary-btn" disabled={loading}>{loading ? 'Saving...' : 'Assign task'}</button>
  </form></div>;
}
