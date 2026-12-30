import AreaList from "../../../components/city/AreaList";

import { sikarAreas } from "../areas";

const featured = [
  "Piprali Road",
  "Nawalgarh Road",
  "Jaipur Road",
  "Fatehpur Road",
  "Rani Sati Road",
  "Station Road",
  "Bajaj Road",
  "Devipura"
];
const areas = [...new Set([...featured, ...sikarAreas])];

export default function SikarAreas() {
  return <AreaList city="Sikar" areas={areas} guide="/blog/balloon-decoration-service-areas-sikar/" />;
}
