import axios from 'axios';

export const TOKEN_KEY = 'steakz_token';

// VITE_API_URL points at the backend (local: .env.local; production: Vercel env var).
export const api = axios.create({ baseURL: `${import.meta.env.VITE_API_URL ?? ''}/api/v1` });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      if (!window.location.pathname.startsWith('/login') && !window.location.pathname.startsWith('/')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);

/** Extract a human-readable message from an API error. */
export function apiError(e: unknown): string {
  if (axios.isAxiosError(e)) {
    return (e.response?.data as { error?: string } | undefined)?.error ?? e.message;
  }
  return 'Something went wrong';
}

/** Unwrap the standard { success, data } envelope. */
export async function getData<T>(url: string): Promise<T> {
  const res = await api.get<{ data: T }>(url);
  return res.data.data;
}
