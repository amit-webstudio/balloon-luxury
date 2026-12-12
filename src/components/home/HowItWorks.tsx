const steps = [
  {
    title: "Choose Decoration",
    subtitle: "Select your service or package",
    icon: (
      <path d="M5 12h14M12 5v14" />
    ),
  },
  {
    title: "Share Date & Location",
    subtitle: "Send details on WhatsApp",
    icon: (
      <>
        <path d="M12 21s7-4.35 7-11a7 7 0 0 0-14 0c0 6.65 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  },
  {
    title: "We Setup On Time",
    subtitle: "Decoration ready for your event",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-gradient-to-b from-purple-50 to-white px-4 py-8 sm:px-6 md:py-10">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[24px] border border-yellow-200/70 bg-gradient-to-r from-white via-yellow-50/80 to-rose-50/80 p-4 shadow-md shadow-purple-950/5 sm:p-5">
          <div className="grid gap-3 md:grid-cols-3 md:gap-0">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className={`flex items-center gap-3 rounded-2xl px-3 py-3 ${
                  index > 0 ? "md:border-l md:border-yellow-200/70" : ""
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-yellow-500 text-black shadow-sm">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    {step.icon}
                  </svg>
                </span>

                <span>
                  <span className="block text-sm font-black text-gray-950 sm:text-base">
                    {step.title}
                  </span>
                  <span className="mt-0.5 block text-xs font-medium text-gray-600 sm:text-sm">
                    {step.subtitle}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
