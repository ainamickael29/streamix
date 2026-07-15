import { createContext, useContext, useEffect, useState } from "react";
import { setAuthToken } from "../services/api";
import { loginUser, registerUser } from "../services/authService";

const AuthContext = createContext(null);

const STORAGE_KEY = "streamix_auth";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [initializing, setInitializing] = useState(true);

  // Au premier chargement, on récupère la session sauvegardée localement
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const { user: savedUser, token: savedToken } = JSON.parse(saved);
        setUser(savedUser);
        setToken(savedToken);
        setAuthToken(savedToken);
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setInitializing(false);
  }, []);

  function persistSession(nextUser, nextToken) {
    setUser(nextUser);
    setToken(nextToken);
    setAuthToken(nextToken);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: nextUser, token: nextToken }));
  }

  async function login(credentials) {
    const data = await loginUser(credentials);
    persistSession(data.user, data.token);
    return data.user;
  }

  async function register(payload) {
    const data = await registerUser(payload);
    persistSession(data.user, data.token);
    return data.user;
  }

  function logout() {
    setUser(null);
    setToken(null);
    setAuthToken(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  const value = {
    user,
    token,
    isAuthenticated: Boolean(token),
    initializing,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth doit être utilisé à l'intérieur de <AuthProvider>");
  return ctx;
}
