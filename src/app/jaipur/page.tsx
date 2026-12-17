import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";

import Hero from "../../components/home/Hero";
import CitySeo from "../../components/home/CitySeo";
import {
  createPageMetadata,
  ogImage,
  phoneNumber,
  siteName,
  siteUrl,
} from "../../lib/seo";
import { jaipurAreas } from "./areas";

const Services = dynamic(() => import("../../components/home/Services"));
const Gallery = dynamic(() => import("../../components/home/Gallery"));
const Reviews = dynamic(() => import("../../components/home/Reviews"));
const JaipurAreas = dynamic(
  () => import("./_components/JaipurAreas")
);
const FAQ = dynamic(() => import("../../components/home/FAQ"));
const CTA = dynamic(() => import("../../components/home/CTA"));

export const metadata: Metadata = createPageMetadata({
  title: "Balloon Decoration in Jaipur | Birthday, Anniversary & Home Decor",
  description:
    "Book balloon decoration in Jaipur for birthday, anniversary, baby shower, welcome baby, room decoration and car decoration. Packages: Silver ₹1,999, Gold ₹4,999 and Luxury ₹9,999+.",
  path: "/jaipur",
  keywords: [
    "Balloon Decoration in Jaipur",
    "Birthday Decoration at Home in Jaipur",
    "Balloon Decoration Price in Jaipur",
    "Anniversary Decoration in Jaipur",
    "Baby Shower Decoration in Jaipur",
  ],
});

const jaipurLocalBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteName,
  url: `${siteUrl}/jaipur`,
  image: new URL(ogImage, siteUrl).toString(),
  telephone: phoneNumber,
  description:
    "Balloon decoration in Jaipur for birthday, anniversary, baby shower, welcome baby, room decoration and car decoration across Jaipur.",
  areaServed: ["Jaipur", ...jaipurAreas].map((area) => ({
    "@type": "Place",
    name: area,
  })),
};

const jaipurFaqs = [
  {
    question: "Jaipur mein balloon decoration ka price kitna hai?",
    answer:
      "Hamare teen package hain: Silver ₹1,999, Gold ₹4,999 aur Luxury ₹9,999+. Final kharcha is baat par depend karta hai ki aapne kaunsa package aur kaisa design chuna hai. Booking se pehle aap pooch sakte hain ki aapke budget mein kya ho sakta hai.",
  },
  {
    question: "Kya same-day booking ho sakti hai?",
    answer:
      "Ye us din ke kaam aur aapke design par depend karta hai. Agar jaldi chahiye, to pehle ek baar call ya WhatsApp karke pooch lijiye. Waise 1-2 din pehle book kar lena zyada achha rehta hai, kyunki aaram se design chunne ka time mil jaata hai.",
  },
  {
    question: "Decoration setup mein kitna time lagta hai?",
    answer:
      "Setup mein 30-90 minute lag jaate hain. Time design ke size par bhi depend karta hai, isliye function se kaafi pehle ka time batayein.",
  },
  {
    question: "Kya aap ghar ya hotel mein bhi decoration karte hain?",
    answer:
      "Haan, bilkul. Birthday decoration at home in Jaipur ho ya kisi hotel ya hall mein, aap bas jagah ka address bata dijiye, hum wahin aakar sajawat kar dete hain. Bas hotel ya hall mein kabhi-kabhi unki apni permission ya timing ka dhyan rakhna padta hai, to ye baat pehle check kar lein.",
  },
  {
    question: "Booking ke liye advance dena padta hai?",
    answer:
      "Haan, booking confirm karne ke liye 50% advance dena hota hai. Baaki payment kaam hone ke baad dena hota hai.",
  },
  {
    question: "Design kaise chunu?",
    answer:
      "Sabse pehle apna budget dekhkar Silver, Gold ya Luxury mein se ek package chun lijiye. Phir apni pasand ka colour, occasion (birthday, anniversary, baby shower waghera) aur agar koi photo ya reference ho to bhej dijiye. Agar samajh na aaye, to hum aapko kuch design options dikha dete hain.",
  },
];

export default function JaipurPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jaipurLocalBusinessSchema).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />

      {/* HERO */}
      <Hero city="Jaipur" />

      {/* SERVICES */}
      <Services city="Jaipur" />

      {/* GALLERY */}
      <Gallery city="Jaipur" />

      {/* REVIEWS */}
      <Reviews city="Jaipur" />

      {/* JAIPUR AREAS */}
      <JaipurAreas />

      {/* FAQ */}
      <FAQ city="Jaipur" faqs={jaipurFaqs} />

      {/* LOCAL SEO SECTION */}
      <CitySeo city="Jaipur" heading="Balloon Decoration in Jaipur">
        <p>
          Jaipur mein kisi ka birthday ho, anniversary ho ya ghar mein naye baby
          ka welcome ho, balloon decoration in Jaipur ke liye aap Event Wala Dost
          se baat kar sakte hain. Hum{" "}
          <Link
            href="/jaipur/services/birthday-decoration"
            className="font-semibold text-yellow-300 underline decoration-yellow-300/60 underline-offset-4 transition hover:text-white"
          >
            birthday
          </Link>
          ,{" "}
          <Link
            href="/jaipur/services/anniversary-decoration"
            className="font-semibold text-yellow-300 underline decoration-yellow-300/60 underline-offset-4 transition hover:text-white"
          >
            anniversary
          </Link>
          ,{" "}
          <Link
            href="/jaipur/services/baby-shower-decoration"
            className="font-semibold text-yellow-300 underline decoration-yellow-300/60 underline-offset-4 transition hover:text-white"
          >
            baby shower
          </Link>
          , welcome baby, room decoration aur car decoration karte hain. Bahut
          se log chahte hain ki party ghar par hi ho, isliye hum birthday
          decoration at home in Jaipur bhi karte hain. Ghar ho, hotel ho ya hall
          — aap address bata dijiye, hum wahin aakar sajawat kar denge.
        </p>
        <p>
          Hamare paas teen package hain: Silver ₹1,999, Gold ₹4,999 aur Luxury
          ₹9,999+. Balloon decoration price in Jaipur kitna aayega, ye aapke
          chune hue package aur design par depend karta hai. Booking se pehle aap
          apni pasand ka design, jagah aur budget humse share kar sakte hain,
          taaki baad mein koi confusion na rahe. Aur agar aapko samajh nahi aa
          raha ki kaunsa design sahi rahega, to koi baat nahi — hum options dikha
          dete hain.
        </p>
      </CitySeo>

      {/* CTA */}
      <CTA city="Jaipur" />

    </main>
  );
}
