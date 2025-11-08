import axios from "axios";

// 🧭 URL de base de ton API Laravel
export const api = axios.create({
  baseURL: "http://localhost:8000/api", // 🔹 adapte si ton backend est sur un autre port
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// ✅ Intercepteur : ajouter automatiquement le token d'authentification
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ❌ Intercepteur : gérer les erreurs globales (ex : token expiré)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Si le token est expiré ou invalide → déconnexion automatique
      sessionStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
