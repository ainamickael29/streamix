import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
});

/**
 * Injecte automatiquement le JWT (si présent) dans chaque requête sortante.
 * On lit le token depuis une variable en mémoire tenue par AuthContext,
 * via ce petit registre, plutôt que de relire localStorage à chaque appel.
 */
let currentToken = null;

export function setAuthToken(token) {
  currentToken = token;
}

api.interceptors.request.use((config) => {
  if (currentToken) {
    config.headers.Authorization = `Bearer ${currentToken}`;
  }
  return config;
});

// Si le token est expiré/invalide, le backend renvoie 401 : on nettoie côté client.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      setAuthToken(null);
    }
    return Promise.reject(error);
  }
);

export default api;
