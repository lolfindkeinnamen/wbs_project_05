// FR009 - Authentication token persistence
// Store the token returned by Sign-In and retrieve it when the app starts or an
// authenticated request needs it. Signing out must remove the stored token.
//
// Dieses Modul ist die zentrale Stelle für alles rund um Authentifizierung:
//   - Token in localStorage speichern / lesen / löschen   (FR009)
//   - Registrierung und Login gegen die Events-API       (FR014, FR015)
//   - Auth-Header für geschützte Requests                (FR018)
//   - useAuth()-Hook, damit Navbar/Layouts auf Login/Logout reagieren (FR016)

import { useMemo, useSyncExternalStore } from "react";

// Für das Deployment (FR021) kann die API-Adresse über VITE_API_URL gesetzt werden.
const API_ORIGIN = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
export const API_BASE_URL = `${API_ORIGIN.replace(/\/$/, "")}/api`;

export const TOKEN_KEY = "authToken";
const AUTH_CHANGE_EVENT = "auth-change";

// ---------------------------------------------------------------------------
// Token-Speicherung (FR009)
// ---------------------------------------------------------------------------

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
  notifyAuthChange();
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
  notifyAuthChange();
}

function notifyAuthChange() {
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

// Liest die Nutzdaten ({ id, email, iat, exp }) aus dem JWT, ohne ihn zu prüfen.
// Die eigentliche Prüfung macht der Server – hier geht es nur um die Anzeige
// und darum, abgelaufene Tokens im Frontend als "abgemeldet" zu behandeln.
export function decodeToken(token) {
  if (!token) return null;
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(
      atob(base64)
        .split("")
        .map((char) => `%${char.charCodeAt(0).toString(16).padStart(2, "0")}`)
        .join(""),
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function isTokenValid(token) {
  const payload = decodeToken(token);
  if (!payload) return false;
  if (typeof payload.exp !== "number") return true;
  return payload.exp * 1000 > Date.now();
}

export function isAuthenticated() {
  return isTokenValid(getToken());
}

// ---------------------------------------------------------------------------
// React-Anbindung
// ---------------------------------------------------------------------------

// Reagiert auf Login/Logout in diesem Tab (eigenes Event) und in anderen Tabs
// (storage-Event des Browsers).
export function subscribeToAuth(callback) {
  const onStorage = (event) => {
    if (event.key === null || event.key === TOKEN_KEY) callback();
  };
  window.addEventListener(AUTH_CHANGE_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(AUTH_CHANGE_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

/**
 * Aktueller Anmeldestatus für Komponenten.
 * @returns {{ token: string | null, user: { id: number, email: string } | null, isAuthenticated: boolean }}
 */
export function useAuth() {
  const token = useSyncExternalStore(subscribeToAuth, getToken, () => null);

  return useMemo(() => {
    const valid = isTokenValid(token);
    const payload = valid ? decodeToken(token) : null;
    return {
      token: valid ? token : null,
      user: payload ? { id: payload.id, email: payload.email } : null,
      isAuthenticated: valid,
    };
  }, [token]);
}

// ---------------------------------------------------------------------------
// API-Requests
// ---------------------------------------------------------------------------

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

// FR018 - Header für alle Requests, die eine Anmeldung brauchen.
export function getAuthHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

const STATUS_MESSAGES = {
  401: "Du bist nicht angemeldet.",
  403: "Keine Berechtigung.",
  404: "Nicht gefunden.",
  429: "Zu viele Anfragen. Bitte warte kurz und versuche es erneut.",
  500: "Serverfehler. Bitte versuche es später erneut.",
  503: "Der Server ist gerade nicht verfügbar. Bitte versuche es erneut.",
};

/**
 * Kleiner fetch-Wrapper für die Events-API.
 * Kann auch von den anderen Seiten genutzt werden, z. B.:
 *   apiRequest("/events", { method: "POST", body: event, auth: true })
 */
export async function apiRequest(path, { method = "GET", body, auth = false, headers, signal } = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      signal,
      headers: {
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...(auth && getAuthHeaders()),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new ApiError("Der Server ist nicht erreichbar. Läuft die API?", 0);
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      (typeof data?.error === "string" && data.error) ||
      STATUS_MESSAGES[response.status] ||
      `Unerwarteter Fehler (${response.status}).`;
    throw new ApiError(message, response.status);
  }

  return data;
}

// ---------------------------------------------------------------------------
// Registrierung, Login, Logout
// ---------------------------------------------------------------------------

// FR014 - POST /api/users  { email, password }
export async function signUp({ email, password }) {
  try {
    return await apiRequest("/users", { method: "POST", body: { email, password } });
  } catch (error) {
    if (error.status === 409) {
      throw new ApiError("Diese E-Mail-Adresse ist bereits registriert.", 409);
    }
    if (error.status === 400) {
      // Joi-Meldungen der API, z. B. 'ValidationError: "email" must be a valid email'
      const message = error.message.includes('"email"')
        ? "Bitte gib eine gültige E-Mail-Adresse ein."
        : error.message.includes('"password"')
          ? "Das Passwort muss zwischen 8 und 50 Zeichen lang sein."
          : "Bitte überprüfe deine Eingaben.";
      throw new ApiError(message, 400);
    }
    throw error;
  }
}

// FR015 - POST /api/auth/login  { email, password }  ->  { user, token }
export async function signIn({ email, password }) {
  let data;
  try {
    data = await apiRequest("/auth/login", { method: "POST", body: { email, password } });
  } catch (error) {
    if (error.status === 400 || error.status === 403) {
      throw new ApiError("E-Mail oder Passwort ist falsch.", error.status);
    }
    throw error;
  }

  if (!data?.token) {
    throw new ApiError("Der Server hat keinen Token zurückgegeben.", 500);
  }

  setToken(data.token);
  return data.user;
}

// FR029 - Logout: Token entfernen. Geschützte Seiten leiten danach automatisch
// zur Anmeldung weiter, weil ProtectedLayout auf useAuth() reagiert.
export function signOut() {
  removeToken();
}

// GET /api/auth/profile - vollständiges Profil des angemeldeten Nutzers (z. B. für FR024).
export function getProfile({ signal } = {}) {
  return apiRequest("/auth/profile", { auth: true, signal });
}
