import { useState } from "react";
import { ArrowRight, Check, ChevronRight, CircleHelp, FileText, Grid2X2, Home, Megaphone, UsersRound, Star, Droplets, Sprout, Tractor, ShieldCheck, Sun, Milk, Stethoscope, HeartPulse, Baby, HandHeart, BriefcaseMedical, BookOpen, GraduationCap, WalletCards, Laptop, ClipboardCheck, BadgeCheck, Phone, Mail, MapPin } from "lucide-react";
import villageBanner from "../../assets/egramsuvidha-public-assets/images/village-banner.jpg";
import homeImage from "../../assets/egramsuvidha-public-assets/images/gram-panchayat-building.jpg";
import farmImage from "../../assets/egramsuvidha-public-assets/images/fields.jpg";
import waterImage from "../../assets/egramsuvidha-public-assets/images/water-tank.jpg";
import treeImage from "../../assets/egramsuvidha-public-assets/images/village-tree.jpg";
import solarImage from "../../assets/egramsuvidha-public-assets/images/playground.jpg";
import schoolImage from "../../assets/egramsuvidha-public-assets/images/school.jpg";
import hallImage from "../../assets/egramsuvidha-public-assets/images/community-hall.jpg";
import governmentEmblem from "../../assets/egramsuvidha-public-assets/icons/government-emblem.png";

const categories = ["केंद्र शासनाच्या योजना", "राज्य शासनाच्या योजना", "कृषी व शेतकरी योजना", "महिला व बालकल्याण योजना", "शिक्षण योजना", "आरोग्य योजना", "इतर योजना"];
const stateSchemes = [
  { name: "माझी मुलगी शिक्षण योजना", image: schoolImage },
  { name: "घरकुल योजना", image: homeImage },
  { name: "शेती पंप योजना", image: farmImage },
  { name: "आरोग्य सहाय्य योजना", image: hallImage },
];
const generalSchemes = [
  { name: "प्रधानमंत्री आवास योजना", desc: "सर्वांसाठी घरकुल योजना", image: homeImage },
  { name: "प्रधानमंत्री किसान सन्मान निधी", desc: "शेतकऱ्यांना वार्षिक ₹6,000 अनुदान", image: farmImage },
  { name: "जल जीवन मिशन", desc: "प्रत्येक घराला नळाद्वारे पाणी", image: waterImage },
  { name: "महिला आर्थिक सहाय्य योजना", desc: "महिलांसाठी आर्थिक मदत", image: treeImage },
  { name: "हर घर हरित योजना", desc: "पर्यावरण संवर्धनासाठी उपक्रम", image: villageBanner },
  { name: "सौर ऊर्जा योजना", desc: "घरगुती सौर योजनेसाठी लाभ", image: solarImage },
];
const agricultureSchemes = [
  { name: "पीएम किसान सन्मान निधी", desc: "प्रति वर्ष ₹6,000 चा लाभ", image: farmImage, Icon: Tractor },
  { name: "ठिबक व तुषार सिंचन योजना", desc: "शेतीसाठी जलसंवर्धन", image: waterImage, Icon: Droplets },
  { name: "पिक विमा योजना", desc: "नुकसान भरपाईसाठी संरक्षण", image: treeImage, Icon: ShieldCheck },
  { name: "गाय-म्हैस खरेदी अनुदान", desc: "दुग्ध व्यवसायासाठी मदत", image: hallImage, Icon: Milk },
  { name: "सौर पंप योजना", desc: "शेतकऱ्यांसाठी सौर ऊर्जा", image: solarImage, Icon: Sun },
  { name: "सेंद्रिय शेती योजना", desc: "शाश्वत शेतीला प्रोत्साहन", image: farmImage, Icon: Sprout },
];
const womenSchemes = [
  { name: "लेक लाडकी योजना", desc: "मुलींच्या शिक्षणासाठी आर्थिक सहाय्य.", image: schoolImage },
  { name: "मुख्यमंत्री माझी लाडकी बहीण योजना", desc: "पात्र महिलांसाठी आर्थिक मदत.", image: treeImage },
  { name: "प्रधानमंत्री मातृ वंदना योजना", desc: "गर्भवती व स्तनदा मातांसाठी सहाय्य.", image: villageBanner },
  { name: "सुकन्या समृद्धी योजना", desc: "मुलींच्या भविष्यासाठी बचत.", image: schoolImage },
  { name: "अंगणवाडी सेवा", desc: "पोषण, आरोग्य व पूर्वप्राथमिक शिक्षण.", image: hallImage },
  { name: "महिला स्वयं-सहायता गट", desc: "बचत गट व स्वयंरोजगार मार्गदर्शन.", image: farmImage },
];
const healthSchemes = [
  { name: "आयुष्मान भारत योजना", desc: "सर्वांसाठी मोफत आरोग्य उपचार.", Icon: Stethoscope, tone: "doctor" },
  { name: "मुख्यमंत्री आरोग्य योजना", desc: "गरजू कुटुंबांसाठी आरोग्य सुरक्षा.", Icon: HeartPulse, tone: "family" },
  { name: "जननी सुरक्षा योजना", desc: "गर्भवती महिलांसाठी विशेष सुविधा.", Icon: Baby, tone: "mother" },
  { name: "वृद्धापकाळ आरोग्य योजना", desc: "ज्येष्ठ नागरिकांसाठी आरोग्य सेवा.", Icon: HandHeart, tone: "senior" },
  { name: "रक्तदान प्रोत्साहन योजना", desc: "रक्तदान करा, जीवन वाचवा.", Icon: Droplets, tone: "blood" },
  { name: "सार्वजनिक औषधालय", desc: "सर्वांसाठी परवडणारी औषधे उपलब्ध.", Icon: BriefcaseMedical, tone: "medicine" },
];
const educationSchemes = [
  { name: "शिष्यवृत्ती योजना", desc: "विद्यार्थ्यांसाठी शिष्यवृत्ती योजना.", Icon: GraduationCap, tone: "scholarship" },
  { name: "प्रवेश प्रक्रिया", desc: "शैक्षणिक प्रवेश प्रक्रियेची माहिती.", Icon: BookOpen, tone: "admission" },
  { name: "शैक्षणिक कर्ज", desc: "उच्च शिक्षणासाठी शैक्षणिक कर्ज.", Icon: WalletCards, tone: "loan" },
  { name: "विद्यार्थी योजना", desc: "विद्यार्थ्यांसाठी विविध योजना.", Icon: Laptop, tone: "student" },
  { name: "परीक्षा व निकाल", desc: "परीक्षा व निकालांची माहिती.", Icon: ClipboardCheck, tone: "exam" },
  { name: "योजनेची स्थिती", desc: "आपल्या अर्जाची स्थिती पहा.", Icon: BadgeCheck, tone: "status" },
];

const schemeLinks: Record<string, string> = {
  "माझी मुलगी शिक्षण योजना": "https://mahadbt.maharashtra.gov.in/",
  "घरकुल योजना": "https://pmayg.nic.in/",
  "शेती पंप योजना": "https://portal.mahadiscom.in/solar_MTSKPY/index.php",
  "आरोग्य सहाय्य योजना": "https://www.jeevandayee.gov.in/",
  "प्रधानमंत्री आवास योजना": "https://pmayg.nic.in/",
  "प्रधानमंत्री किसान सन्मान निधी": "https://pmkisan.gov.in/",
  "जल जीवन मिशन": "https://jaljeevanmission.gov.in/",
  "महिला आर्थिक सहाय्य योजना": "https://ladakibahin.maharashtra.gov.in/",
  "हर घर हरित योजना": "https://majhivasundhara.in/mar/majhi-vasundhara-abhiyan",
  "सौर ऊर्जा योजना": "https://pmsuryaghar.gov.in/",
  "पीएम किसान सन्मान निधी": "https://pmkisan.gov.in/",
  "ठिबक व तुषार सिंचन योजना": "https://mahadbt.maharashtra.gov.in/Farmer/Agrilogin/Agrilogin",
  "पिक विमा योजना": "https://pmfby.gov.in/",
  "गाय-म्हैस खरेदी अनुदान": "https://ah.maharashtra.gov.in/",
  "सौर पंप योजना": "https://portal.mahadiscom.in/solar_MTSKPY/index.php",
  "सेंद्रिय शेती योजना": "https://mahadbt.maharashtra.gov.in/Farmer/Agrilogin/Agrilogin",
  "लेक लाडकी योजना": "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202310301153280030.pdf",
  "मुख्यमंत्री माझी लाडकी बहीण योजना": "https://ladakibahin.maharashtra.gov.in/",
  "प्रधानमंत्री मातृ वंदना योजना": "https://pmmvy.wcd.gov.in/",
  "सुकन्या समृद्धी योजना": "https://www.indiapost.gov.in/banking-services/savings",
  "अंगणवाडी सेवा": "https://poshantracker.in/",
  "महिला स्वयं-सहायता गट": "https://umed.in/",
  "आयुष्मान भारत योजना": "https://beneficiary.nha.gov.in/",
  "मुख्यमंत्री आरोग्य योजना": "https://www.jeevandayee.gov.in/",
  "जननी सुरक्षा योजना": "https://nhm.gov.in/index1.php?lang=1&level=3&sublinkid=841&lid=308",
  "वृद्धापकाळ आरोग्य योजना": "https://nhm.gov.in/index1.php?lang=1&level=2&sublinkid=967&lid=49",
  "रक्तदान प्रोत्साहन योजना": "https://eraktkosh.mohfw.gov.in/",
  "सार्वजनिक औषधालय": "https://janaushadhi.gov.in/",
  "शिष्यवृत्ती योजना": "https://scholarships.gov.in/All-Scholarships",
  "प्रवेश प्रक्रिया": "https://cetcell.mahacet.org/",
  "शैक्षणिक कर्ज": "https://pmvidyalaxmi.co.in/",
  "विद्यार्थी योजना": "https://mahadbt.maharashtra.gov.in/",
  "परीक्षा व निकाल": "https://mahresult.nic.in/",
  "योजनेची स्थिती": "https://mahadbt.maharashtra.gov.in/",
};

function getSchemeLink(name: string): string {
  return schemeLinks[name] ?? "https://www.myscheme.gov.in/";
}

export default function GovernmentSchemesPage() {
  const [selectedCategory, setSelectedCategory] = useState(1);
  const isAgriculture = selectedCategory === 2;
  const isGeneral = selectedCategory === 0;
  const isWomen = selectedCategory === 3;
  const isHealth = selectedCategory === 5;
  const isEducation = selectedCategory === 4;
  const title = isAgriculture ? "कृषी व शेतकरी योजना" : isWomen ? "महिला व बालकल्याण योजना" : isHealth ? "आरोग्य योजना" : isEducation ? "शिक्षण योजना" : isGeneral ? "शासकीय योजना" : categories[selectedCategory];
  const heroImage = isAgriculture ? farmImage : villageBanner;

  return (
    <div className={`schemes-page${isAgriculture ? " schemes-page-agriculture" : ""}${isGeneral ? " schemes-page-general" : ""}${isWomen ? " schemes-page-women" : ""}${isHealth ? " schemes-page-health" : ""}${isEducation ? " schemes-page-education" : ""}`} id="government-schemes">
      <header className="schemes-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(255,255,255,.96), rgba(255,255,255,.72) 35%, transparent 68%), url(${heroImage})` }}>
        <div><h1>{title}</h1><p>{isAgriculture ? "शेतकऱ्यांच्या समृद्धीसाठी शासनाची साथ..." : isWomen ? "महिला सक्षमीकरण, बालकांचे आरोग्य आणि उज्ज्वल भविष्य" : isHealth ? "सर्वांसाठी आरोग्यदायी जीवन, निरोगी महाराष्ट्र..." : isEducation ? "शिक्षण हेच उज्ज्वल भविष्याची गुरुकिल्ली..." : isGeneral ? "सर्वांसाठी विकास, सर्वांच्या प्रगतीसाठी योजना" : "योजनांचा लाभ प्रत्येकापर्यंत..."}</p><span /></div><strong>{isAgriculture ? "“ शेती समृद्ध तर गाव समृद्ध ”" : isWomen ? "महिला आणि बालकांचे सशक्त भविष्य" : isHealth ? "सुदृढ नागरिक, समृद्ध महाराष्ट्र" : isEducation ? "विद्यार्थ्यांचे उज्ज्वल भविष्य" : "“ सशक्त ग्राम, समृद्ध भारत ”"}</strong>
      </header>
      <div className="schemes-breadcrumb"><Home /><span>मुखपृष्ठ</span><ChevronRight /><span>शासकीय योजना</span><ChevronRight /><strong>{isGeneral ? "सर्व योजना" : title}</strong></div>
      <div className="schemes-layout">
        <aside className="schemes-sidebar">
          <h2><Grid2X2 /> शासकीय योजना</h2>
          <ul>{categories.map((category, index) => <li key={category}><button className={selectedCategory === index ? "selected" : ""} onClick={() => setSelectedCategory(index)}><UsersRound /><span>{category}</span><ChevronRight /></button></li>)}</ul>
          <div className="schemes-promo"><b>{isAgriculture ? "शेती हीच" : isHealth ? "आरोग्य हीच" : "माहिती हवी आहे?"}<br />{isAgriculture ? "समृद्धीची गुरुकिल्ली!" : isHealth ? "खरी संपत्ती!" : ""}</b><span>{isAgriculture || isHealth ? "" : "संपर्क करा →"}</span><Sprout /></div>
        </aside>

        <section className="featured-schemes">
          {isWomen ? <>
            <h2 className="women-section-heading"><UsersRound /> महिला व बालकल्याण योजना <span>शासकीय योजना <ChevronRight /> महिला व बालकल्याण योजना</span></h2>
            <div className="women-scheme-grid">{womenSchemes.map((scheme) => <article className="women-scheme-card" key={scheme.name}><img src={scheme.image} alt="" /><div><h2><a className="scheme-title-link" href={getSchemeLink(scheme.name)} target="_blank" rel="noopener noreferrer">{scheme.name}</a></h2><p>{scheme.desc}</p><a href={getSchemeLink(scheme.name)} target="_blank" rel="noopener noreferrer">अधिक माहिती <ArrowRight /></a></div></article>)}</div>
            <div className="women-bottom-row"><section className="women-notice"><Megaphone /><strong>महत्त्वाची सूचना :</strong><i /><span>योजनांची पात्रता व आवश्यक कागदपत्रांची माहिती संबंधित शासकीय कार्यालयात तपासावी.</span></section><section className="women-contact"><CircleHelp /><div><b>मदत व संपर्क :</b><span>ग्रामपंचायत कार्यालयाशी संपर्क साधा.</span></div></section></div>
          </> : isHealth ? <>
            <h2 className="health-section-heading"><Stethoscope /> आरोग्य योजना <span>शासकीय योजना <ChevronRight /> आरोग्य योजना</span></h2>
            <div className="health-scheme-grid">{healthSchemes.map(({ name, desc, Icon, tone }) => <article className="health-scheme-card" key={name}><div className={`health-scheme-art ${tone}`}><Icon /></div><div><h2><a className="scheme-title-link" href={getSchemeLink(name)} target="_blank" rel="noopener noreferrer">{name}</a></h2><p>{desc}</p><a href={getSchemeLink(name)} target="_blank" rel="noopener noreferrer">अधिक माहिती <ArrowRight /></a></div></article>)}</div>
            <div className="health-bottom-row"><section className="health-notice"><Megaphone /><strong>महत्त्वाची सूचना :</strong><i /><span>आरोग्य योजनांचा लाभ घेण्यासाठी जवळच्या आरोग्य केंद्राशी संपर्क साधा.</span></section><section className="health-contact"><CircleHelp /><div><b>मदत व संपर्क :</b><span>जिल्हा आरोग्य अधिकारी कार्यालय, महाराष्ट्र</span></div></section></div>
          </> : isEducation ? <>
            <h2 className="education-section-heading"><BookOpen /> शिक्षण योजना <span>शासकीय योजना <ChevronRight /> शिक्षण योजना</span></h2>
            <div className="education-scheme-grid">{educationSchemes.map(({ name, desc, Icon, tone }) => <article className="education-scheme-card" key={name}><div className={`education-scheme-art ${tone}`}><Icon /></div><div><h2><a className="scheme-title-link" href={getSchemeLink(name)} target="_blank" rel="noopener noreferrer">{name}</a></h2><p>{desc}</p><a href={getSchemeLink(name)} target="_blank" rel="noopener noreferrer">अधिक माहिती <ArrowRight /></a></div></article>)}</div>
          </> : isEducation ? <>
            <h2 className="education-section-heading"><BookOpen /> शिक्षण योजना <span>शासकीय योजना <ChevronRight /> शिक्षण योजना</span></h2>
            <div className="education-scheme-grid">{educationSchemes.map(({ name, desc, Icon, tone }) => <article className="education-scheme-card" key={name}><div className={`education-scheme-art ${tone}`}><Icon /></div><div><h2><a className="scheme-title-link" href={getSchemeLink(name)} target="_blank" rel="noopener noreferrer">{name}</a></h2><p>{desc}</p><a href={getSchemeLink(name)} target="_blank" rel="noopener noreferrer">अधिक माहिती <ArrowRight /></a></div></article>)}</div>
          </> : isAgriculture ? <>
            <h2 className="agri-section-heading"><Sprout /> कृषी व शेतकरी योजना <a href="#all-schemes">सर्व योजना पहा <ArrowRight /></a></h2>
            <div className="agri-scheme-grid">{agricultureSchemes.map(({ name, desc, image, Icon }) => <article className="agri-scheme-card" key={name}><img src={image} alt="" /><Icon className="agri-card-symbol" /><h3><a className="scheme-title-link" href={getSchemeLink(name)} target="_blank" rel="noopener noreferrer">{name}</a></h3><p>{desc}</p><a href={getSchemeLink(name)} target="_blank" rel="noopener noreferrer">अधिक माहिती <ArrowRight /></a></article>)}</div>
          </> : isGeneral ? <>
            <h2 className="agri-section-heading"><Megaphone /> प्रमुख शासकीय योजना <a href="#all-schemes">सर्व योजना पहा <ArrowRight /></a></h2>
            <div className="general-scheme-grid">{generalSchemes.map((scheme) => <article className="general-scheme-card" key={scheme.name}><img src={scheme.image} alt="" /><div><h3><a className="scheme-title-link" href={getSchemeLink(scheme.name)} target="_blank" rel="noopener noreferrer">{scheme.name}</a></h3><p>{scheme.desc}</p><a href={getSchemeLink(scheme.name)} target="_blank" rel="noopener noreferrer">अधिक माहिती <ArrowRight /></a></div></article>)}</div>
          </> : <>
            <section className="state-scheme-feature">
              <h2><FileText /> {title} <a href="#all-schemes">सर्व योजना पहा <ArrowRight /></a></h2>
              <div className="state-scheme-content"><div className="state-emblem"><img src={governmentEmblem} alt="महाराष्ट्र शासनाचे राजचिन्ह" /><b>महाराष्ट्र शासन</b></div><div className="state-copy"><h3><a className="scheme-title-link" href={getSchemeLink("मुख्यमंत्री माझी लाडकी बहीण योजना")} target="_blank" rel="noopener noreferrer">माझी लाडकी बहीण योजना</a></h3><p>राज्यातील महिलांसाठी आर्थिक सशक्तीकरणाची महत्त्वपूर्ण योजना.</p><a href={getSchemeLink("मुख्यमंत्री माझी लाडकी बहीण योजना")} target="_blank" rel="noopener noreferrer">अधिक माहिती <ArrowRight /></a></div><img className="state-scheme-photo" src={villageBanner} alt="गावातील समुदाय" /></div>
            </section>
            <section className="other-schemes"><h2><Star /> प्रमुख राज्य शासनाच्या योजना</h2><div className="scheme-cards">{stateSchemes.map((scheme) => <article className="scheme-card" key={scheme.name}><div className="scheme-thumb"><img src={scheme.image} alt="" /></div><h3><a className="scheme-title-link" href={getSchemeLink(scheme.name)} target="_blank" rel="noopener noreferrer">{scheme.name}</a></h3><a href={getSchemeLink(scheme.name)} target="_blank" rel="noopener noreferrer">अधिक माहिती <ArrowRight /></a></article>)}</div></section>
          </>}
        </section>

        <aside className="schemes-help">
          <section><h2><Megaphone /> {isAgriculture ? "महत्त्वाच्या सूचना" : isEducation ? "महत्त्वाच्या सूचना" : "योजनांविषयी महत्त्वाची माहिती"}</h2><ul>{(isAgriculture ? ["पीएम किसान योजनेचा 18 वा हप्ता लवकरच जमा होणार आहे.", "पिक विमा योजनेसाठी ऑनलाईन अर्ज सुरू आहेत.", "माती परीक्षण शिबिराचे आयोजन."] : isEducation ? ["शिष्यवृत्ती अर्ज करण्याची अंतिम तारीख : 31 डिसेंबर 2026", "मुक्त शिक्षण योजनांचे नवीन नियम लागू", "शैक्षणिक कर्जासाठी ऑनलाईन अर्ज सुरू"] : ["योजनेचा लाभ घेण्यासाठी ऑनलाइन अर्ज करा", "आवश्यक कागदपत्रांची सूची येथे पहा", "योजनेची पात्रता व अटी जाणून घ्या"]).map((item) => <li key={item}><Check />{item}</li>)}</ul><a href="#scheme-details"><FileText />{isAgriculture || isEducation ? "सर्व सूचना पहा" : "योजनांची संपूर्ण माहिती पहा"} <ArrowRight /></a></section>
          {isEducation ? <section className="education-contact-card"><h2><CircleHelp /> संपर्क माहिती</h2><p><Phone />+91 98765 43210</p><p><Mail />education@maharashtra.gov.in</p><p><MapPin />जिल्हा शिक्षण अधिकारी कार्यालय, महाराष्ट्र</p></section> : <section className="schemes-helpline"><CircleHelp /><div><b>{isAgriculture ? "कृषी सहाय्य केंद्र" : "योजनांसंबंधी मदत"}</b><strong>+91 98765 43210</strong><small>{isAgriculture ? "(सोमवार ते शुक्रवार, सकाळी 9 ते संध्याकाळी 6)" : "(सकाळी 9 ते संध्याकाळी 6)"}</small><a href="#help">{isAgriculture ? "तज्ञांचा सल्ला घ्या" : "मदत केंद्राशी संपर्क घ्या"} <ArrowRight /></a></div></section>}
        </aside>
      </div>
      <div className={`schemes-notice${isAgriculture ? " agriculture-notice" : ""}`}><Megaphone /><strong>महत्त्वाची सूचना :</strong><i /> {isAgriculture ? "राज्यातील शेतकऱ्यांसाठी कृषी विभागाच्या विविध योजनांची माहिती अधिकृत संकेतस्थळावर उपलब्ध आहे." : isEducation ? "शैक्षणिक योजनांचा लाभ घेण्यासाठी लवकरात लवकर अर्ज करा." : "महाराष्ट्र शासनाच्या विविध योजनांची माहिती ग्रामपंचायत कार्यालयात उपलब्ध आहे."}<a href="#notices">सर्व सूचना पहा →</a></div>
    </div>
  );
}
