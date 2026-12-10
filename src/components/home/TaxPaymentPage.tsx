import { useEffect, useState } from "react";
import { Check, CircleHelp, Info, Phone, Send, Volume2 } from "lucide-react";
import villageBanner from "../../assets/egramsuvidha-public-assets/images/village-banner.jpg";

export default function TaxPaymentPage() {
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  const [availabilityNoticeOpen, setAvailabilityNoticeOpen] = useState(true);

  useEffect(() => {
    if (!availabilityNoticeOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAvailabilityNoticeOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [availabilityNoticeOpen]);

  return (
    <div className="tax-payment-page">
      <header className="tax-payment-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(13,144,70,.95), rgba(61,185,84,.84) 43%, rgba(126,214,96,.4)), url(${villageBanner})` }}>
        <div><h1>कर भरणा</h1><p>आपल्या गावाचा विकास, आपले योगदान...</p><span /></div>
      </header>
      <section className="tax-payment-panel" aria-label="कर भरणा प्रक्रिया">
        <div className="tax-steps"><div className={step === 1 ? "current" : step > 1 ? "complete" : ""}><b>{step > 1 ? <Check /> : "1"}</b>मोबाईल</div><div className={step === 2 ? "current" : step > 2 ? "complete" : ""}><b>{step > 2 ? <Check /> : "2"}</b>OTP</div><div className={step === 3 ? "current" : ""}><b>3</b>भरणा</div></div>
        <div className="tax-step-content">
          <div className="tax-phone-art"><div className="tax-leaf leaf-one" /><div className="tax-leaf leaf-two" /><div className="phone-device"><div className="phone-speaker" /><div className="phone-check"><Check /></div><b>{step === 1 ? "मोबाईल नंबर\nव्हेरिफाय करा" : step === 2 ? "OTP\nपडताळणी करा" : "कर भरा\nऑनलाईन"}</b><small>सुरक्षित सेवा</small></div></div>
          <div className="tax-form">
            {step === 1 ? <><h2>मोबाईल नंबर टाका</h2><p>आपला नोंदणीकृत मोबाईल नंबर प्रविष्ट करा आणि OTP द्वारे पडताळणी करा.</p><label><Phone /><input inputMode="numeric" maxLength={10} value={mobile} onChange={(event) => setMobile(event.target.value.replace(/\D/g, ""))} placeholder="मोबाईल नंबर प्रविष्ट करा" aria-label="मोबाईल नंबर" /></label><button onClick={() => setStep(2)} disabled={mobile.length !== 10}><Send /> OTP पाठवा</button><small><Info /> नोंदणीकृत मोबाईल नंबरवरच OTP पाठवला जाईल.</small></> : step === 2 ? <><h2>OTP पडताळणी करा</h2><p>{mobile} या क्रमांकावर पाठवलेला OTP प्रविष्ट करा.</p><label><input inputMode="numeric" maxLength={6} placeholder="6 अंकी OTP प्रविष्ट करा" aria-label="OTP" /></label><button onClick={() => setStep(3)}><Check /> OTP पडताळा</button><small><Info /> OTP प्राप्त न झाल्यास पुन्हा पाठवा.</small></> : <><h2>मालमत्ता तपशील</h2><p>मोबाईल पडताळणी पूर्ण झाली. कर भरण्यासाठी मालमत्ता क्रमांक प्रविष्ट करा.</p><label><input placeholder="मालमत्ता क्रमांक" aria-label="मालमत्ता क्रमांक" /></label><button><Send /> कर तपशील पहा</button><small><Info /> सुरक्षित ग्रामपंचायत कर भरणा सेवा.</small></>}
          </div>
        </div>
      </section>
      <div className="tax-notice"><Volume2 /><strong>महत्त्वाची सूचना :</strong><i /> कर भरणा करण्यासाठी अधिकृत संकेतस्थळाचाच वापर करा.<a href="#notices">सर्व सूचना पहा →</a></div>
      <span className="tax-help" aria-label="मदत"><CircleHelp /></span>
      {availabilityNoticeOpen && <div className="tax-availability-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setAvailabilityNoticeOpen(false); }}>
        <section className="tax-availability-dialog" role="alertdialog" aria-modal="true" aria-labelledby="tax-availability-title" aria-describedby="tax-availability-message">
          <span className="tax-availability-icon"><Info /></span>
          <p>महत्त्वाची सूचना</p>
          <h2 id="tax-availability-title">कर भरणा प्रणाली सध्या उपलब्ध नाही</h2>
          <div id="tax-availability-message">ही प्रणाली सध्या उपलब्ध नाही. आम्ही लवकरच ही सुविधा सुरू करणार आहोत. कृपया नंतर पुन्हा भेट द्या.</div>
          <button type="button" onClick={() => setAvailabilityNoticeOpen(false)}>ठीक आहे</button>
        </section>
      </div>}
    </div>
  );
}
