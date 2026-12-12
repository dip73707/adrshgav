export type GramPanchayatEmailRequest = {
  applicantName: string;
  details: string;
};

export type GramPanchayatEmailResponse = {
  status: string;
  message: string;
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "";
const endpoint = "/api/v1/gp-email/send";

export async function sendGramPanchayatEmail(payload: GramPanchayatEmailRequest): Promise<GramPanchayatEmailResponse> {
  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("सर्व्हरशी संपर्क साधता आला नाही. कृपया इंटरनेट जोडणी तपासून पुन्हा प्रयत्न करा.");
  }

  const result: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message = typeof result === "object" && result !== null && "message" in result && typeof result.message === "string"
      ? result.message
      : `ईमेल पाठवता आला नाही (HTTP ${response.status}). कृपया पुन्हा प्रयत्न करा.`;
    throw new Error(message);
  }

  if (typeof result !== "object" || result === null || !("message" in result) || typeof result.message !== "string") {
    throw new Error("सर्व्हरकडून योग्य प्रतिसाद मिळाला नाही. कृपया पुन्हा प्रयत्न करा.");
  }
  return result as GramPanchayatEmailResponse;
}
