import { useAuth } from './context/useAuth';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import './styles/app.css';

function App() {
  const { user } = useAuth();
  return <div className="app-shell"><main className="app-card"><header className="hero"><div><p className="eyebrow">React • Node.js • Express • MongoDB • JWT</p><h1>Employee Management System</h1><p className="subtitle">Role-based task tracking for teams.</p></div>{user && <div className="user-pill"><span>{user.name}</span><strong>{user.role}</strong></div>}</header>{user ? <DashboardPage /> : <AuthPage />}</main></div>;
}

export default App;
