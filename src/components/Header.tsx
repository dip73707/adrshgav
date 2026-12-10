import { Bell, House, Search, UserRound } from "lucide-react";
import { useVillageData } from "./home/VillageDataContext";
import { marathiLocationName, marathiVillageName } from "../utils/marathiVillageDisplay";

export default function Header() {
  const { village } = useVillageData();
  const location = village ? [marathiLocationName(village.taluka), marathiLocationName(village.district), marathiLocationName(village.state), village.pincode].filter(Boolean).join(", ") : "";
  return (
    <header className="site-header dashboard-header">
      <a className="brand" href="/" aria-label="eGram Suvidha home"><span className="brand-mark">◇</span><span>eGramSuvidha</span></a>
      <div className="panchayat-name"><House /><span><strong>ग्रामपंचायत, {marathiVillageName(village?.villageName) || "गावाची माहिती"}</strong><small>{location}</small></span></div>
      <div className="dashboard-search"><Search /><span>माहिती शोधा — उदा. घरपट्टी, दाखला...</span><kbd>Ctrl K</kbd></div>
      <div className="header-actions"><span className="fiscal-year">आर्थिक वर्ष: <b>2026-27</b></span><button type="button">मराठी</button><button type="button">EN</button><span className="notification"><Bell /><i>3</i></span><span className="profile-pill"><UserRound /> नागरिक लॉगिन</span></div>
    </header>
  );
}
