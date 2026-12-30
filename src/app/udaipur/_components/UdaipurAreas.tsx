import AreaList from "../../../components/city/AreaList";

const udaipurAreaGroups = [
  {
    region: "Central Udaipur",
    areas: [
      "Lake Palace Road",
      "Fatehpura",
      "Panchwati",
      "Bhupalpura",
      "Ashok Nagar",
      "Bhopalpura",
      "Saheli Nagar",
      "University Road",
      "Gandhi Nagar",
      "Rao Ji Ka Hata",
      "Chand Pole",
      "Central Area",
      "Pichola",
      "Ambamata",
    ],
  },
  {
    region: "Residential Areas",
    areas: [
      "Hiran Magri",
      "Sector 3",
      "Sector 4",
      "Sector 5",
      "Sector 6",
      "Sector 8",
      "Sector 9",
      "Sector 11",
      "Sector 13",
      "Sector 14",
      "Sector 17",
      "Pratap Nagar",
      "Shobhagpura",
      "Keshav Nagar",
      "Chitrakoot Nagar",
      "Sundarwas",
      "Malla Talai",
      "Subhash Nagar",
      "Eklavya Colony",
    ],
  },
  {
    region: "Developing & Premium Areas",
    areas: [
      "Bhuwana",
      "Sukher",
      "Bedla",
      "Airport Road",
      "Balicha",
      "Debari",
      "Kaladwas",
      "Zinc Park",
      "Sajjan Nagar",
      "Mahaveer Colony Park",
      "Bedwas",
      "Eklingpura",
      "Transport Nagar",
    ],
  },
  {
    region: "Nearby Areas & Towns",
    areas: [
      "Dabok",
      "Nathdwara Road",
      "Umarda",
      "Madri",
      "Savina",
      "Vallabhnagar",
      "Mavli",
      "Fatehnagar",
      "Rishabhdev",
      "Salumbar",
      "Semari",
      "Jaisamand Road",
      "Iswal",
      "Kavita",
    ],
  },
  {
    region: "Heritage & Old City Areas",
    areas: [
      "Rampura",
      "Brahmpuri",
      "Ganesh Ghati",
      "Silawatwari",
      "Nada Khada",
      "Shakti Nagar",
      "Jawahar Nagar",
      "Sajjan Nagar",
      "Chand Pole",
    ],
  },
];

const featured = [
  "Hiran Magri",
  "Fatehpura",
  "Saheli Nagar",
  "Bhuwana",
  "Sukher",
  "Pratap Nagar",
  "Lake Palace Road",
  "Shobhagpura"
];
export const udaipurAreas = [...new Set([...featured, ...udaipurAreaGroups.flatMap((group) => group.areas)])];

export default function UdaipurAreas() {
  return <AreaList city="Udaipur" areas={udaipurAreas} />;
}
