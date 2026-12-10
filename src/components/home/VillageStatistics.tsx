import { useEffect, useState } from "react";
import { CalendarDays, House, Trees, UsersRound } from "lucide-react";
import { useVillageData } from "./VillageDataContext";
import { getVillageStatistics } from "../../services/villageDashboardApi";
import type { VillageStatistics as Statistics } from "../../services/villageDashboardTypes";
import { marathiVillageName } from "../../utils/marathiVillageDisplay";

const formatNumber = (value: number | null | undefined) => value == null ? "—" : new Intl.NumberFormat("en-IN").format(value);
const formatDate = (value: string | null | undefined) => value
  ? new Date(`${value}T00:00:00`).toLocaleDateString("mr-IN", { day: "numeric", month: "short", year: "numeric" })
  : "माहिती उपलब्ध नाही";

export default function VillageStatistics() {
  const { village } = useVillageData();
  const [statistics, setStatistics] = useState<Statistics | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!village) {
      setStatistics(null);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setError("");
    void getVillageStatistics(village.id, controller.signal)
      .then(setStatistics)
      .catch((requestError: unknown) => {
        if (controller.signal.aborted) return;
        setStatistics(null);
        setError(typeof requestError === "object" && requestError !== null && "status" in requestError && (requestError as { status: number }).status === 404
          ? "या गावाची आकडेवारी अद्याप उपलब्ध नाही."
          : requestError instanceof Error ? requestError.message : "आकडेवारी लोड करता आली नाही.");
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [village?.id]);

  const number = (key: keyof Statistics) => loading ? "…" : formatNumber(statistics?.[key] as number | undefined);

  return (
    <section className="dashboard-card statistics-card" id="village" aria-labelledby="village-statistics-title">
      <h2 className="card-heading" id="village-statistics-title">
        <UsersRound /> गावाची माहिती{village && <small title={village.villageName}>{marathiVillageName(village.villageName)}</small>}
      </h2>
      {error && <p className="village-public-data-message" role="status">{error}</p>}
      <div className="stat-grid">
        <div className="stat-population">
          <div className="stat-population-main">
            <div className="stat-label"><UsersRound /><span>एकूण लोकसंख्या</span></div>
            <strong>{number("totalPopulation")}</strong>
          </div>
          <div className="stat-population-breakdown">
            <div><span>पुरुष</span><strong>{number("malePopulation")}</strong></div>
            <div><span>महिला</span><strong>{number("femalePopulation")}</strong></div>
            <div><span>एकूण मतदारसंख्या</span><strong>{number("totalVoters")}</strong></div>
          </div>
        </div>
        <div className="stat-summary"><div className="stat-label"><House /><span>एकूण प्रभाग</span></div><strong>{number("totalWards")}</strong></div>
        <div className="stat-summary"><div className="stat-label"><Trees /><span>एकूण घरकुले</span></div><strong>{number("totalHouseholds")}</strong></div>
        <div className="stat-summary stat-next-meeting"><div className="stat-label"><CalendarDays /><span>पुढील ग्रामसभा</span></div><strong>{loading ? "…" : formatDate(statistics?.nextGramSabhaDate)}</strong></div>
      </div>
    </section>
  );
}
