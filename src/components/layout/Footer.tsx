import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Camera, Mail, MapPin, Phone, Play } from "lucide-react";
import governmentEmblem from "../../assets/egramsuvidha-public-assets/icons/government-emblem.png";
import egramsuvidhaLogo from "../../assets/egramsuvidha-logo.svg";
import { useVillageData } from "../home/VillageDataContext";
import { marathiLocationName, marathiVillageName } from "../../utils/marathiVillageDisplay";

const footerLinks = [
  { label: "मुख्यपृष्ठ", href: "#home" },
  { label: "गावाची माहिती", href: "#village-info" },
  { label: "सेवा व अर्ज", href: "#apply" },
  { label: "सूचना व संपर्क", href: "#contact" },
  { label: "गोपनीयता धोरण", href: "#privacy" },
  { label: "प्रशासक लॉगिन", href: "/admin/login" },
  { label: "ग्रामसेवक लॉगिन", href: "/gram-sevak/login" },
];

export default function Footer() {
  const { village } = useVillageData();
  const footerRef = useRef<HTMLElement>(null);
  const [slogansVisible, setSlogansVisible] = useState(false);
  const [emailFormOpen, setEmailFormOpen] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSlogansVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!emailFormOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setEmailFormOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [emailFormOpen]);

  const sendEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = `ग्रामपंचायतीसाठी संदेश - ${senderName.trim()}`;
    const body = `अर्जदाराचे नाव: ${senderName.trim()}\n\nतपशील:\n${message.trim()}`;
    window.location.href = `mailto:gram.panchayat@maharashtra.gov.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setEmailFormOpen(false);
  };

  const updateMessage = (value: string) => {
    const words = value.trim().split(/\s+/).filter(Boolean);
    setMessage(words.length > 60 ? words.slice(0, 60).join(" ") : value);
  };

  const villageAddress = village
    ? [village.taluka && `ता. ${marathiLocationName(village.taluka)}`, village.district && `जि. ${marathiLocationName(village.district)}`, marathiLocationName(village.state), village.pincode].filter(Boolean).join(", ")
    : "गावाचा पत्ता उपलब्ध नाही";

  return (
    <footer className="dashboard-footer" id="contact" ref={footerRef}>
      <div className={`footer-slogans${slogansVisible ? " is-visible" : ""}`} aria-label="ग्रामपंचायत ब्रीदवाक्य">
        <p>“ गावाच्या विकासासाठी, ग्रामपंचायतीसोबत सदैव! ”</p>
        <p>“ आपले गाव, आपली जबाबदारी, आपला विकास! ”</p>
      </div>

      <div className="footer-columns">
        <section className="footer-village">
          <img className="footer-emblem" src={governmentEmblem} alt="भारताचे राजचिन्ह" />
          <div className="footer-rule" />
          <h2>ग्रामपंचायत, {marathiVillageName(village?.villageName) || "गावाची माहिती"}<br />{villageAddress}</h2>
          <div className="footer-socials" aria-label="सामाजिक माध्यमे">
            <a href="#facebook" aria-label="Facebook"><b className="facebook-mark">f</b></a>
            <a href="#twitter" aria-label="Twitter"><span className="twitter-mark">♥</span></a>
            <a href="#instagram" aria-label="Instagram"><Camera /></a>
            <a href="#youtube" aria-label="YouTube"><Play fill="currentColor" /></a>
          </div>
        </section>

        <section className="footer-link-column">
          <h2><span />महत्त्वाचे दुवे</h2>
          <ul>{footerLinks.map(({ label, href }) => <li key={label}><span aria-hidden="true">›</span><a href={href}>{label}</a></li>)}</ul>
        </section>

        <section className="footer-contact-column">
          <h2><span />संपर्क</h2>
          <p><Phone /><a href="tel:+919876543210">+91 98765 43210</a></p>
          <p><Mail /><button className="footer-email-trigger" type="button" onClick={() => setEmailFormOpen(true)}>gram.panchayat@maharashtra.gov.in</button></p>
          <p><MapPin /><span>ग्रामपंचायत, {marathiVillageName(village?.villageName) || "गावाची माहिती"}, {villageAddress}</span></p>
        </section>
      </div>

      <div className="footer-credits">
        <span>© {new Date().getFullYear()} ग्रामपंचायत, {marathiVillageName(village?.villageName)}</span>
        <i />
        <span className="footer-company-credit">Designed &amp; Developed by <strong>Spdiginova Tech Pvt Ltd</strong></span>
        <span className="footer-company-contact"><a href="tel:+918010073707">+91 80100 73707</a><img className="footer-egram-logo" src={egramsuvidhaLogo} alt="eGramSuvidha — Smart Governance. Simple Management." /><a href="tel:+919185114383">+91 91851 14383</a><a href="tel:+919225306185">+91 92253 06185</a><a href="mailto:spdiginova@gmail.com">spdiginova@gmail.com</a></span>
      </div>

      {emailFormOpen && (
        <div className="email-modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setEmailFormOpen(false); }}>
          <section className="email-modal" role="dialog" aria-modal="true" aria-labelledby="email-modal-title">
            <button className="email-modal-close" type="button" onClick={() => setEmailFormOpen(false)} aria-label="बंद करा">×</button>
            <h2 id="email-modal-title">ग्रामपंचायतीला ईमेल पाठवा</h2>
            <form onSubmit={sendEmail}>
              <label htmlFor="sender-name">अर्जदाराचे नाव</label>
              <input id="sender-name" type="text" value={senderName} onChange={(event) => setSenderName(event.target.value)} required />
              <label htmlFor="email-message">तपशील</label>
              <textarea id="email-message" value={message} onChange={(event) => updateMessage(event.target.value)} rows={5} required />
              <small>{message.trim().split(/\s+/).filter(Boolean).length}/60 शब्द</small>
              <button className="email-send-button" type="submit">ईमेल पाठवा</button>
            </form>
          </section>
        </div>
      )}
    </footer>
  );
}
