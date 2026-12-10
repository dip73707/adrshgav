import { useEffect, useState } from "react";
import { UserRound } from "lucide-react";
import { useVillageData } from "./VillageDataContext";
import { getVillageOfficials } from "../../services/villageDashboardApi";
import type { VillageOfficial } from "../../services/villageDashboardTypes";
import { marathiDesignation, marathiOfficialName, marathiVillageName } from "../../utils/marathiVillageDisplay";

export default function OfficialsSection(){
 const {village}=useVillageData();const [officials,setOfficials]=useState<VillageOfficial[]>([]);const [loading,setLoading]=useState(true);const [error,setError]=useState("");
 useEffect(()=>{const controller=new AbortController();setLoading(true);setError("");void getVillageOfficials(controller.signal).then(rows=>{if(controller.signal.aborted)return;setOfficials(rows.filter(row=>row.active&&(!village||row.villageId===village.id)));}).catch(e=>{if(!controller.signal.aborted){setOfficials([]);setError(e instanceof Error?e.message:"पदाधिकाऱ्यांची माहिती लोड करता आली नाही.");}}).finally(()=>{if(!controller.signal.aborted)setLoading(false);});return()=>controller.abort();},[village?.id]);
 return <section className="dashboard-card officials-card" aria-labelledby="officials-title"><h2 className="card-heading" id="officials-title"><UserRound/> पदाधिकारी{village&&<small>{marathiVillageName(village.villageName)}</small>}</h2>{loading?<p className="village-public-data-message" role="status">पदाधिकाऱ्यांची माहिती लोड होत आहे…</p>:error?<p className="village-public-data-message" role="status">{error}</p>:officials.length===0?<p className="village-public-data-message">पदाधिकाऱ्यांची माहिती उपलब्ध नाही.</p>:<ul className="official-list">{officials.map(person=>{const name=marathiOfficialName(person.fullName);return <li key={person.id}><i>{name.slice(0,2)}</i><span><b>{name}</b><small>{marathiDesignation(person.designation)}{person.mobileNumber?` · ${person.mobileNumber}`:""}</small></span></li>;})}</ul>}</section>;
}
