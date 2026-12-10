export type CertificateType = {
  id: number;
  nameMarathi: string;
  nameEnglish: string;
  description: string | null;
  active: boolean;
  createdAt: string | null;
};

export type CertificateTypeRequest = {
  nameMarathi: string;
  nameEnglish: string;
  description?: string;
};

export type CertificateForwardRequest = {
  applicantName: string;
  mobileNumber: string;
  email: string | null;
  certificateTypeId: number;
  dateOfBirth: string | null;
  details: string;
  toiletAvailable: boolean | null;
};

export type CertificateForwardResponse = {
  message: string;
  emailStatus: string;
  whatsappStatus: string;
};

export type LoginRequest = {
  mobileNumber: string;
  password: string;
};

export type LoginResponse = {
  token: string;
  tokenType: string;
  userId: number;
  fullName: string;
  mobileNumber: string;
  email: string | null;
  role: string;
};

export type RegisterGramSevakRequest = {
  fullName: string;
  mobileNumber: string;
  email?: string;
  password: string;
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "";

async function apiRequest<T>(path: string, options: RequestInit = {}, token?: string): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const errorBody: unknown = await response.json();
      if (typeof errorBody === "object" && errorBody !== null && "message" in errorBody && typeof errorBody.message === "string") {
        message = errorBody.message;
      } else if (typeof errorBody === "object" && errorBody !== null && "error" in errorBody && typeof errorBody.error === "string") {
        message = errorBody.error;
      }
    } catch {
      // Keep the status-based message when the server returns no JSON error body.
    }
    throw new Error(message);
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export async function getActiveCertificateTypes(signal?: AbortSignal): Promise<CertificateType[]> {
  const certificateTypes: unknown = await apiRequest<unknown>("/api/v1/certificate-types", { signal });
  if (!Array.isArray(certificateTypes)) {
    throw new Error("Certificate types response is not a list");
  }

  return certificateTypes.filter((certificateType): certificateType is CertificateType =>
    typeof certificateType === "object"
    && certificateType !== null
    && "active" in certificateType
    && certificateType.active === true
    && "nameMarathi" in certificateType
    && typeof certificateType.nameMarathi === "string"
    && "nameEnglish" in certificateType
    && typeof certificateType.nameEnglish === "string"
    && "id" in certificateType
    && typeof certificateType.id === "number"
    && "createdAt" in certificateType
    && (typeof certificateType.createdAt === "string" || certificateType.createdAt === null)
  );
}

export function forwardCertificateRequest(request: CertificateForwardRequest): Promise<CertificateForwardResponse> {
  return apiRequest<CertificateForwardResponse>("/api/v1/certificate-requests/forward", {
    method: "POST",
    body: JSON.stringify(request),
  });
}

export function getCertificateTypeById(id: number, token: string): Promise<CertificateType> {
  return apiRequest<CertificateType>(`/api/v1/certificate-types/${id}`, {}, token);
}

export function createCertificateType(request: CertificateTypeRequest, token: string): Promise<CertificateType> {
  return apiRequest<CertificateType>("/api/v1/certificate-types", { method: "POST", body: JSON.stringify(request) }, token);
}

export function updateCertificateType(id: number, request: CertificateTypeRequest, token: string): Promise<CertificateType> {
  return apiRequest<CertificateType>(`/api/v1/certificate-types/${id}`, { method: "PUT", body: JSON.stringify(request) }, token);
}

export function updateCertificateTypeStatus(id: number, active: boolean, token: string): Promise<CertificateType> {
  return apiRequest<CertificateType>(`/api/v1/certificate-types/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ active }),
  }, token);
}

export function login(request: LoginRequest): Promise<LoginResponse> {
  return apiRequest<LoginResponse>("/api/v1/auth/login", { method: "POST", body: JSON.stringify(request) });
}

export function registerGramSevak(request: RegisterGramSevakRequest, token: string): Promise<{ message: string }> {
  return apiRequest<{ message: string }>("/api/v1/auth/register", { method: "POST", body: JSON.stringify(request) }, token);
}
