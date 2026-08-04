import { useState } from 'react';
import { apiRequest } from '../api/client';
import { Alert } from '../components/common/Alert';
import { TaskForm } from '../components/dashboard/TaskForm';
import { TaskList } from '../components/dashboard/TaskList';
import { TeamMembers } from '../components/dashboard/TeamMembers';
import { useAuth } from '../context/useAuth';
import { useDashboard } from '../hooks/useDashboard';

export function DashboardPage() {
  const { token, logout } = useAuth();
  const { user, tasks, employees, loading, error, refresh, setTasks, setError } = useDashboard();
  const [actionLoading, setActionLoading] = useState(false);
  const isAdmin = user?.role === 'admin';

  const runAction = async (request, successMessage) => {
    setActionLoading(true); setError('');
    try { await request(); setError(successMessage); return true; }
    catch (requestError) { setError(requestError.message); return false; }
    finally { setActionLoading(false); }
  };
  const createTask = (task) => runAction(async () => { await apiRequest('/api/tasks', { token, method: 'POST', body: JSON.stringify(task) }); await refresh(); }, 'Task assigned successfully.');
  const updateStatus = (id, status) => runAction(async () => { const data = await apiRequest(`/api/tasks/${id}`, { token, method: 'PUT', body: JSON.stringify({ status }) }); setTasks((current) => current.map((task) => task._id === id ? data.task : task)); }, 'Task updated.');
  const deleteTask = (id) => runAction(async () => { await apiRequest(`/api/tasks/${id}`, { token, method: 'DELETE' }); setTasks((current) => current.filter((task) => task._id !== id)); }, 'Task removed.');

  return <section className="dashboard">
    <div className="section-header"><div><h2>{isAdmin ? 'Admin dashboard' : 'My tasks'}</h2><p>Welcome back, {user?.name}.</p></div><button className="ghost-btn" onClick={logout}>Logout</button></div>
    <Alert message={error} type={error.includes('successfully') || error === 'Task updated.' || error === 'Task removed.' ? 'success' : 'info'} />
    {loading ? <div className="card">Loading your workspace...</div> : <>{isAdmin && <div className="grid"><TaskForm employees={employees} onSubmit={createTask} loading={actionLoading} /><TeamMembers employees={employees} /></div>}<div className="card"><h3>{isAdmin ? 'All tasks' : 'Your assigned tasks'}</h3><TaskList tasks={tasks} isAdmin={isAdmin} onStatusChange={updateStatus} onDelete={deleteTask} loading={actionLoading} /></div></>}
  </section>;
}
