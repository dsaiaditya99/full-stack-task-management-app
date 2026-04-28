import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getCurrentUser, login as loginRequest, signup as signupRequest } from '../api/auth.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('taskflow_token'));
  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(Boolean(token));

  useEffect(() => {
    const loadUser = async () => {
      if (!token) {
        setBooting(false);
        return;
      }

      try {
        setUser(await getCurrentUser());
      } catch {
        localStorage.removeItem('taskflow_token');
        setToken(null);
      } finally {
        setBooting(false);
      }
    };

    loadUser();
  }, [token]);

  const persistSession = ({ token: nextToken, user: nextUser }) => {
    localStorage.setItem('taskflow_token', nextToken);
    setToken(nextToken);
    setUser(nextUser);
  };

  const login = useCallback(async (payload) => {
    const session = await loginRequest(payload);
    persistSession(session);
  }, []);

  const signup = useCallback(async (payload) => {
    const session = await signupRequest(payload);
    persistSession(session);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('taskflow_token');
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ booting, login, logout, signup, token, user }),
    [booting, login, logout, signup, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
