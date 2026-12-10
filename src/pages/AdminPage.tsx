import { useState } from "react";
import { LogOut, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import CertificateTypeManager from "../components/home/CertificateTypeManager";
import UserManagement from "../components/home/UserManagement";
import VillageManagement from "../components/home/VillageManagement";
import VillageStatisticsManagement from "../components/home/VillageStatisticsManagement";
import VillageOfficialsManagement from "../components/home/VillageOfficialsManagement";
import { clearAuthSession } from "../services/authSession";
import type { AuthSession } from "../services/authSession";
import logo from "../assets/egramsuvidha-logo.svg";
import "./RolePages.css";

type AdminPageProps = { session: AuthSession };

export default function AdminPage({ session }: AdminPageProps) {
  const [activeSection, setActiveSection] = useState<"certificates" | "users" | "villages" | "statistics" | "officials">("certificates");
  const navigate = useNavigate();
  const logout = () => {
    clearAuthSession();
    navigate("/admin/login", { replace: true });
  };

  return (
    <main className="role-page role-dashboard-page">
      <header className="role-dashboard-header">
        <Link className="role-dashboard-brand" to="/"><img src={logo} alt="eGramSuvidha" /></Link>
        <div className="role-dashboard-user"><span><ShieldCheck /> प्रशासक</span><strong>{session.fullName}</strong><button type="button" onClick={logout}><LogOut /> लॉगआउट</button></div>
      </header>
      <section className="role-dashboard-content">
        <div className="role-dashboard-intro"><p>प्रशासकीय कार्यक्षेत्र</p><h1>प्रशासक डॅशबोर्ड</h1><span>दाखला प्रकार आणि ग्रामसेवक खात्यांचे व्यवस्थापन करा.</span></div>
        <nav className="admin-dashboard-nav" role="tablist" aria-label="प्रशासक व्यवस्थापन विभाग">
          <button type="button" role="tab" aria-selected={activeSection === "certificates"} className={activeSection === "certificates" ? "active" : ""} onClick={() => setActiveSection("certificates")}>दाखला प्रकार व्यवस्थापन</button>
          <button type="button" role="tab" aria-selected={activeSection === "users"} className={activeSection === "users" ? "active" : ""} onClick={() => setActiveSection("users")}>ग्रामसेवक खाते व्यवस्थापन</button>
          <button type="button" role="tab" aria-selected={activeSection === "villages"} className={activeSection === "villages" ? "active" : ""} onClick={() => setActiveSection("villages")}>गाव व्यवस्थापन</button>
          <button type="button" role="tab" aria-selected={activeSection === "statistics"} className={activeSection === "statistics" ? "active" : ""} onClick={() => setActiveSection("statistics")}>गावाची आकडेवारी</button>
          <button type="button" role="tab" aria-selected={activeSection === "officials"} className={activeSection === "officials" ? "active" : ""} onClick={() => setActiveSection("officials")}>गावाचे पदाधिकारी</button>
        </nav>
        {activeSection === "certificates" ? <CertificateTypeManager token={session.token} /> : activeSection === "users" ? <UserManagement token={session.token} /> : activeSection === "villages" ? <VillageManagement token={session.token} /> : activeSection === "statistics" ? <VillageStatisticsManagement token={session.token} /> : <VillageOfficialsManagement token={session.token} />}
      </section>
    </main>
  );
}
