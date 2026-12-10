export type Notice = {
  id: number;
  villageId: number;
  noticeTitle: string;
  noticeDescription: string;
  noticeCategory: string;
  attachmentUrl: string | null;
  publishDate: string;
  expiryDate: string | null;
  published: boolean;
  active: boolean;
  createdAt?: string | null;
  updatedAt?: string | null;
};

export type NoticeRequest = {
  villageId: number;
  noticeTitle: string;
  noticeDescription: string;
  noticeCategory: string;
  attachmentUrl: string | null;
  publishDate: string;
  expiryDate: string | null;
  published: boolean;
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "";
const noticesPath = "/api/v1/notices";

export class NoticesApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "NoticesApiError";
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
    throw new NoticesApiError("सूचना सेवा जोडता आली नाही. Backend सुरू आहे का ते तपासा.", 0);
  }

  if (!response.ok) {
    const messages: Record<number, string> = {
      400: "सूचनेची माहिती तपासून पुन्हा प्रयत्न करा.",
      401: "लॉगिन सत्र संपले आहे. पुन्हा Gram Sevak म्हणून लॉगिन करा.",
      403: "सूचना व्यवस्थापनासाठी Gram Sevak परवानगी आवश्यक आहे.",
      404: "सूचना सापडली नाही.",
      409: "ही सूचना आधीपासून अस्तित्वात आहे.",
      500: "सूचना सेवेमध्ये त्रुटी आली. कृपया नंतर पुन्हा प्रयत्न करा.",
    };
    throw new NoticesApiError(messages[response.status] ?? `विनंती पूर्ण झाली नाही (HTTP ${response.status}).`, response.status);
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

async function listRequest(path: string, token?: string, signal?: AbortSignal): Promise<Notice[]> {
  const payload: unknown = await request<unknown>(path, { signal }, token);
  if (!Array.isArray(payload)) throw new NoticesApiError("Backend कडून सूचनांची यादी मिळाली नाही.", 500);
  return payload as Notice[];
}

export const getPublicNotices = (signal?: AbortSignal) => listRequest(noticesPath, undefined, signal);
export const getPublicNoticeById = (id: number, signal?: AbortSignal) => request<Notice>(`${noticesPath}/${id}`, { signal });
export const getNoticesForManagement = (token: string, signal?: AbortSignal) => listRequest(`${noticesPath}/management`, token, signal);
export const getNoticeForManagement = (id: number, token: string) => request<Notice>(`${noticesPath}/management/${id}`, {}, token);
export const createNotice = (body: NoticeRequest, token: string) =>
  request<Notice>(noticesPath, { method: "POST", body: JSON.stringify(body) }, token);
export const updateNotice = (id: number, body: NoticeRequest, token: string) =>
  request<Notice>(`${noticesPath}/${id}`, { method: "PUT", body: JSON.stringify(body) }, token);
export const updateNoticePublishStatus = (id: number, published: boolean, token: string) =>
  request<Notice>(`${noticesPath}/${id}/publish-status`, { method: "PATCH", body: JSON.stringify({ published }) }, token);
export const deleteNotice = (id: number, token: string) =>
  request<void>(`${noticesPath}/${id}`, { method: "DELETE" }, token);
