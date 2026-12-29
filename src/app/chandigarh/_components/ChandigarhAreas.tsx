import AreaList from "../../../components/city/AreaList";
import { chandigarhAreas } from "../areas";

const featured = [
  "Sector 17 Chandigarh",
  "Sector 35 Chandigarh",
  "Mohali",
  "Panchkula",
  "Zirakpur",
  "Manimajra",
  "Kharar",
  "New Chandigarh"
];
const areas = [...new Set([...featured, ...chandigarhAreas])];

export default function ChandigarhAreas() {
  return <AreaList city="Chandigarh" areas={areas} guide="/blog/balloon-decoration-service-areas-chandigarh/" />;
}
