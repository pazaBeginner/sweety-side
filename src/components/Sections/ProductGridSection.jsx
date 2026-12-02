import { useState } from 'react';
import Button from '../Elements/Button/Button';
import { PRODUCTS } from '../../data/melloData';

const ProductGridSection = ({ onSelectProduct, onQuickAdd }) => {
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);

  const handleQuickAdd = (e, product) => {
    e.stopPropagation();
    onQuickAdd(product, 1);
    setRecentlyAddedId(product.id);
    setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1100);
  };

  return (
    <section id="shop" className="bg-[#FFF6E8] py-14 md:py-16 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRODUCTS.map((product) => {
            const isAdded = recentlyAddedId === product.id;

            return (
              <article
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="group bg-[#FFFDF9] border-[1.25px] border-[#372116] rounded-[20px] p-3.5 flex flex-col justify-between transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[4px_4px_0px_#372116] cursor-pointer"
              >
                <div>
                  {/* Product Photo */}
                  <div className="relative rounded-[14px] overflow-hidden aspect-[201/211]">
                    <img
                      src={product.image}
                      alt={`${product.displayName} chocolate bar`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />

                    {/* Quick Add Action on Hover / Focus */}
                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(e, product)}
                      aria-label={`Quick add ${product.displayName} to cart`}
                      className={`absolute bottom-2.5 right-2.5 rounded-full border border-[#372116] px-3 py-1.5 text-[11px] font-bold tracking-[0.02em] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer shadow-xs ${
                        isAdded
                          ? 'bg-[#372116] text-[#FFE265] opacity-100 translate-y-0 scale-105'
                          : 'bg-[#FFFDF9]/95 text-[#372116] opacity-95 md:opacity-0 md:translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-[#FFE265] active:scale-95'
                      }`}
                    >
                      {isAdded ? 'Added ✓' : `+ Add ${product.price.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}`}
                    </button>
                  </div>

                  {/* Card Copy */}
                  <div className="px-1 pt-4">
                    <h3 className="text-[19px] font-extrabold uppercase tracking-[-0.02em] text-[#372116]">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-[13px] font-bold text-[#372116] leading-snug">
                      {product.tagline}
                    </p>
                    <p className="mt-2 text-[12.5px] leading-[1.52] text-[#5C4334]">
                      {(product.description).substring(0, 90)}...
                    </p>
                  </div>
                </div>

                <div className="pt-5 pb-1 px-0.5">
                  <Button
                    fullWidth
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProduct(product);
                    }}
                    className="px-4 py-2.5 text-[11px]"
                  >
                    {product.ctaLabel}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProductGridSection;
