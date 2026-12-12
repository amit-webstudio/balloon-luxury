const serviceHeroStats = [
  { icon: "\u2b50", label: "4.7 Rating" },
  { icon: "\ud83d\udc65", label: "2 Lakh+ Happy Customers" },
  { icon: "\u26a1", label: "Same Day Setup" },
];

type ServiceHeroBenefitChipsProps = {
  items: string[];
};

export function ServiceHeroTrustStats() {
  return (
    <div className="mt-4 flex w-full max-w-3xl flex-wrap gap-1.5 text-left sm:gap-2">
      {serviceHeroStats.map((stat) => (
        <div
          key={stat.label}
          className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-yellow-500/30 bg-black/20 px-2 py-1.5 text-[0.62rem] font-bold leading-none text-white shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md min-[430px]:text-[0.64rem] sm:px-3 sm:py-2 sm:text-xs md:text-sm"
        >
          <span className="text-[0.82rem] leading-none sm:text-sm" aria-hidden="true">
            {stat.icon}
          </span>
          <span>
            {stat.label.includes("Happy") ? (
              <>
                <span className="text-[#f7d36a]">2 Lakh+</span> Happy Customers
              </>
            ) : (
              stat.label
            )}
          </span>
        </div>
      ))}
    </div>
  );
}

export function ServiceHeroBenefitChips({
  items,
}: ServiceHeroBenefitChipsProps) {
  return (
    <div className="mt-5 flex w-full max-w-3xl flex-wrap gap-1.5 text-left sm:gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-1.5 rounded-full border border-yellow-500/35 bg-black/20 px-2.5 py-1 text-[0.68rem] font-semibold leading-none text-yellow-500 shadow-[0_6px_18px_rgba(0,0,0,0.18)] backdrop-blur-md sm:px-3 sm:py-1.5 sm:text-xs"
        >
          <span className="text-yellow-500" aria-hidden="true">
            {"\u2713"}
          </span>
          {item}
        </span>
      ))}
    </div>
  );
}
