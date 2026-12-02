import Button from '../Elements/Button/Button';
import { ChocoMiniIcon } from '../Elements/MelloIcons';
import { MELLO_MIX_PRODUCT } from '../../data/melloData';

const MelloMixLavenderBanner = ({ onShopMix, onExploreIndividual }) => {
  return (
    <section className="bg-[#FFF6E8] py-14 md:py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="bg-[#C9BCFF] rounded-[28px] px-7 py-10 md:px-12 md:py-12 lg:px-14 lg:py-14 grid md:grid-cols-[1.05fr_1fr] gap-8 items-center">
          {/* Left Copy */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#372116] bg-[#C9BCFF] px-3.5 py-1.5 text-[10.5px] font-bold tracking-[0.06em] uppercase text-[#372116]">
              <ChocoMiniIcon className="w-3.5 h-3.5" />
              <span>FOUR FLAVORS. ONE HAPPY BOX.</span>
            </div>

            <h2 className="mt-5 text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#372116]">
              Your next happy
              <br />
              break starts here.
            </h2>

            <p className="mt-4 text-[14.5px] md:text-[15.5px] leading-[1.6] text-[#372116]/85 max-w-[400px]">
              Creamy, crunchy, fruity, or a little salty? Bring home the Sweety Mix and
              find your favorite square.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Button onClick={() => onShopMix(MELLO_MIX_PRODUCT)}>
                SHOP THE Sweety MIX
              </Button>

              <button
                type="button"
                onClick={onExploreIndividual}
                className="text-[13.5px] font-semibold text-[#372116] underline decoration-[1.25px] underline-offset-4 hover:text-[#5C4334] transition-colors duration-150 cursor-pointer"
              >
                Explore individual flavors
              </button>
            </div>
          </div>

          {/* Right Product Photo */}
          <div className="flex justify-center md:justify-end">
            <img
              src={MELLO_MIX_PRODUCT.image}
              alt="MELLO MIX box flat-lay with Milk Melt, Caramel Crunch, Berry Bliss, and Midnight Salt"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full max-w-[420px] h-auto object-contain transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MelloMixLavenderBanner;
