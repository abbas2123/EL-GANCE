import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unexpected error occurred.";

    return Promise.reject(new Error(message));
  },
);

export const publicApi = {
  get: <T = unknown>(url: string, config = {}) => apiClient.get<T>(url, config),
  post: <T = unknown>(url: string, data?: unknown, config = {}) =>
    apiClient.post<T>(url, data, config),
  put: <T = unknown>(url: string, data?: unknown, config = {}) =>
    apiClient.put<T>(url, data, config),
  patch: <T = unknown>(url: string, data?: unknown, config = {}) =>
    apiClient.patch<T>(url, data, config),
  delete: <T = unknown>(url: string, config = {}) =>
    apiClient.delete<T>(url, config),
};
