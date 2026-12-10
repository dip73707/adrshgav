export type ManagedUser = {
  id: number;
  fullName: string;
  mobileNumber: string;
  email: string | null;
  role: string;
  active: boolean;
};

export type CreateGramSevakRequest = {
  fullName: string;
  mobileNumber: string;
  email?: string;
  password: string;
};

export type UpdateManagedUserRequest = {
  fullName: string;
  mobileNumber: string;
  email: string | null;
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "";
const usersPath = "/api/v1/admin/users";

async function userApiRequest<T>(path: string, token: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body: unknown = await response.json();
      if (typeof body === "object" && body !== null && "message" in body && typeof body.message === "string") {
        message = body.message;
      } else if (typeof body === "object" && body !== null && "error" in body && typeof body.error === "string") {
        message = body.error;
      }
    } catch {
      // Retain the HTTP status message if the response isn't JSON.
    }
    throw new Error(message);
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export function getAllUsers(token: string, signal?: AbortSignal): Promise<ManagedUser[]> {
  return userApiRequest<ManagedUser[]>(usersPath, token, { signal });
}

export function getUserById(id: number, token: string): Promise<ManagedUser> {
  return userApiRequest<ManagedUser>(`${usersPath}/${id}`, token);
}

export function createGramSevak(request: CreateGramSevakRequest, token: string): Promise<ManagedUser> {
  return userApiRequest<ManagedUser>(usersPath, token, {
    method: "POST",
    body: JSON.stringify(request),
  });
}

export function updateUser(id: number, request: UpdateManagedUserRequest, token: string): Promise<ManagedUser> {
  return userApiRequest<ManagedUser>(`${usersPath}/${id}`, token, {
    method: "PUT",
    body: JSON.stringify(request),
  });
}

export function updateUserStatus(id: number, active: boolean, token: string): Promise<ManagedUser> {
  return userApiRequest<ManagedUser>(`${usersPath}/${id}/status`, token, {
    method: "PATCH",
    body: JSON.stringify({ active }),
  });
}
