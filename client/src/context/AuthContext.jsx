import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from '../api/axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const ensureCsrf = useCallback(async () => {
    try {
      await api.get('/auth/csrf');
    } catch {
      // Handled when API request runs
    }
  }, []);

  const checkSession = useCallback(async () => {
    try {
      await ensureCsrf();
      const { data } = await api.get('/auth/me');
      setUser(data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [ensureCsrf]);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const register = async (payload) => {
    await ensureCsrf();
    const { data } = await api.post('/auth/register', payload);
    setUser(data.user);
    return data.user;
  };

  const login = async (payload) => {
    await ensureCsrf();
    const { data } = await api.post('/auth/login', payload);
    setUser(data.user);
    return data.user;
  };

  const logout = async () => {
    await ensureCsrf();
    await api.post('/auth/logout');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, checkSession }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
