import { useState, type CSSProperties } from "react";
import { ArrowRight, BadgeCheck, CheckCircle2, Clock3, Download, FileText, Headset, Mail, MapPin, Megaphone, Phone, Volume2 } from "lucide-react";
import villageBanner from "../../assets/egramsuvidha-public-assets/images/village-banner.jpg";
import certificateImage from "../../assets/egramsuvidha-public-assets/icons/certificate.png";
import homeImage from "../../assets/egramsuvidha-public-assets/icons/home-service.png";
import incomeImage from "../../assets/egramsuvidha-public-assets/icons/application-status.png";
import domicileImage from "../../assets/egramsuvidha-public-assets/icons/document-search.png";
import reservationImage from "../../assets/egramsuvidha-public-assets/icons/development-work.png";
import farmerImage from "../../assets/egramsuvidha-public-assets/icons/contact.png";
import villageLeaves from "../../assets/egramsuvidha-public-assets/decor/village-footer-strip.png";
import "./CertificatesPage.css";

const certificateTypes = [
  { title: "जात प्रमाणपत्र", description: "आपले जात प्रमाणपत्र ऑनलाइन अर्ज करा.", image: certificateImage },
  { title: "निवासी दाखला", description: "निवासी दाखल्यासाठी ऑनलाइन अर्ज करा.", image: homeImage },
  { title: "उत्पन्नाचा दाखला", description: "उत्पन्न दाखल्यासाठी ऑनलाइन अर्ज करा.", image: incomeImage },
  { title: "डोमिसाइल प्रमाणपत्र", description: "डोमिसाइल प्रमाणपत्रासाठी ऑनलाइन अर्ज करा.", image: domicileImage },
  { title: "आरक्षण प्रमाणपत्र", description: "आरक्षण प्रमाणपत्रासाठी ऑनलाइन अर्ज करा.", image: reservationImage },
  { title: "शेतकरी प्रमाणपत्र", description: "शेतकरी प्रमाणपत्रासाठी ऑनलाइन अर्ज करा.", image: farmerImage },
];

const tabs = ["दाखले प्रकार", "अर्जाची स्थिती", "दाखला डाउनलोड करा", "दाखल्याची पडताळणी"];

export default function CertificatesPage() {
  const [activeTab, setActiveTab] = useState(0);
  return (
    <div className="certificates-page" id="certificates-page" style={{ "--certificate-leaves": `url(${villageLeaves})` } as CSSProperties}>
      <header className="certificates-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(255,255,255,.97) 0%, rgba(255,255,255,.7) 34%, rgba(255,255,255,.03) 68%), url(${villageBanner})` }}>
        <div><h1>दाखले</h1><p>आता घरबसल्या मिळवा सर्व प्रकारचे दाखले...</p><span /></div>
      </header>
      <nav className="certificate-tabs" aria-label="दाखला सेवा" role="tablist">
        {tabs.map((tab, index) => <button key={tab} type="button" role="tab" aria-selected={activeTab === index} className={activeTab === index ? "selected" : ""} onClick={() => setActiveTab(index)}>{index === 0 ? <FileText /> : index === 1 ? <Clock3 /> : index === 2 ? <Download /> : <BadgeCheck />}{tab}</button>)}
      </nav>
      <div className="certificate-content">
        <aside className="certificate-intro"><h2>दाखल्यांचे महत्त्व</h2><p>शासनाकडून विविध प्रकारचे दाखले ऑनलाइन पद्धतीने सहज उपलब्ध करून देण्यात येत आहेत.</p><img src={certificateImage} alt="ऑनलाइन दाखला" /></aside>
        <section className="certificate-type-grid" aria-label="दाखल्यांचे प्रकार">
          {certificateTypes.map((certificate) => <article className="certificate-type-card" key={certificate.title}><div className="certificate-art"><img src={certificate.image} alt="" /></div><div><h2>{certificate.title}</h2><p>{certificate.description}</p><a href="#apply">अर्ज करा <ArrowRight /></a></div></article>)}
        </section>
        <aside className="certificate-side-info">
          <section className="certificate-notices"><h2><Megaphone /> महत्वाच्या सूचना</h2><ul><li><CheckCircle2 />दाखला अर्ज प्रक्रिया पूर्णपणे ऑनलाइन आहे.</li><li><CheckCircle2 />अर्जाची स्थिती तपासण्यासाठी ‘अर्जाची स्थिती’ टॅब वापरा.</li><li><CheckCircle2 />दाखला डाउनलोड करण्यासाठी ‘दाखला डाउनलोड करा’ टॅब वापरा.</li></ul></section>
          <section className="certificate-contact"><h2><Headset /> संपर्क माहिती</h2><p><Phone />+91 98765 43210</p><p><Mail />education@maharashtra.gov.in</p><p><MapPin />जिल्हा शिक्षण अधिकारी कार्यालय, महाराष्ट्र</p></section>
        </aside>
      </div>
      <div className="certificate-bottom"><div><Volume2 /><strong>महत्वाची सूचना :</strong><i /><span>दाखला मिळवण्यासाठी आवश्यक कागदपत्रांची यादी व अर्ज प्रक्रिया काळजीपूर्वक वाचा.</span></div><section><Headset /><div><b>मदत व संपर्क :</b><span>जिल्हा प्रशासन कार्यालय, महाराष्ट्र</span></div><ArrowRight /></section></div>
      <span className="certificate-active-tab" aria-live="polite">{tabs[activeTab]}</span>
    </div>
  );
}
