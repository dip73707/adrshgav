import { Image } from "lucide-react";
import { Link } from "react-router-dom";
import roadImage from "../../assets/egramsuvidha-public-assets/images/road.jpg";
import templeImage from "../../assets/egramsuvidha-public-assets/images/temple.jpg";
import fieldsImage from "../../assets/egramsuvidha-public-assets/images/fields.jpg";
import panchayatImage from "../../assets/egramsuvidha-public-assets/images/gram-panchayat-building.jpg";
import schoolImage from "../../assets/egramsuvidha-public-assets/images/school.jpg";

export default function GallerySection() {
  return (
    <section className="dashboard-card gallery-card" aria-labelledby="gallery-title">
      <h2 className="card-heading" id="gallery-title"><Image /> गावाचा परिचय / फोटो गॅलरी <Link className="gallery-show-all" to="/photos">सर्व फोटो पहा →</Link></h2>
      <div className="gallery-images"><img src={roadImage} alt="गावातील रस्ता" /><img src={templeImage} alt="गावातील मंदिर" /><img src={fieldsImage} alt="गावातील शेती" /><img src={panchayatImage} alt="ग्रामपंचायत भवन" /><img src={schoolImage} alt="गावातील शाळा" /></div>
      <div className="gallery-dots" aria-hidden="true">● <span>●</span> ● <span>●</span> ●</div>
    </section>
  );
}
