import { Award } from "lucide-react";

const awards = [
  "स्वच्छ ग्राम पुरस्कार (2025)",
  "आदर्श ग्रामपंचायत सन्मान (2024)",
  "जलसमृद्ध ग्राम पुरस्कार (2023)",
  "डिजिटल ग्रामपंचायत सन्मान (2022)",
  "ग्रामविकास गौरव पुरस्कार (2021)",
];

export default function AwardsSection() {
  return (
    <section className="dashboard-card awards-card" aria-labelledby="awards-title">
      <h2 className="card-heading" id="awards-title"><Award /> आपली गावाची प्रगती</h2>
      <div className="award-content">
        <div className="award-list">{awards.map((award) => <div key={award}><Award /><strong>{award}</strong></div>)}</div>
        <div className="tax-stat"><b>100%</b><span>कर संकलन<br />(2025-26)</span></div>
      </div>
    </section>
  );
}
