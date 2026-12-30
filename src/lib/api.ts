export const API_URL = import.meta.env.DEV
  ? "http://localhost:4001"
  : ((import.meta.env.VITE_API_URL as string | undefined) ?? "http://localhost:4001");

const TOKEN_KEY = "portfolio-admin-token";

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function getToken() {
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token: string) {
  window.localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  try {
    window.localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Storage may be disabled; there is nothing to clear.
  }
}

const SESSION_REFRESH_MS = 5 * 1000;

let refreshInFlight: Promise<void> | null = null;

async function refreshSession() {
  const currentToken = getToken();
  if (!currentToken) return;
  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = apiRequest<{ token: string }>("/api/auth/refresh", {
    method: "POST",
    auth: true,
  })
    .then(({ token }) => {
      // Do not replace a token after logout or a subsequent login.
      if (getToken() === currentToken) setToken(token);
    })
    .catch((error: unknown) => {
      if (!(error instanceof ApiError && error.status === 401)) {
        console.error("Échec du renouvellement de la session", error);
      }
    })
    .finally(() => {
      refreshInFlight = null;
    });

  return refreshInFlight;
}

export function startSessionRefresh() {
  const onVisible = () => {
    if (!document.hidden) void refreshSession();
  };
  const onOnline = () => void refreshSession();
  void refreshSession();
  const timer = window.setInterval(() => void refreshSession(), SESSION_REFRESH_MS);
  document.addEventListener("visibilitychange", onVisible);
  window.addEventListener("online", onOnline);

  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", onVisible);
    window.removeEventListener("online", onOnline);
  };
}

export function assetUrl(path: string | null | undefined) {
  return path ? `${API_URL}${path}` : null;
}

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  formData?: FormData;
  auth?: boolean;
};

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers = new Headers();
  if (options.body !== undefined) headers.set("Content-Type", "application/json");
  if (options.auth) {
    const token = getToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    method: options.method ?? "GET",
    headers,
    body:
      options.formData ?? (options.body !== undefined ? JSON.stringify(options.body) : undefined),
  });

  if (response.status === 204) return undefined as T;

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (options.auth && response.status === 401) {
      clearToken();
      window.location.href = "/admin/login";
    }
    throw new ApiError(response.status, data?.message ?? "Une erreur est survenue");
  }

  return data as T;
}
