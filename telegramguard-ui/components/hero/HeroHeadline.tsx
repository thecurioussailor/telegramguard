interface HeroHeadlineProps {
  tagline: string;
  accentWord: string;
  description: string;
}

export function HeroHeadline({ tagline, accentWord, description }: HeroHeadlineProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col leading-[0.92]">
        <span className="text-[clamp(3.5rem,7vw,6.5rem)] font-black tracking-tight text-black lowercase">
          {tagline}
        </span>
        <span className="text-[clamp(3.5rem,7vw,6.5rem)] font-black tracking-tight lowercase text-[#7598C7]">
          {accentWord}
        </span>
      </div>
      <p className="text-[1rem] leading-relaxed text-black/60 max-w-[420px]">
        {description}
      </p>
      <div className="flex items-center gap-3">
        <button className="px-6 py-3 rounded-full bg-black text-white text-sm font-semibold hover:opacity-80 transition-opacity">
          Start monetising free
        </button>
        <button className="px-6 py-3 rounded-full border border-black/30 text-sm font-medium text-black hover:bg-black/5 transition-colors">
          See how it works
        </button>
      </div>
    </div>
  );
}
