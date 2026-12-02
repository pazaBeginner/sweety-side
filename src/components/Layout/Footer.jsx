import { ChocoLogoMark } from '../Elements/MelloIcons';
import { PRODUCTS } from '../../data/melloData';

const Footer = ({ onNavigateSection, onSelectProduct, onOpenInfoModal }) => {
  return (
    <footer className="bg-[#372116] text-[#FFF6E8] pt-14 md:pt-16 pb-9">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Top Columns */}
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <ChocoLogoMark className="w-6 h-6" />
              <span className="text-[22px] font-extrabold font-chewy tracking-wide text-[#FFFDF9]">
                Sweety Side
              </span>
            </div>
            <p className="text-[13.5px] text-[#E6D6C7] mt-2.5">
              Gabin make your everyday happy.
            </p>
          </div>

          <div className="flex gap-16 md:gap-20">
            <div>
              <h3 className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#FFE265] mb-3.5">
                SHOP
              </h3>
              <ul className="space-y-2.5 text-[13px] text-[#FFF6E8]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('shop')}
                    className="hover:text-[#FFE265] transition-colors cursor-pointer"
                  >
                    Shop Gabin
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('story')}
                    className="hover:text-[#FFE265] transition-colors cursor-pointer"
                  >
                    Our Story
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('faqs')}
                    className="hover:text-[#FFE265] transition-colors cursor-pointer"
                  >
                    FAQs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfoModal('contact')}
                    className="hover:text-[#FFE265] transition-colors cursor-pointer"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#FFE265] mb-3.5">
                FOLLOW
              </h3>
              <ul className="space-y-2.5 text-[13px] text-[#FFF6E8]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfoModal('instagram')}
                    className="hover:text-[#FFE265] transition-colors cursor-pointer"
                  >
                    Instagram
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfoModal('privacy')}
                    className="hover:text-[#FFE265] transition-colors cursor-pointer"
                  >
                    Privacy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfoModal('terms')}
                    className="hover:text-[#FFE265] transition-colors cursor-pointer"
                  >
                    Terms
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Giant Brand Wordmark */}
        <div className="mt-12 md:mt-16 mb-8 select-none overflow-hidden">
          <div className="text-[#FFE265] font-extrabold font-chewy tracking-wide text-[clamp(4.75rem,18vw,13.5rem)] leading-[0.86] tracking-[-0.045em]">
            Sweety Side
          </div>
        </div>

        {/* Bottom Legal & Flavor Dots */}
        <div className="border-t border-[#FFF6E8]/20 pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[11.5px] text-[#C8B6A8]">
            Copyright &copy; {new Date().getFullYear()} Sweety Side.
          </p>

          <div className="flex items-center gap-2">
            {PRODUCTS.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => onSelectProduct(product)}
                aria-label={`Inspect ${product.displayName}`}
                title={product.displayName}
                style={{ backgroundColor: product.accentColor }}
                className="w-3 h-3 rounded-full transition-transform duration-150 hover:scale-125 active:scale-95 cursor-pointer"
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
