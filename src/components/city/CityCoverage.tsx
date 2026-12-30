import { getCityContent } from "../../lib/cityContent";
import AreaList from "./AreaList";
import Link from "next/link";
import JaipurAreas from "../../app/jaipur/_components/JaipurAreas";
import PuneAreas from "../../app/pune/_components/PuneAreas";
import BangaloreAreas from "../../app/bangalore/_components/BangaloreAreas";
import HyderabadAreas from "../../app/hyderabad/_components/HyderabadAreas";
import ChandigarhAreas from "../../app/chandigarh/_components/ChandigarhAreas";
import MumbaiAreas from "../../app/mumbai/_components/MumbaiAreas";
import DelhiAreas from "../../app/delhi-ncr/_components/DelhiAreas";
import NoidaAreas from "../../app/noida/_components/NoidaAreas";
import GurgaonAreas from "../../app/gurgaon/_components/GurgaonAreas";
import ChennaiAreas from "../../app/chennai/_components/ChennaiAreas";
import KolkataAreas from "../../app/kolkata/_components/KolkataAreas";
import UdaipurAreas from "../../app/udaipur/_components/UdaipurAreas";
import SikarAreas from "../../app/sikar/_components/SikarAreas";
import { businessConfig, packagePrices } from "../../lib/business";

const coverage = {
  jaipur: JaipurAreas,
  pune: PuneAreas,
  bangalore: BangaloreAreas,
  hyderabad: HyderabadAreas,
  chandigarh: ChandigarhAreas,
  "mumbai": MumbaiAreas,
  "delhi-ncr": DelhiAreas,
  "noida": NoidaAreas,
  "gurgaon": GurgaonAreas,
  "chennai": ChennaiAreas,
  "kolkata": KolkataAreas,
  "udaipur": UdaipurAreas,
  "sikar": SikarAreas,
};

export default function CityCoverage({ slug, name }: { slug: string; name: string }) {
  const Areas = coverage[slug as keyof typeof coverage];
  const districts = getCityContent(slug)?.areas;
  if (!Areas && !districts) return null;
  return (
    <aside className="bg-white text-center text-gray-800">
      <div className="mx-auto max-w-3xl space-y-2 px-5 pt-10">
        <Link href={`/${slug}/`} className="font-bold text-purple-800 underline">
          Explore all decoration services in {name}
        </Link>
        <p>Silver &#8377;{packagePrices.silver} &middot; Gold &#8377;{packagePrices.gold} &middot; Luxury &#8377;{packagePrices.luxury}</p>
        <p>Booking hours &middot; {businessConfig.availabilityLabel}</p>
      </div>
      {districts ? <AreaList city={name} areas={districts} /> : <Areas />}
    </aside>
  );
}
