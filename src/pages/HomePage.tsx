import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import HeroBanner from "../components/home/HeroBanner";
import LatestNotices from "../components/home/LatestNotices";
import VillageStatistics from "../components/home/VillageStatistics";
import OfficialsSection from "../components/home/OfficialsSection";
import DevelopmentSection from "../components/home/DevelopmentSection";
import villageImage from "../assets/egramsuvidha-public-assets/images/village-banner.jpg";
import GallerySection from "../components/home/GallerySection";
import AwardsSection from "../components/home/AwardsSection";
import ImportantLinks from "../components/home/ImportantLinks";
import NewsTicker from "../components/home/NewsTicker";
import GovernmentSchemesPage from "../components/home/GovernmentSchemesPage";
import TaxPaymentPage from "../components/home/TaxPaymentPage";
import ServiceApplicationsPage from "../components/home/ServiceApplicationsPage";
import CertificatesPage from "../components/home/CertificatesPage";
import { VillageDataProvider, useVillageData } from "../components/home/VillageDataContext";
import { marathiLocationName, marathiVillageName } from "../utils/marathiVillageDisplay";
import "./Home/HomePage.css";

function HomePage() {
  return <VillageDataProvider><HomePageContent /></VillageDataProvider>;
}

function VillageInfoStrip() {
  const { village, loading, error } = useVillageData();
  if (!village) return <div className={`village-public-strip ${loading ? "is-loading" : "is-unavailable"}`} role="status">{loading ? "गावाची माहिती लोड होत आहे..." : error || "गावाची माहिती उपलब्ध नाही."}</div>;

  const location = [village.taluka && `ता. ${marathiLocationName(village.taluka)}`, village.district && `जि. ${marathiLocationName(village.district)}`, village.state && marathiLocationName(village.state), village.pincode && `पिन ${village.pincode}`].filter(Boolean).join(" · ");
  return (
    <aside className="village-public-strip" aria-label="गावाची माहिती">
      <strong>{marathiVillageName(village.villageName)}</strong>
      {location && <span>{location}</span>}
    </aside>
  );
}

function HomePageContent() {
  const { village } = useVillageData();
  const navigate = useNavigate();
  const [page, setPage] = useState<"home" | "village" | "schemes" | "services" | "tax" | "certificates">("home");
  return (
    <main className={`dashboard${page !== "home" ? " village-view-active" : ""}${page === "schemes" ? " schemes-view-active" : ""}`}>
      <section className={`dashboard-screen homepage-screen-one${page === "village" ? " village-view-screen" : ""}${page === "schemes" ? " schemes-view-screen" : ""}${page === "tax" ? " tax-view-screen" : ""}${page === "services" ? " service-applications-screen" : ""}${page === "certificates" ? " certificates-screen" : ""}`} aria-label={page === "home" ? "Dashboard overview" : page === "village" ? "Village information" : page === "schemes" ? "Government schemes" : page === "services" ? "Services and applications" : page === "certificates" ? "Certificates" : "Tax payment"}>
        {page === "home" ? (
          <div className="dashboard-content">
            <div className="hero-with-navigation">
              <HeroBanner />
              <div className="hero-navigation">
                <Navbar page={page} onNavigate={setPage} />
              </div>
            </div>
            <div className="home-information dashboard-panels">
              <LatestNotices onViewAll={() => navigate("/notices")} />
              <VillageStatistics />
              <ImportantLinks />
            </div>
          </div>
        ) : page === "village" ? (
          <>
          <div className="dashboard-top"><Navbar page={page} onNavigate={setPage} /><VillageInfoStrip /></div>
          <div className="village-info-page" id="village-info">
            <header className="village-info-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(255,255,255,.94), rgba(255,255,255,.5) 48%, transparent), url(${villageImage})` }}>
              <div><h1>{village ? `${marathiVillageName(village.villageName)} गावाची माहिती` : "गावाची माहिती"}</h1><p>समृद्ध गाव, प्रगतिशील ग्रामपंचायत</p></div>
            </header>
            <div className="village-info-grid">
              <section className="dashboard-card village-info-about">
                <h2 className="card-heading">गावाचा परिचय</h2>
                <img src={villageImage} alt={village ? `${marathiVillageName(village.villageName)} गावाचे दृश्य` : "गावाचे दृश्य"} />
                <div className="village-info-details">
                  <p>{village?.description?.trim() || (village ? "गावाचा परिचय ग्रामपंचायत प्रशासनाकडून अद्याप नोंदवलेला नाही." : "गावाची माहिती लोड होत आहे.")}</p>
                </div>
              </section>
              <OfficialsSection />
              <VillageStatistics />
              <DevelopmentSection />
            </div>
          </div>
          </>
        ) : page === "schemes" ? (
          <>
          <div className="dashboard-top"><Navbar page={page} onNavigate={setPage} /><VillageInfoStrip /></div>
          <GovernmentSchemesPage />
          </>
        ) : page === "services" ? (
          <>
          <div className="dashboard-top"><Navbar page={page} onNavigate={setPage} /><VillageInfoStrip /></div>
          <ServiceApplicationsPage />
          </>
        ) : page === "certificates" ? (
          <>
          <div className="dashboard-top"><Navbar page={page} onNavigate={setPage} /><VillageInfoStrip /></div>
          <CertificatesPage />
          </>
        ) : (
          <>
          <div className="dashboard-top"><Navbar page={page} onNavigate={setPage} /><VillageInfoStrip /></div>
          <TaxPaymentPage />
          </>
        )}
      </section>

      <section className="dashboard-screen homepage-screen-two" aria-label="Development and community dashboard">
        <div className="dashboard-content dashboard-content-two">
          <DevelopmentSection />
          <div className="screen-two-panels">
            <GallerySection />
            <AwardsSection />
          </div>
          <NewsTicker />
        </div>
        <Footer />
      </section>
    </main>
  );
}

export default HomePage;



