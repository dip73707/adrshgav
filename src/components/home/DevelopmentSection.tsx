import { useEffect, useState } from "react";
import { Wrench } from "lucide-react";
import roadImage from "../../assets/egramsuvidha-public-assets/images/road.jpg";
import waterTankImage from "../../assets/egramsuvidha-public-assets/images/water-tank.jpg";
import hallImage from "../../assets/egramsuvidha-public-assets/images/community-hall.jpg";
import schoolImage from "../../assets/egramsuvidha-public-assets/images/school.jpg";
import templeImage from "../../assets/egramsuvidha-public-assets/images/temple.jpg";
import bridgeImage from "../../assets/egramsuvidha-public-assets/images/bridge.jpg";
import playgroundImage from "../../assets/egramsuvidha-public-assets/images/playground.jpg";
import panchayatImage from "../../assets/egramsuvidha-public-assets/images/gram-panchayat-building.jpg";
import developmentImage from "../../assets/egramsuvidha-public-assets/icons/development-work.png";
import { getPublicDevelopmentWorks } from "../../services/developmentWorksApi";
import type { DevelopmentWork } from "../../services/developmentWorksApi";

const statusLabels: Record<DevelopmentWork["workStatus"], string> = {
  PLANNED: "नियोजित", APPROVED: "मंजूर", IN_PROGRESS: "प्रगतीपथावर",
  COMPLETED: "पूर्ण", ON_HOLD: "स्थगित", CANCELLED: "रद्द",
};
const dateLabel = (value: string | null) => value ? new Date(`${value}T00:00:00`).toLocaleDateString("mr-IN") : "तारीख नोंद नाही";
const moneyLabel = (value: number | string) => Number(value).toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

function imageForWork(work: DevelopmentWork): string {
  const title = `${work.workCategory} ${work.workName}`.toLocaleLowerCase();
  if (/road|रस्ता|रस्ते|डांबरी|pavement/.test(title)) return roadImage;
  if (/water|पाणी|जल|tank|टाकी|नळ|pipeline/.test(title)) return waterTankImage;
  if (/bridge|पूल/.test(title)) return bridgeImage;
  if (/school|शाळा|शिक्षण/.test(title)) return schoolImage;
  if (/hall|सभागृह|समुदाय भवन|community/.test(title)) return hallImage;
  if (/temple|मंदिर|देवस्थान/.test(title)) return templeImage;
  if (/playground|खेळ|क्रीडा/.test(title)) return playgroundImage;
  if (/gram panchayat|ग्रामपंचायत|कार्यालय/.test(title)) return panchayatImage;
  return developmentImage;
}

export default function DevelopmentSection() {
  const [works, setWorks] = useState<DevelopmentWork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    void getPublicDevelopmentWorks(controller.signal)
      .then(setWorks)
      .catch((requestError: unknown) => {
        if (requestError instanceof Error && requestError.name === "AbortError") return;
        setError(requestError instanceof Error ? requestError.message : "विकासकामे लोड करता आली नाहीत.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  return (
    <section className="dashboard-card development-card" id="development" aria-labelledby="development-title">
      <h2 className="card-heading" id="development-title"><Wrench /> विकासकामे <small>{loading ? "माहिती लोड होत आहे…" : `${works.length} सक्रिय कामे`}</small></h2>
      <div className="project-list" aria-live="polite">
        {loading ? <p className="project-list-message" role="status">विकासकामांची माहिती लोड होत आहे…</p>
          : error ? <p className="project-list-message error" role="alert">{error}</p>
            : works.length === 0 ? <p className="project-list-message">सध्या कोणतीही सक्रिय विकासकामे उपलब्ध नाहीत.</p>
              : works.map((work) => <article key={work.id}>
                <img className="project-art" src={imageForWork(work)} alt={`${work.workCategory} संबंधित विकासकाम`} loading="lazy" />
                <div>
                  <b>{work.workName}</b>
                  <span>{work.workCategory} · अंदाजित खर्च: {moneyLabel(work.estimatedBudget)}</span>
                  <span>{work.contractorName || "ठेकेदाराची माहिती नाही"} · {dateLabel(work.startDate)} ते {dateLabel(work.expectedEndDate)}</span>
                  <div className="progress" aria-label={`काम ${Number(work.completionPercentage)} टक्के पूर्ण`}><i style={{ width: `${Math.max(0, Math.min(100, Number(work.completionPercentage)))}%` }} /></div>
                  <small className={`project-status status-${work.workStatus.toLowerCase()}`}>{statusLabels[work.workStatus]}</small>
                </div>
                <strong>{Number(work.completionPercentage)}%</strong>
              </article>)}
      </div>
    </section>
  );
}
