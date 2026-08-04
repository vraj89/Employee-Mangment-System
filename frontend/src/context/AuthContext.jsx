import { createContext, useCallback, useMemo, useState } from 'react';
import { sessionStorage } from '../utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(sessionStorage.getToken);
  const [user, setUser] = useState(sessionStorage.getUser);

  const login = useCallback((session) => {
    sessionStorage.save(session);
    setToken(session.token);
    setUser(session.user);
  }, []);

  const logout = useCallback(() => {
    sessionStorage.clear();
    setToken('');
    setUser(null);
  }, []);

  const value = useMemo(() => ({ token, user, setUser, login, logout }), [token, user, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export { AuthContext };
