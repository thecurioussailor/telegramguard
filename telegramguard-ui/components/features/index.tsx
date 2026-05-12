const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: "instant paywall",
    description: "connect your telegram channel and go live with a payment gate in under 5 minutes.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="8" cy="18" r="2" />
        <circle cx="16" cy="18" r="2" />
        <circle cx="12" cy="10" r="2" />
        <path d="M12 8V4M8 16l4-4 4 4" />
      </svg>
    ),
    title: "flexible pricing",
    description: "offer monthly subscriptions, one-time lifetime access, or multiple tiers — your rules.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
    title: "auto member control",
    description: "members who cancel or expire are removed from the channel automatically. zero manual work.",
  },
];

export function Features() {
  return (
    <section className="bg-[#F5F0E8]">
      {/* Big statement headline */}
      <div className="px-10 pt-16 pb-16 text-center max-w-5xl mx-auto">
        <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-black tracking-tight text-black leading-[1.05]">
          everything you need to{" "}
          <span className="text-[#7598C7]">monetise your audience</span>
          {" "}and grow recurring revenue.
        </h2>
      </div>

      {/* 3-column feature grid */}
      <div className="grid grid-cols-3 border-t border-black/20">
        {features.map((f, i) => (
          <div
            key={f.title}
            className={`flex flex-col justify-between px-10 pt-10 pb-14 gap-20 ${i < features.length - 1 ? "border-r border-black/20" : ""}`}
          >
            <div className="text-black">{f.icon}</div>
            <div className="flex flex-col gap-2">
              <p className="text-base font-black lowercase text-black">{f.title}</p>
              <p className="text-sm text-black/50 leading-relaxed lowercase">{f.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
