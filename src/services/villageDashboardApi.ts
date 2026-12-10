import type { VillageStatisticsRequest, VillageStatistics } from "./villageDashboardTypes";
import type { VillageOfficialRequest, VillageOfficial, VillageOfficialStatusRequest } from "./villageDashboardTypes";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "";

export class VillageDashboardApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "VillageDashboardApiError";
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
    throw new VillageDashboardApiError("सर्व्हरशी जोडणी झाली नाही. कृपया पुन्हा प्रयत्न करा.", 0);
  }

  if (!response.ok) {
    const messages: Record<number, string> = {
      400: "दिलेली माहिती तपासा आणि पुन्हा प्रयत्न करा.",
      401: "तुमचे सत्र संपले आहे. कृपया पुन्हा लॉगिन करा.",
      403: "या कृतीसाठी प्रशासकाची परवानगी आवश्यक आहे.",
      404: "नोंद उपलब्ध नाही.",
      409: "ही नोंद आधीपासून अस्तित्वात आहे.",
      500: "सर्व्हरमध्ये त्रुटी आली. कृपया नंतर प्रयत्न करा.",
    };
    let message = messages[response.status] ?? `विनंती पूर्ण झाली नाही (HTTP ${response.status}).`;
    try {
      const body: unknown = await response.json();
      if (typeof body === "object" && body !== null) {
        if ("message" in body && typeof body.message === "string") message = body.message;
        else if ("detail" in body && typeof body.detail === "string") message = body.detail;
      }
    } catch { /* retain readable status-specific message */ }
    throw new VillageDashboardApiError(message, response.status);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

const statisticsPath = (villageId: number) => `/api/v1/village-statistics/${villageId}`;
const officialsPath = "/api/v1/village-officials";

export const getVillageStatistics = (villageId: number, signal?: AbortSignal) =>
  request<VillageStatistics>(statisticsPath(villageId), { signal });
export const createVillageStatistics = (villageId: number, body: VillageStatisticsRequest, token: string) =>
  request<VillageStatistics>(statisticsPath(villageId), { method: "POST", body: JSON.stringify(body) }, token);
export const updateVillageStatistics = (villageId: number, body: VillageStatisticsRequest, token: string) =>
  request<VillageStatistics>(statisticsPath(villageId), { method: "PUT", body: JSON.stringify(body) }, token);

export const getVillageOfficials = (signal?: AbortSignal) => request<VillageOfficial[]>(officialsPath, { signal });
export const getVillageOfficialById = (id: number, token: string) => request<VillageOfficial>(`${officialsPath}/${id}`, {}, token);
export const createVillageOfficial = (body: VillageOfficialRequest, token: string) =>
  request<VillageOfficial>(officialsPath, { method: "POST", body: JSON.stringify(body) }, token);
export const updateVillageOfficial = (id: number, body: VillageOfficialRequest, token: string) =>
  request<VillageOfficial>(`${officialsPath}/${id}`, { method: "PUT", body: JSON.stringify(body) }, token);
export const updateVillageOfficialStatus = (id: number, body: VillageOfficialStatusRequest, token: string) =>
  request<VillageOfficial>(`${officialsPath}/${id}/status`, { method: "PATCH", body: JSON.stringify(body) }, token);
