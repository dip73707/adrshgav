import { ArrowLeft, Image } from "lucide-react";
import { Link } from "react-router-dom";
import roadImage from "../assets/egramsuvidha-public-assets/images/road.jpg";
import templeImage from "../assets/egramsuvidha-public-assets/images/temple.jpg";
import fieldsImage from "../assets/egramsuvidha-public-assets/images/fields.jpg";
import panchayatImage from "../assets/egramsuvidha-public-assets/images/gram-panchayat-building.jpg";
import schoolImage from "../assets/egramsuvidha-public-assets/images/school.jpg";
import bridgeImage from "../assets/egramsuvidha-public-assets/images/bridge.jpg";
import communityHallImage from "../assets/egramsuvidha-public-assets/images/community-hall.jpg";
import playgroundImage from "../assets/egramsuvidha-public-assets/images/playground.jpg";
import waterTankImage from "../assets/egramsuvidha-public-assets/images/water-tank.jpg";
import villageTreeImage from "../assets/egramsuvidha-public-assets/images/village-tree.jpg";
import wellImage from "../assets/egramsuvidha-public-assets/images/taki-well.jpg";
import villageBannerImage from "../assets/egramsuvidha-public-assets/images/village-banner.jpg";
import "./PhotosPage.css";

const photos = [
  { src: roadImage, alt: "गावातील रस्ता" },
  { src: templeImage, alt: "गावातील मंदिर" },
  { src: fieldsImage, alt: "गावातील शेती" },
  { src: panchayatImage, alt: "ग्रामपंचायत भवन" },
  { src: schoolImage, alt: "गावातील शाळा" },
  { src: bridgeImage, alt: "गावातील पूल" },
  { src: communityHallImage, alt: "गावातील समाजमंदिर" },
  { src: playgroundImage, alt: "गावातील खेळाचे मैदान" },
  { src: waterTankImage, alt: "गावातील पाण्याची टाकी" },
  { src: villageTreeImage, alt: "गावातील हिरवळ" },
  { src: wellImage, alt: "गावातील विहीर" },
  { src: villageBannerImage, alt: "गावाचे निसर्गरम्य दृश्य" },
];

export default function PhotosPage() {
  return <main className="photos-page">
    <header className="photos-page-header">
      <Link to="/" className="photos-back"><ArrowLeft size={18} /> मुख्यपृष्ठ</Link>
      <span className="photos-page-icon"><Image /></span>
      <div><p>गावाचे क्षणचित्र</p><h1>फोटो गॅलरी</h1><small>गावातील ठिकाणे आणि सार्वजनिक सुविधांची छायाचित्रे</small></div>
      <b>{photos.length} फोटो</b>
    </header>
    <section className="photos-grid" aria-label="गावाची फोटो गॅलरी">
      {photos.map((photo) => <figure className="photos-grid-item" key={photo.src}>
        <img src={photo.src} alt={photo.alt} loading="lazy" />
        <figcaption>{photo.alt}</figcaption>
      </figure>)}
    </section>
  </main>;
}
