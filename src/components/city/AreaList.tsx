"use client";

import { useState } from "react";
import Link from "next/link";

export default function AreaList({ city, areas, guide }: {
  city: string;
  areas: string[];
  guide?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const id = city.toLowerCase().replaceAll(" ", "-") + "-areas";
  return (
    <section className="bg-white px-5 py-12 text-center text-gray-800">
      <h2 className="gradient-heading text-3xl font-bold">Service areas in {city}</h2>
      <ul id={id} className="mx-auto my-6 flex max-w-5xl flex-wrap justify-center gap-3">
        {areas.map((area, index) => (
          <li key={area} hidden={!expanded && index >= 8}
            className="rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium">
            {area}
          </li>
        ))}
      </ul>
      {areas.length > 8 && (
        <button type="button" aria-controls={id} aria-expanded={expanded}
          className="rounded-full bg-neutral-950 px-6 py-3 font-semibold text-white"
          onClick={() => setExpanded(!expanded)}>
          {expanded ? "View Less" : "View More"}
        </button>
      )}
      {guide && <Link href={guide} className="ml-4 text-purple-800 underline">{city} area guide</Link>}
    </section>
  );
}
