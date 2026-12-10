export type DevelopmentWorkStatus = "PLANNED" | "APPROVED" | "IN_PROGRESS" | "COMPLETED" | "ON_HOLD" | "CANCELLED";

export type DevelopmentWork = {
  id: number;
  villageId: number;
  villageName: string | null;
  workName: string;
  workCategory: string;
  description: string | null;
  estimatedBudget: number | string;
  contractorName: string | null;
  workOrderNumber: string | null;
  startDate: string | null;
  expectedEndDate: string | null;
  completionPercentage: number | string;
  workStatus: DevelopmentWorkStatus;
  active: boolean;
  createdAt?: string | null;
  updatedAt?: string | null;
};

export type DevelopmentWorkRequest = {
  villageId: number;
  workName: string;
  workCategory: string;
  description: string | null;
  estimatedBudget: number;
  contractorName: string | null;
  workOrderNumber: string | null;
  startDate: string | null;
  expectedEndDate: string | null;
  completionPercentage: number;
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "";
const worksPath = "/api/v1/development-works";

export class DevelopmentWorksApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "DevelopmentWorksApiError";
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}, token?: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      ...options,
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new DevelopmentWorksApiError("Backend जोडता आला नाही. Backend सुरू आहे का ते तपासा.", 0);
  }

  if (!response.ok) {
    const messages: Record<number, string> = {
      400: "कामाची माहिती तपासून पुन्हा प्रयत्न करा.",
      401: "लॉगिन सत्र संपले आहे. पुन्हा Gram Sevak म्हणून लॉगिन करा.",
      403: "या कामासाठी Gram Sevak परवानगी आवश्यक आहे.",
      404: "विकासकामाची नोंद सापडली नाही.",
      409: "ही नोंद आधीपासून अस्तित्वात आहे.",
      500: "Backend मध्ये त्रुटी आली. कृपया नंतर पुन्हा प्रयत्न करा.",
    };
    throw new DevelopmentWorksApiError(messages[response.status] ?? `विनंती पूर्ण झाली नाही (HTTP ${response.status}).`, response.status);
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

async function requestList(path: string, token?: string, signal?: AbortSignal): Promise<DevelopmentWork[]> {
  const payload: unknown = await request<unknown>(path, { signal }, token);
  if (!Array.isArray(payload)) throw new DevelopmentWorksApiError("Backend कडून विकासकामांची यादी मिळाली नाही.", 500);
  return payload as DevelopmentWork[];
}

export const getPublicDevelopmentWorks = (signal?: AbortSignal) => requestList(worksPath, undefined, signal);
export const getPublicDevelopmentWorkById = (id: number, signal?: AbortSignal) =>
  request<DevelopmentWork>(`${worksPath}/${id}`, { signal });
export const getPublicDevelopmentWorksByVillage = (villageId: number, signal?: AbortSignal) =>
  requestList(`${worksPath}/village/${villageId}`, undefined, signal);
export const getDevelopmentWorksForManagement = (token: string, signal?: AbortSignal) =>
  requestList(`${worksPath}/management`, token, signal);
export const createDevelopmentWork = (body: DevelopmentWorkRequest, token: string) =>
  request<DevelopmentWork>(worksPath, { method: "POST", body: JSON.stringify(body) }, token);
export const updateDevelopmentWork = (id: number, body: DevelopmentWorkRequest, token: string) =>
  request<DevelopmentWork>(`${worksPath}/${id}`, { method: "PUT", body: JSON.stringify(body) }, token);
export const updateDevelopmentWorkStatus = (id: number, workStatus: DevelopmentWorkStatus, token: string) =>
  request<DevelopmentWork>(`${worksPath}/${id}/status`, { method: "PATCH", body: JSON.stringify({ workStatus }) }, token);
export const updateDevelopmentWorkActiveStatus = (id: number, active: boolean, token: string) =>
  request<DevelopmentWork>(`${worksPath}/${id}/active-status`, { method: "PATCH", body: JSON.stringify({ active }) }, token);
