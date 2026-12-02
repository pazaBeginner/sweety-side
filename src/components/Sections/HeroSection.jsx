import Button from "../Elements/Button/Button";
import { ChocoMiniIcon } from "../Elements/MelloIcons";

const MARQUEE_ITEMS = [
  "BREAK. BITE. REPEAT.",
  "BIG ON FLAVOR",
  "LITTLE MOMENTS OF JOY",
];

const HeroSection = ({ onShopChocolate, onFindFlavor }) => {
  return (
    <section id="top" className="bg-[#FFF6E8] overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 pt-8 pb-10 md:pt-12 md:pb-14 grid md:grid-cols-[1.05fr_1fr] gap-8 lg:gap-12 items-center">
        {/* Left Copy */}
        <div className="max-w-[520px] animate-hero-fade-up [animation-delay:80ms]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#372116] bg-[#FFFBF4] px-3.5 py-1.5 text-[10.5px] font-bold tracking-[0.06em] uppercase text-[#372116]">
            <ChocoMiniIcon className="w-3.5 h-3.5" />
            <span>LITTLE BREAKS. BIG GABIN ENERGY.</span>
          </div>

          <h1 className="mt-6 font-fredoka tracking-normal text-[clamp(2.85rem,5.4vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#372116]">
            Make room
            <br />
            for a little <br />
            <span className="text-[#965B38] font-chewy tracking-wide">
              Sweety Side.
            </span>
          </h1>

          <p className="mt-5 font-fredoka tracking-normal text-[15.5px] md:text-[16.5px] leading-[1.6] text-[#5C4334] max-w-[425px]">
            Smooth, crunchy, fruity, or a little salty. Meet Gabin made for
            whatever your day is craving.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-6">
            <Button onClick={onShopChocolate}>SHOP GABIN</Button>

            <button
              type="button"
              onClick={onFindFlavor}
              className="text-[13.5px] font-semibold text-[#372116] underline decoration-[1.25px] underline-offset-4 hover:text-[#965B38] transition-colors duration-150 cursor-pointer"
            >
              Find your flavor
            </button>
          </div>
        </div>

        {/* Right Hero Composition */}
        <div className="flex justify-center md:justify-end animate-hero-fade-up [animation-delay:180ms]">
          <div className="relative w-full max-w-[475px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.015]">
            <img
              src="/public/assets/sweety-side/hero-image.webp"
              alt="MELLO chocolate bars: Berry Bliss, Milk Melt, Caramel Crunch, and Midnight Salt with fresh strawberries, caramel, crispy rice, and sea salt"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-auto object-contain select-none"
            />
          </div>
        </div>
      </div>

      {/* Marquee Ticker */}
      <div className="bg-[#372116] text-[#FFE265] py-3.5 border-y border-[#372116] overflow-hidden">
        <div className="animate-mello-marquee items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.concat(MARQUEE_ITEMS).map((text, idx) => (
                <div
                  key={`${dup}-${idx}`}
                  className="inline-flex items-center gap-5 px-5 text-[15px] md:text-[16px] font-extrabold tracking-[0.04em] uppercase whitespace-nowrap"
                >
                  <span>{text}</span>
                  <ChocoMiniIcon className="w-5 h-5" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
