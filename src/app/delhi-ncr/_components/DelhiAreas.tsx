import AreaList from "../../../components/city/AreaList";

const delhiAreaGroups = [
  {
    region: "North West Delhi",
    areas: ["Adarsh Nagar", "Ashok Vihar", "Rohini", "Pitam Pura", "Shalimar Bagh"],
  },
  {
    region: "North Delhi",
    areas: ["Kamla Nagar", "Model Town", "Mukherjee Nagar", "GTB Nagar", "Civil Lines"],
  },
  {
    region: "North East Delhi",
    areas: ["Shahdara", "Yamuna Vihar", "Gandhi Nagar", "Seelampur"],
  },
  {
    region: "Central Delhi",
    areas: ["Karol Bagh", "Chandni Chowk", "Paharganj", "Rajender Nagar"],
  },
  {
    region: "New Delhi",
    areas: ["Connaught Place", "Chanakyapuri", "Pragati Maidan", "Mahipalpur"],
  },
  {
    region: "East Delhi",
    areas: ["Laxmi Nagar", "Mayur Vihar", "Anand Vihar", "Preet Vihar"],
  },
  {
    region: "South Delhi",
    areas: [
      "Hauz Khas",
      "Green Park",
      "Malviya Nagar",
      "Saket",
      "Greater Kailash",
      "South Extension",
    ],
  },
  {
    region: "South East Delhi",
    areas: [
      "Lajpat Nagar",
      "Defence Colony",
      "Nehru Place",
      "New Friends Colony",
      "Chittaranjan Park",
    ],
  },
  {
    region: "South West Delhi",
    areas: ["Dwarka", "Janakpuri", "Vasant Kunj", "Vasant Vihar", "RK Puram"],
  },
  {
    region: "West Delhi",
    areas: ["Rajouri Garden", "Punjabi Bagh", "Tilak Nagar", "Vikaspuri", "Paschim Vihar"],
  },
];

const featured = [
  "Dwarka",
  "Saket",
  "Rohini",
  "Greater Kailash",
  "Connaught Place",
  "Janakpuri",
  "Hauz Khas",
  "Mayur Vihar"
];
export const delhiNcrAreas = [...new Set([...featured, ...delhiAreaGroups.flatMap((group) => group.areas)])];

export default function DelhiAreas() {
  return <AreaList city="Delhi NCR" areas={delhiNcrAreas} />;
}
