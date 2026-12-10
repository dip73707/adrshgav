import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, FileText, LogOut, RefreshCw, UsersRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import DevelopmentWorksManagement from "../components/home/DevelopmentWorksManagement";
import NoticesManagement from "../components/home/NoticesManagement";
import { getActiveCertificateTypes } from "../services/certificateTypeApi";
import type { CertificateType } from "../services/certificateTypeApi";
import { clearAuthSession } from "../services/authSession";
import type { AuthSession } from "../services/authSession";
import logo from "../assets/egramsuvidha-logo.svg";
import "./RolePages.css";

type GramSevakPageProps = { session: AuthSession };

export default function GramSevakPage({ session }: GramSevakPageProps) {
  const [certificateTypes, setCertificateTypes] = useState<CertificateType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeSection, setActiveSection] = useState<"overview" | "development" | "notices">("overview");
  const navigate = useNavigate();

  const loadTypes = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError("");
    try {
      setCertificateTypes(await getActiveCertificateTypes(signal));
    } catch (loadError) {
      if (loadError instanceof Error && loadError.name === "AbortError") return;
      setError("दाखला प्रकार लोड करता आले नाहीत.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void Promise.resolve().then(() => {
      if (!controller.signal.aborted) return loadTypes(controller.signal);
      return undefined;
    });
    return () => controller.abort();
  }, [loadTypes]);

  const logout = () => {
    clearAuthSession();
    navigate("/gram-sevak/login", { replace: true });
  };

  return (
    <main className="role-page role-dashboard-page gram-sevak-dashboard">
      <header className="role-dashboard-header">
        <Link className="role-dashboard-brand" to="/"><img src={logo} alt="eGramSuvidha" /></Link>
        <div className="role-dashboard-user"><span><UsersRound /> ग्रामसेवक</span><strong>{session.fullName}</strong><button type="button" onClick={logout}><LogOut /> लॉगआउट</button></div>
      </header>
      <section className="role-dashboard-content">
        <div className="role-dashboard-intro"><p>ग्रामपंचायत कर्मचारी कार्यक्षेत्र</p><h1>ग्रामसेवक डॅशबोर्ड</h1><span>नमस्कार, {session.fullName}. येथे तुमच्या भूमिकेसाठी उपलब्ध माहिती पाहा.</span></div>

        <nav className="gram-sevak-nav" role="tablist" aria-label="ग्रामसेवक विभाग">
          <button type="button" role="tab" aria-selected={activeSection === "overview"} className={activeSection === "overview" ? "active" : ""} onClick={() => setActiveSection("overview")}>डॅशबोर्ड</button>
          <button type="button" role="tab" aria-selected={activeSection === "development"} className={activeSection === "development" ? "active" : ""} onClick={() => setActiveSection("development")}>विकासकाम व्यवस्थापन</button>
          <button type="button" role="tab" aria-selected={activeSection === "notices"} className={activeSection === "notices" ? "active" : ""} onClick={() => setActiveSection("notices")}>सूचना व्यवस्थापन</button>
        </nav>
        {activeSection === "development" ? <DevelopmentWorksManagement token={session.token} /> : activeSection === "notices" ? <NoticesManagement token={session.token} /> : <>
        <div className="gram-sevak-summary">
          <article className="role-summary-card"><span className="role-summary-icon"><UsersRound /></span><div><small>लॉगिन खाते</small><strong>{session.mobileNumber}</strong><span>ग्रामसेवक</span></div></article>
          <article className="role-summary-card"><span className="role-summary-icon"><FileText /></span><div><small>सक्रिय दाखला प्रकार</small><strong>{loading ? "…" : certificateTypes.length}</strong><span>नागरिक अर्ज फॉर्ममध्ये उपलब्ध</span></div></article>
        </div>

        <section className="gram-sevak-panel" aria-labelledby="gram-sevak-work-title">
          <div className="gram-sevak-panel-heading"><div><h2 id="gram-sevak-work-title">कामकाज</h2><p>ग्रामसेवक भूमिकेसाठी उपलब्ध सेवा</p></div><button type="button" onClick={() => void loadTypes()} disabled={loading}><RefreshCw /> दाखले रीफ्रेश करा</button></div>
          <div className="gram-sevak-actions">
            <Link to="/" className="gram-sevak-action-card"><span className="role-summary-icon"><ArrowUpRight /></span><div><strong>मुख्य वेबसाइट उघडा</strong><small>नागरिकांसाठी असलेली ग्रामपंचायत वेबसाइट पाहा.</small></div><ArrowUpRight /></Link>
            <Link to="/" className="gram-sevak-action-card"><span className="role-summary-icon"><FileText /></span><div><strong>सेवा व दाखल्याचा अर्ज</strong><small>सार्वजनिक अर्ज फॉर्मकडे जा.</small></div><ArrowUpRight /></Link>
          </div>
          {error && <p className="gram-sevak-error" role="alert">{error}</p>}
          {!loading && !error && (
            <div className="gram-sevak-certificate-list">
              <h3>सध्या उपलब्ध दाखले</h3>
              {certificateTypes.length === 0 ? <p>सक्रिय दाखला प्रकार उपलब्ध नाहीत.</p> : <ul>{certificateTypes.map((type) => <li key={type.id}><span>{type.nameMarathi}</span><small>{type.nameEnglish}</small></li>)}</ul>}
            </div>
          )}
          <p className="gram-sevak-api-note">अर्ज पडताळणी व ग्रामसेवक कामकाजाच्या यादीसाठी backend मध्ये संबंधित ग्रामसेवक APIs उपलब्ध झाल्यावर ती येथे जोडता येतील.</p>
        </section>
        </>}
      </section>
    </main>
  );
}
