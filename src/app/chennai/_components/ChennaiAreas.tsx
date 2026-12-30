import AreaList from "../../../components/city/AreaList";

const chennaiAreaGroups = [
  {
    region: "Central Chennai",
    areas: [
      "Anna Salai",
      "T Nagar",
      "Mylapore",
      "Nungambakkam",
      "Egmore",
      "Royapettah",
      "Thousand Lights",
      "Triplicane",
      "Alwarpet",
      "Adyar",
    ],
  },
  {
    region: "South Chennai",
    areas: [
      "Velachery",
      "Medavakkam",
      "Pallikaranai",
      "Sholinganallur",
      "Thoraipakkam",
      "Perungudi",
      "Tambaram",
      "Chromepet",
      "Pallavaram",
      "Nanganallur",
      "Selaiyur",
    ],
  },
  {
    region: "OMR & IT Corridor",
    areas: [
      "OMR",
      "ECR",
      "Old Mahabalipuram Road",
      "Siruseri",
      "Navalur",
      "Karapakkam",
      "Tharamani",
      "Tidel Park",
      "Semmencherry",
      "Kelambakkam",
    ],
  },
  {
    region: "West Chennai",
    areas: [
      "Porur",
      "Vadapalani",
      "KK Nagar",
      "Ashok Nagar",
      "Valasaravakkam",
      "Mogappair",
      "Ambattur",
      "Avadi",
      "Poonamallee",
      "Iyyappanthangal",
    ],
  },
  {
    region: "North Chennai",
    areas: [
      "Perambur",
      "Kolathur",
      "Madhavaram",
      "Tondiarpet",
      "Washermanpet",
      "Royapuram",
      "Ennore",
      "Tiruvottiyur",
    ],
  },
  {
    region: "Premium & Coastal Areas",
    areas: ["Besant Nagar", "ECR", "Neelankarai", "Akkarai"],
  },
];

const featured = [
  "T Nagar",
  "Adyar",
  "Velachery",
  "Mylapore",
  "Nungambakkam",
  "Sholinganallur",
  "Anna Salai",
  "Besant Nagar"
];
export const chennaiAreas = [...new Set([...featured, ...chennaiAreaGroups.flatMap((group) => group.areas)])];

export default function ChennaiAreas() {
  return <AreaList city="Chennai" areas={chennaiAreas} />;
}
