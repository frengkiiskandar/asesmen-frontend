const API_URL = import.meta.env.VITE_BASE_URL;

// credentials: "include" membuat browser ikut mengirim httpOnly cookie
export function apiFetch(path, options = {}) {
  return fetch(`${API_URL}${path}`, { ...options, credentials: "include" });
}
