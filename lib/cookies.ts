/**
 * lib/cookies.ts
 * Accès aux cookies / localStorage du back-office Cochons d'Afrik.
 * Opérations côté client uniquement.
 */

const KEYS = {
  TOKEN:     "ca_token",
  USER:      "ca_user",
  ROLE:      "ca_role",
} as const;

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function getCookie(name: string): string | null {
  if (!isBrowser()) return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function setCookie(name: string, value: string, days = 7): void {
  if (!isBrowser()) return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Strict`;
}

function deleteCookie(name: string): void {
  if (!isBrowser()) return;
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

export const cookieFunctions = {
  getToken: (): string | null => getCookie(KEYS.TOKEN),

  setToken: (token: string): void => setCookie(KEYS.TOKEN, token),

  getUser: (): { first_name?: string; last_name?: string } | null => {
    const raw = getCookie(KEYS.USER);
    if (!raw) return null;
    try { return JSON.parse(raw); } catch { return null; }
  },

  setUser: (user: object): void => setCookie(KEYS.USER, JSON.stringify(user)),

  getUserRole: (): string => getCookie(KEYS.ROLE) ?? "ADMIN",

  setRole: (role: string): void => setCookie(KEYS.ROLE, role),

  isAuthenticated: (): boolean => !!getCookie(KEYS.TOKEN),

  clearAll: (): void => {
    deleteCookie(KEYS.TOKEN);
    deleteCookie(KEYS.USER);
    deleteCookie(KEYS.ROLE);
    if (isBrowser()) {
      localStorage.removeItem("profile_picture_url");
      localStorage.removeItem("first_name");
      localStorage.removeItem("last_name");
    }
  },
};
