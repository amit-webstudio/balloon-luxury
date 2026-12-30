import AreaList from "../../../components/city/AreaList";

const kolkataAreaGroups = [
  {
    region: "Central Kolkata",
    areas: [
      "Park Street",
      "Esplanade",
      "Chowringhee",
      "Dharmatala",
      "Sealdah",
      "Bowbazar",
      "College Street",
      "BBD Bagh",
      "Camac Street",
      "Theatre Road",
      "Shakespeare Sarani",
    ],
  },
  {
    region: "South Kolkata",
    areas: [
      "Ballygunge",
      "Alipore",
      "New Alipore",
      "Kalighat",
      "Tollygunge",
      "Jadavpur",
      "Gariahat",
      "Southern Avenue",
      "Lake Gardens",
      "Golf Green",
      "Behala",
      "Santoshpur",
      "Kasba",
    ],
  },
  {
    region: "North Kolkata",
    areas: [
      "Shyambazar",
      "Dum Dum",
      "Lake Town",
      "Belgachia",
      "Bagbazar",
      "Baranagar",
      "Sinthee",
      "Paikpara",
      "Ultadanga",
      "Kankurgachi",
      "Maniktala",
    ],
  },
  {
    region: "East Kolkata & New Town",
    areas: [
      "Salt Lake City",
      "Sector V",
      "Rajarhat",
      "New Town",
      "EM Bypass",
      "Chingrighata",
      "Tangra",
      "Topsia",
      "Anandapur",
      "Mukundapur",
      "Ruby",
    ],
  },
  {
    region: "Howrah & Nearby",
    areas: [
      "Howrah",
      "Bally",
      "Belur",
      "Liluah",
      "Shibpur",
      "Santragachi",
      "Salkia",
      "Dankuni",
      "Uttarpara",
      "Serampore",
      "Chandannagar",
    ],
  },
  {
    region: "Premium & Lifestyle Areas",
    areas: [
      "Park Circus",
      "Ballygunge Place",
      "Alipore Road",
      "Minto Park",
      "Hindustan Park",
      "Southern Avenue",
      "Prince Anwar Shah Road",
      "New Town Action Area I",
      "New Town Action Area II",
      "New Town Action Area III",
    ],
  },
];

const featured = [
  "Park Street",
  "Salt Lake City",
  "New Town",
  "Ballygunge",
  "Alipore",
  "Howrah",
  "Rajarhat",
  "Gariahat"
];
export const kolkataAreas = [...new Set([...featured, ...kolkataAreaGroups.flatMap((group) => group.areas)])];

export default function KolkataAreas() {
  return <AreaList city="Kolkata" areas={kolkataAreas} />;
}
