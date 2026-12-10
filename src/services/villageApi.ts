export type Village = {
  id: number;
  villageName: string;
  taluka: string | null;
  district: string | null;
  state: string | null;
  pincode: string | null;
  description: string | null;
};

export type VillageRequest = {
  villageName: string;
  taluka: string;
  district: string;
  state: string;
  pincode: string;
  description: string;
};

export class VillageApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "VillageApiError";
    this.status = status;
  }
}

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "";
const villagesPath = "/api/v1/villages";

async function villageRequest<T>(path: string, token: string | undefined, options: RequestInit = {}): Promise<T> {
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
    throw new VillageApiError("गावाची माहिती मिळवता आली नाही. इंटरनेट किंवा ग्रामपंचायत सर्व्हरची जोडणी तपासा.", 0);
  }

  if (!response.ok) {
    const messageByStatus: Record<number, string> = {
      400: "गावाची विनंती तपासता आली नाही. कृपया माहिती तपासून पुन्हा प्रयत्न करा.",
      401: "या विनंतीसाठी लॉगिन आवश्यक आहे. कृपया पुन्हा लॉगिन करा.",
      403: "गावाची सार्वजनिक माहिती उपलब्ध नाही. सर्व्हरवरील public GET परवानगी तपासा.",
      404: "मागितलेले गाव सापडले नाही.",
      500: "ग्रामपंचायत सर्व्हरमध्ये त्रुटी आली. कृपया नंतर पुन्हा प्रयत्न करा.",
    };
    let message = messageByStatus[response.status] ?? `विनंती अयशस्वी झाली (HTTP ${response.status}).`;

    try {
      const body: unknown = await response.json();
      if (typeof body === "object" && body !== null) {
        if ("message" in body && typeof body.message === "string") message = body.message;
        else if ("detail" in body && typeof body.detail === "string") message = body.detail;
        else if ("error" in body && typeof body.error === "string") message = body.error;
      }
    } catch {
      // Keep the status-specific message if the backend returns an empty or non-JSON response.
    }

    throw new VillageApiError(message, response.status);
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

function normalizeVillages(payload: unknown): Village[] {
  if (!Array.isArray(payload)) throw new Error("गावाच्या API कडून यादीऐवजी चुकीचा प्रतिसाद मिळाला.");
  return payload.filter((value): value is Village =>
    typeof value === "object" && value !== null
    && "id" in value && typeof value.id === "number"
    && "villageName" in value && typeof value.villageName === "string"
  ).map((value) => ({
    id: value.id,
    villageName: value.villageName,
    taluka: typeof value.taluka === "string" ? value.taluka : null,
    district: typeof value.district === "string" ? value.district : null,
    state: typeof value.state === "string" ? value.state : null,
    pincode: typeof value.pincode === "string" ? value.pincode : null,
    description: typeof value.description === "string" ? value.description : null,
  }));
}

// Public read: no token is sent; SecurityConfig permits GET for this resource.
export function getVillages(token: string, signal?: AbortSignal): Promise<Village[]> {
  return villageRequest<unknown>(villagesPath, token || undefined, { signal }).then(normalizeVillages);
}

export function getPublicVillages(signal?: AbortSignal): Promise<Village[]> {
  return villageRequest<unknown>(villagesPath, undefined, { signal }).then(normalizeVillages);
}

export function getVillageById(id: number, token?: string): Promise<Village> {
  return villageRequest<Village>(`${villagesPath}/${id}`, token);
}

export function createVillage(request: VillageRequest, token: string): Promise<Village> {
  return villageRequest<Village>(villagesPath, token, {
    method: "POST",
    body: JSON.stringify(request),
  });
}

export function updateVillage(id: number, request: VillageRequest, token: string): Promise<Village> {
  return villageRequest<Village>(`${villagesPath}/${id}`, token, {
    method: "PUT",
    body: JSON.stringify(request),
  });
}

export function deleteVillage(id: number, token: string): Promise<void> {
  return villageRequest<void>(`${villagesPath}/${id}`, token, { method: "DELETE" });
}
