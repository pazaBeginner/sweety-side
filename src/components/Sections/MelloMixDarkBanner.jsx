import Button from '../Elements/Button/Button';
import { ChocoMiniIcon } from '../Elements/MelloIcons';
import { MELLO_MIX_PRODUCT } from '../../data/melloData';

const MelloMixDarkBanner = ({ onExploreMix }) => {
  return (
    <section className="bg-[#FFF6E8] py-4 md:py-6">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="bg-[#372116] text-[#FFFDF9] rounded-[28px] px-7 py-10 md:px-12 md:py-12 lg:px-14 lg:py-14 grid md:grid-cols-[1fr_1.05fr] gap-8 items-center">
          {/* Left Copy */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FFFDF9]/35 px-3.5 py-1.5 text-[10.5px] font-bold tracking-[0.06em] uppercase text-[#FFF6E8]">
              <ChocoMiniIcon className="w-3.5 h-3.5" />
              <span>CAN&apos;T PICK? PERFECT.</span>
            </div>

            <h2 className="mt-5 text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#FFFDF9]">
              Meet the whole
              <br />
              Sweety mood.
            </h2>

            <p className="mt-4 text-[14.5px] md:text-[15.5px] leading-[1.6] text-[#E6D6C7] max-w-[390px]">
              Empat varian rasa. Satu perkenalan yang lezat. Temukan favorit Anda, bagikan beberapa potong, dan teruskan perdebatan seru mengenainya.
            </p>

            <div className="mt-7">
              <Button onClick={() => onExploreMix(MELLO_MIX_PRODUCT)}>
                EXPLORE THE MIX
              </Button>
            </div>
          </div>

          {/* Right Product Photo */}
          <div className="flex justify-center md:justify-end">
            <img
              src={MELLO_MIX_PRODUCT.darkImage}
              alt="MELLO MIX 4 flavors yellow gift box with Milk Melt, Caramel Crunch, Berry Bliss, and Midnight Salt"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full max-w-[430px] h-auto object-contain transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MelloMixDarkBanner;
