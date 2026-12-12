import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Camera, Mail, MapPin, Phone, Play } from "lucide-react";
import governmentEmblem from "../../assets/egramsuvidha-public-assets/icons/government-emblem.png";
import egramsuvidhaLogo from "../../assets/egramsuvidha-logo.svg";
import { useVillageData } from "../home/VillageDataContext";
import { marathiLocationName, marathiVillageName } from "../../utils/marathiVillageDisplay";
import { sendGramPanchayatEmail } from "../../services/gramPanchayatEmailApi";

const footerLinks = [
  { label: "मुख्यपृष्ठ", href: "#home" },
  { label: "गावाची माहिती", href: "#village-info" },
  { label: "सेवा व अर्ज", href: "#apply" },
  { label: "सूचना व संपर्क", href: "#contact" },
  { label: "गोपनीयता धोरण", href: "#privacy" },
];

export default function Footer() {
  const { village } = useVillageData();
  const footerRef = useRef<HTMLElement>(null);
  const [slogansVisible, setSlogansVisible] = useState(false);
  const [emailFormOpen, setEmailFormOpen] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");
  const [submittingEmail, setSubmittingEmail] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [emailSuccess, setEmailSuccess] = useState("");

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

  const sendEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingEmail) return;
    setSubmittingEmail(true);
    setEmailError("");
    try {
      const result = await sendGramPanchayatEmail({ applicantName: senderName.trim(), details: message.trim() });
      setEmailSuccess(result.message);
      setSenderName("");
      setMessage("");
      window.setTimeout(() => {
        setEmailFormOpen(false);
        setEmailSuccess("");
      }, 2200);
    } catch (submitError) {
      setEmailError(submitError instanceof Error ? submitError.message : "ईमेल पाठवता आला नाही. कृपया पुन्हा प्रयत्न करा.");
    } finally {
      setSubmittingEmail(false);
    }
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
            <button className="email-modal-close" type="button" onClick={() => { if (!submittingEmail) { setEmailFormOpen(false); setEmailError(""); setEmailSuccess(""); } }} aria-label="बंद करा" disabled={submittingEmail}>×</button>
            <h2 id="email-modal-title">ग्रामपंचायतीला ईमेल पाठवा</h2>
            {emailSuccess ? <p className="email-form-feedback success" role="status">{emailSuccess}</p> : <form onSubmit={(event) => void sendEmail(event)}>
                <label htmlFor="sender-name">अर्जदाराचे नाव</label>
                <input id="sender-name" type="text" value={senderName} onChange={(event) => setSenderName(event.target.value)} placeholder="आपले पूर्ण नाव लिहा" maxLength={100} required disabled={submittingEmail} />
                <label htmlFor="email-message">तपशील</label>
                <textarea id="email-message" value={message} onChange={(event) => updateMessage(event.target.value)} placeholder="आपला संदेश येथे लिहा" rows={5} maxLength={2000} required disabled={submittingEmail} />
                <small>{message.trim().split(/\s+/).filter(Boolean).length} / 60 शब्द</small>
                {emailError && <p className="email-form-feedback error" role="alert">{emailError}</p>}
                <div className="email-modal-actions">
                  <button className="email-cancel-button" type="button" onClick={() => { setEmailFormOpen(false); setEmailError(""); }} disabled={submittingEmail}>रद्द करा</button>
                  <button className="email-send-button" type="submit" disabled={submittingEmail}>{submittingEmail ? "पाठवत आहे…" : "ईमेल पाठवा"}</button>
                </div>
              </form>}
          </section>
        </div>
      )}
    </footer>
  );
}
