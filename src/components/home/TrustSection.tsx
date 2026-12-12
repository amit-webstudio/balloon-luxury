const trustPoints = [
  "Customised decoration planning",
  "Clear quotation before confirmation",
  "Theme and colour customisation",
  "Home and venue setups subject to access",
  "Multiple city service availability",
  "WhatsApp booking assistance",
  "Same-day setups subject to availability",
];

export default function TrustSection() {
  return (
    <section
      id="trust"
      className="bg-white px-4 py-12 sm:px-6 md:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
              Why Choose Us
            </p>
            <h2 className="mt-3 text-2xl font-black text-gray-950 sm:text-4xl md:text-5xl">
              Clear, Customised Decoration Support
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
              Event Wala Dost helps plan balloon and event decorations with
              practical guidance, transparent coordination and availability
              checks before confirmation.
            </p>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {trustPoints.map((point) => (
              <li
                key={point}
                className="rounded-2xl border border-gray-100 bg-[#fff8f3] px-4 py-4 text-sm font-semibold text-gray-800 shadow-sm"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
