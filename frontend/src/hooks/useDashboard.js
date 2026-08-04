import { useCallback, useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/useAuth';

// Loads data appropriate to the signed-in user's role.
export function useDashboard() {
  const { token, user, setUser, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(Boolean(token));
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError('');
    try {
      const me = await apiRequest('/api/users/me', { token });
      setUser(me.user);
      const taskData = await apiRequest('/api/tasks', { token });
      setTasks(taskData.tasks || []);
      if (me.user.role === 'admin') {
        const userData = await apiRequest('/api/users', { token });
        setEmployees(userData.users.filter((member) => member.role === 'employee'));
      } else {
        setEmployees([]);
      }
    } catch (requestError) {
      setError(requestError.message);
      logout();
    } finally {
      setLoading(false);
    }
  }, [token, setUser, logout]);

  useEffect(() => {
    const requestId = window.setTimeout(() => { void refresh(); }, 0);
    return () => window.clearTimeout(requestId);
  }, [refresh]);
  return { user, tasks, employees, loading, error, refresh, setTasks, setError };
}
