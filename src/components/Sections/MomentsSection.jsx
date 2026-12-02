import Button from '../Elements/Button/Button';
import { MOMENTS, PRODUCTS } from '../../data/melloData';

const MomentsSection = ({ onShareMoment, onSelectProduct }) => {
  return (
    <section className="bg-[#FFF6E8] py-16 md:py-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Top Row */}
        <div className="flex flex-col md:items-start justify-between gap-6">
          <h2 className="text-[clamp(2rem,3.7vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#372116]">
            Good gabin.
            <br />
            Great little moments.
          </h2>

          <div className="max-w-[500px]">
            <p className=" md:text-[21px] sm:text-[14px] leading-[1.58] text-[#5C4334]">
              Desk-drawer discoveries. Picnic-table favorites. One more square before the
              credits. Show us where you make time for Sweety.
            </p>
            <div className="mt-5">
              <Button onClick={onShareMoment}>SHARE YOUR SWEETY MOMENT</Button>
            </div>
          </div>
        </div>

        {/* 4 Moment Cards */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {MOMENTS.map((moment) => {
            const product = PRODUCTS.find((p) => p.id === moment.productId);
            return (
              <button
                key={moment.id}
                type="button"
                onClick={() => product && onSelectProduct(product)}
                aria-label={`${moment.caption} — View ${product?.displayName || 'chocolate'}`}
                className="group relative rounded-[20px] overflow-hidden text-left transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_12px_24px_rgba(55,33,22,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#372116] cursor-pointer"
              >
                <img
                  src={moment.image}
                  alt={moment.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MomentsSection;
