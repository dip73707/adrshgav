import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ArrowLeft, LogIn, ShieldCheck, UsersRound } from "lucide-react";
import { login } from "../services/certificateTypeApi";
import { getAuthSession, saveAuthSession } from "../services/authSession";
import type { AppRole } from "../services/authSession";
import logo from "../assets/egramsuvidha-logo.svg";
import "./RolePages.css";

type RoleLoginPageProps = { role: AppRole };

export default function RoleLoginPage({ role }: RoleLoginPageProps) {
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const existingSession = getAuthSession();
  const rolePath = role === "ADMIN" ? "/admin" : "/gram-sevak";

  if (existingSession?.role === role) return <Navigate to={rolePath} replace />;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await login({ mobileNumber: mobileNumber.trim(), password });
      if (response.role !== role) {
        setError(role === "ADMIN"
          ? "या मोबाईल क्रमांकासाठी ADMIN प्रवेश उपलब्ध नाही."
          : "या मोबाईल क्रमांकासाठी ग्रामसेवक प्रवेश उपलब्ध नाही.");
        return;
      }
      saveAuthSession(response);
      navigate(rolePath, { replace: true });
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "लॉगिन करता आले नाही. मोबाईल क्रमांक आणि पासवर्ड तपासा.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="role-page role-login-page">
      <header className="role-page-header">
        <Link to="/" aria-label="मुख्य वेबसाइटवर परत जा"><img src={logo} alt="eGramSuvidha" /></Link>
        <Link className="role-public-link" to="/"><ArrowLeft /> मुख्य वेबसाइट</Link>
      </header>
      <section className="role-login-card" aria-labelledby="role-login-title">
        <div className={`role-login-icon ${role === "ADMIN" ? "admin" : "gram-sevak"}`}>
          {role === "ADMIN" ? <ShieldCheck /> : <UsersRound />}
        </div>
        <p className="role-eyebrow">eGramSuvidha सुरक्षित प्रवेश</p>
        <h1 id="role-login-title">{role === "ADMIN" ? "प्रशासक लॉगिन" : "ग्रामसेवक लॉगिन"}</h1>
        <p className="role-login-subtitle">आपल्या खात्याच्या मोबाईल क्रमांकाने आणि पासवर्डने लॉगिन करा.</p>
        <form className="role-login-form" onSubmit={handleSubmit}>
          <label htmlFor="role-mobile">मोबाईल क्रमांक</label>
          <input id="role-mobile" type="tel" value={mobileNumber} onChange={(event) => setMobileNumber(event.target.value)} inputMode="numeric" autoComplete="username" pattern="[0-9]{10}" maxLength={10} placeholder="10 अंकी मोबाईल क्रमांक" required />
          <label htmlFor="role-password">पासवर्ड</label>
          <input id="role-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" minLength={8} required />
          {error && <p className="role-login-error" role="alert">{error}</p>}
          <button type="submit" disabled={loading}><LogIn /> {loading ? "लॉगिन होत आहे..." : "लॉगिन करा"}</button>
        </form>
        <p className="role-login-help">खाते नसेल किंवा लॉगिन होत नसेल तर ग्रामपंचायत प्रशासकाशी संपर्क साधा.</p>
      </section>
    </main>
  );
}
