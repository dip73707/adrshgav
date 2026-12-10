import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { getPublicVillages } from "../../services/villageApi";
import type { Village } from "../../services/villageApi";

type VillageDataContextValue = {
  village: Village | null;
  villages: Village[];
  loading: boolean;
  error: string;
};

const VillageDataContext = createContext<VillageDataContextValue | null>(null);

export function VillageDataProvider({ children }: { children: ReactNode }) {
  const [villages, setVillages] = useState<Village[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    void getPublicVillages(controller.signal)
      .then((items) => {
        if (controller.signal.aborted) return;
        setVillages(items);
        if (items.length === 0) setError("गावाची नोंद उपलब्ध नाही. कृपया ग्रामपंचायत प्रशासनाशी संपर्क साधा.");
      })
      .catch((requestError: unknown) => {
        if (controller.signal.aborted || (requestError instanceof Error && requestError.name === "AbortError")) return;
        setError(requestError instanceof Error ? requestError.message : "गावाची माहिती लोड करता आली नाही. कृपया नंतर पुन्हा प्रयत्न करा.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const value = useMemo(() => ({ village: villages[0] ?? null, villages, loading, error }), [villages, loading, error]);
  return <VillageDataContext.Provider value={value}>{children}</VillageDataContext.Provider>;
}

export function useVillageData(): VillageDataContextValue {
  const context = useContext(VillageDataContext);
  if (!context) throw new Error("useVillageData must be used inside VillageDataProvider");
  return context;
}
