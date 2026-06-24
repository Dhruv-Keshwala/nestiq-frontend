/**
 * NESTIQ — API Client
 *
 * Thin wrapper around fetch() so every component calls the backend
 * the same way: same base URL, same JSON handling, same error shape.
 *
 * Change VITE_API_BASE_URL in .env if your backend runs somewhere
 * other than http://localhost:4000.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

class ApiError extends Error {
  constructor(message, status, errors) {
    super(message);
    this.status = status;
    this.errors = errors || null;
  }
}

async function request(path, { method = "GET", body, token } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(
      `Could not reach the server at ${API_BASE_URL}. Make sure the backend is running.`,
      0
    );
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok || !data.success) {
    throw new ApiError(data.message || "Something went wrong.", res.status, data.errors);
  }

  return data.data;
}

export const api = {
  register: (payload) => request("/api/auth/register", { method: "POST", body: payload }),
  login: (payload) => request("/api/auth/login", { method: "POST", body: payload }),
  me: (token) => request("/api/auth/me", { token }),
  logout: (token) => request("/api/auth/logout", { method: "POST", token }),
  checkEmail: (email) => request(`/api/auth/check-email?email=${encodeURIComponent(email)}`),
};

export { ApiError, API_BASE_URL };
