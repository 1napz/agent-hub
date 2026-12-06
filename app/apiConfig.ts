/**
 * Centralized API configuration.
 */
export const apiConfig = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080",
  timeout: Number(process.env.API_TIMEOUT) || 30000,
  retries: Number(process.env.API_RETRIES) || 3,
  headers: {
    "Content-Type": "application/json",
  },
};

/**
 * Create a configured axios instance.
 */
import axios from "axios";

export const apiClient = axios.create({
  baseURL: apiConfig.baseUrl,
  timeout: apiConfig.timeout,
  headers: apiConfig.headers,
});

/**
 * Request interceptor for adding auth tokens.
 */
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * Response interceptor for error handling.
 */
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      localStorage.removeItem("authToken");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
