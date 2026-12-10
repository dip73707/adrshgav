import { CalendarCheck2, Droplet, FileSearch, House, Megaphone, UsersRound } from "lucide-react";

const services = [["⌂", "घरपट्टी", "ऑनलाइन भरणा"], ["◉", "पाणीपट्टी", "ऑनलाइन भरणा"], ["▤", "दाखले", "अर्ज करा"], ["☑", "अर्ज स्थिती", "स्थिती पहा"], ["◖", "तक्रार नोंदणी", "तक्रार नोंदवा"], ["♟", "ग्रामसभा", "माहिती पहा"]];
const serviceIcons = [House, Droplet, FileSearch, CalendarCheck2, Megaphone, UsersRound];

export default function QuickServices() {
  return (
    <section className="quick-services" id="services" aria-label="Quick services">
      {services.map(([, title, subtitle], index) => {
        const Icon = serviceIcons[index];
        return <a className="service-card" href="#services" key={title}><span className="service-icon"><Icon /></span><strong>{title}</strong><small>{subtitle}</small><b aria-hidden="true">➜</b></a>;
      })}
    </section>
  );
}
