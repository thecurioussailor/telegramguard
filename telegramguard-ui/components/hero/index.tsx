import { HeroHeadline } from "./HeroHeadline";
import { HeroInfoPanel } from "./HeroInfoPanel";

const HERO_BG = "#D1DAE0";

const product = {
  tagline: "turn your telegram channel",
  accentWord: "into income",
  description:
    "Set up a paywall in minutes. Charge subscribers monthly or sell one-time access — TelegramGuard handles payments, access control, and member management automatically.",
  highlights: ["paid subscriptions", "one-time access fees", "auto kick on expiry"],
  works: ["content creators", "educators & coaches", "community builders"],
  setup: ["5 min setup", "no code needed", "instant payouts"],
};

export function Hero() {
  return (
    <section className="flex" style={{ backgroundColor: HERO_BG, height: "calc(100vh - 3rem)" }}>
      {/* Left: headline at top, decorative stat at bottom */}
      <div className="relative flex-1 flex flex-col justify-between pt-10 pb-10 px-10">
        <HeroHeadline
          tagline={product.tagline}
          accentWord={product.accentWord}
          description={product.description}
        />

        {/* Large decorative number fills the empty lower space */}
        <div className="flex flex-col leading-none select-none">
          <span className="text-[clamp(5rem,12vw,10rem)] font-black tracking-tight text-black/8 lowercase">
            95%
          </span>
          <span className="text-sm text-black/40 lowercase -mt-2">revenue you keep</span>
        </div>
      </div>

      {/* Right: info panel */}
      <div className="w-[360px] shrink-0 border-l border-black">
        <HeroInfoPanel product={product} />
      </div>
    </section>
  );      
}
