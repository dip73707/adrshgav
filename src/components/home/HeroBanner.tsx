import heroImage from "../../assets/egramsuvidha-public-assets/images/village-banner.jpg";
import { useVillageData } from "./VillageDataContext";
import { marathiLocationName, marathiVillageName } from "../../utils/marathiVillageDisplay";

export default function HeroBanner() {
  const { village, loading } = useVillageData();
  const address = village
    ? [village.taluka && `ता. ${marathiLocationName(village.taluka)}`, village.district && `जि. ${marathiLocationName(village.district)}`, marathiLocationName(village.state), village.pincode && `पिन ${village.pincode}`].filter(Boolean).join(" · ")
    : loading ? "गावाची माहिती लोड होत आहे..." : "गावाची माहिती सध्या उपलब्ध नाही.";

  return (
    <section className="hero-banner" aria-labelledby="hero-title" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero-copy">
        <h1 id="hero-title">{village ? `${marathiVillageName(village.villageName)} ग्रामपंचायतीत आपले स्वागत आहे!` : <>आपल्या ग्रामपंचायतीत<br />आपले स्वागत आहे !</>}</h1>
        <p className="hero-village-location">📍 &nbsp;{village ? `${marathiVillageName(village.villageName)}${address ? ` · ${address}` : ""}` : address}</p>
      </div>
      <button className="hero-arrow hero-prev" type="button" aria-label="Previous banner">‹</button><button className="hero-arrow hero-next" type="button" aria-label="Next banner">›</button>
      <div className="hero-dots" aria-hidden="true"><i /><i /><i /></div>
    </section>
  );
}
