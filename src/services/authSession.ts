import type { LoginResponse } from "./certificateTypeApi";

export type AppRole = "ADMIN" | "GRAM_SEVAK";
export type AuthSession = Pick<LoginResponse, "token" | "tokenType" | "userId" | "fullName" | "mobileNumber" | "email" | "role">;

const authSessionStorageKey = "egramsuvidha.auth-session";

export function getAuthSession(): AuthSession | null {
  try {
    const rawSession = sessionStorage.getItem(authSessionStorageKey);
    if (!rawSession) return null;
    const session = JSON.parse(rawSession) as AuthSession;
    if (!session.token || (session.role !== "ADMIN" && session.role !== "GRAM_SEVAK")) return null;
    return session;
  } catch {
    return null;
  }
}

export function saveAuthSession(response: LoginResponse): AuthSession {
  const session: AuthSession = { ...response };
  sessionStorage.setItem(authSessionStorageKey, JSON.stringify(session));
  return session;
}

export function clearAuthSession(): void {
  sessionStorage.removeItem(authSessionStorageKey);
}
