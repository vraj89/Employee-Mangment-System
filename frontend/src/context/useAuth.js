import { useContext } from 'react';
import { AuthContext } from './AuthContext';

// Centralizes the guard used by every authenticated screen.
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
