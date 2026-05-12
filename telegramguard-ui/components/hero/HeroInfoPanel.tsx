interface Product {
  highlights: string[];
  works: string[];
  setup: string[];
}

interface HeroInfoPanelProps {
  product: Product;
}

export function HeroInfoPanel({ product }: HeroInfoPanelProps) {
  return (
    <div className="h-full flex flex-col pt-10 pb-10 px-8 gap-10">
      {/* Counter label like the reference */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-black/40 tracking-widest uppercase">overview</span>
        <span className="text-xs text-black/30">01 / 03</span>
      </div>

      {/* Description */}
      <p className="text-[0.95rem] leading-relaxed text-black/80 lowercase">
        set up a paywall in minutes. charge subscribers monthly or sell one-time access — we handle the rest.
      </p>

      {/* Details */}
      <div className="flex flex-col gap-6 flex-1">
        <div>
          <p className="text-xs text-black/40 lowercase mb-2">monetisation options:</p>
          {product.highlights.map((h) => (
            <p key={h} className="text-sm font-medium lowercase text-black">{h}</p>
          ))}
        </div>
        <div>
          <p className="text-xs text-black/40 lowercase mb-2">works for:</p>
          {product.works.map((w) => (
            <p key={w} className="text-sm font-medium lowercase text-black">{w}</p>
          ))}
        </div>
        <div>
          <p className="text-xs text-black/40 lowercase mb-2">getting started:</p>
          {product.setup.map((s) => (
            <p key={s} className="text-sm font-medium lowercase text-black">{s}</p>
          ))}
        </div>
      </div>

      {/* CTAs at bottom — matching reference button style */}
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-5 py-3 rounded-full bg-black text-white text-sm font-medium lowercase hover:opacity-80 transition-opacity">
          get started
          <svg className="w-4 h-4" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 6h8M6 2l4 4-4 4" />
          </svg>
        </button>
        <button className="flex items-center gap-2 px-5 py-3 rounded-full bg-black text-white text-sm font-medium lowercase hover:opacity-80 transition-opacity">
          view pricing
          <svg className="w-4 h-4" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 6h8M6 2l4 4-4 4" />
          </svg>
        </button>
      </div>
    </div>
  );
}
