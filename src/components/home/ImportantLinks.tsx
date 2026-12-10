import { useEffect, useState } from "react";
import { ExternalLink, Link as LinkIcon, Star, X } from "lucide-react";

const importantLinks = [
  { label: "महाराष्ट्र शासन", href: "https://www.maharashtra.gov.in/" },
  { label: "मुख्यमंत्री माझी लाडकी बहीण योजना", href: "https://ladakibahin.maharashtra.gov.in/" },
];

const personalSchemes = [
  { label: "शेतकरी लाभाच्या योजना", href: "https://mahadbt.maharashtra.gov.in/farmer/Agrilogin/Agrilogin" },
  { label: "महिला लाभाच्या योजना", href: "https://ladakibahin.maharashtra.gov.in/" },
  { label: "विद्यार्थी शिष्यवृत्ती योजना", href: "https://mahadbt.maharashtra.gov.in/" },
  { label: "घरकुल योजना", href: "https://rdd.maharashtra.gov.in/scheme/%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%A7%E0%A4%BE%E0%A4%A8%E0%A4%AE%E0%A4%82%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%86%E0%A4%B5%E0%A4%BE%E0%A4%B8-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE/" },
  { label: "ज्येष्ठ नागरिक व विशेष सहाय्य योजना", href: "https://sjsa.maharashtra.gov.in/en/service/special-assistance-schemes/" },
];

export default function ImportantLinks() {
  const [showSchemes, setShowSchemes] = useState(false);

  useEffect(() => {
    if (!showSchemes) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowSchemes(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [showSchemes]);

  return (
    <>
      <section className="dashboard-card links-card" aria-labelledby="important-links-title">
        <h2 className="card-heading" id="important-links-title"><Star /> महत्वाच्या लिंक</h2>
        <ul>
          {importantLinks.map(({ label, href }) => <li key={label}><LinkIcon /><a href={href} target="_blank" rel="noopener noreferrer">{label}</a><ExternalLink /></li>)}
          <li><LinkIcon /><button type="button" className="important-link-button" onClick={() => setShowSchemes(true)}>ग्रामविकास विभाग</button><ExternalLink /></li>
        </ul>
      </section>

      {showSchemes && (
        <div className="scheme-modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowSchemes(false); }}>
          <section className="scheme-modal" role="dialog" aria-modal="true" aria-labelledby="personal-schemes-title">
            <button className="scheme-modal-close" type="button" onClick={() => setShowSchemes(false)} aria-label="बंद करा"><X /></button>
            <h2 id="personal-schemes-title">वैयक्तिक लाभाच्या योजना</h2>
            <p>आपल्या गरजेनुसार योजना निवडा. संबंधित अधिकृत संकेतस्थळ नवीन टॅबमध्ये उघडेल.</p>
            <ul>{personalSchemes.map(({ label, href }) => <li key={label}><a href={href} target="_blank" rel="noopener noreferrer">{label}<ExternalLink /></a></li>)}</ul>
          </section>
        </div>
      )}
    </>
  );
}
