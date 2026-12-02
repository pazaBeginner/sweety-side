import { useEffect, useState } from 'react';
import Button from '../Elements/Button/Button';
import { CloseIcon } from '../Elements/MelloIcons';

const ProductModal = ({
  product,
  onClose,
  onAddToCart,
  isFavorite,
  onToggleFavorite,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#372116]/50 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.displayName}
    >
      <div
        className="animate-modal-in relative w-full max-w-[780px] max-h-[92dvh] rounded-t-[24px] sm:rounded-[28px] border-[1.5px] border-[#372116] bg-[#FFFDF9] shadow-[0_24px_60px_rgba(55,33,22,0.28)] overflow-y-auto md:overflow-hidden flex flex-col md:grid md:grid-cols-[1fr_1.15fr]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Always-Visible Pinned Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full border border-[#372116] bg-[#FFFDF9]/95 flex items-center justify-center text-[#372116] shadow-xs hover:bg-[#FFE265] active:scale-95 transition-all duration-150 cursor-pointer"
        >
          <CloseIcon className="w-4 h-4" />
        </button>

        {/* Left Product Visual */}
        <div
          style={{ backgroundColor: product.accentColor }}
          className="relative min-w-0 px-6 pt-12 pb-5 sm:py-7 md:p-6 flex items-center justify-center shrink-0 md:min-h-[300px]"
        >
          <img
            src={product.image}
            alt={product.displayName}
            referrerPolicy="no-referrer"
            className="w-full max-w-[175px] sm:max-w-[220px] md:max-w-[280px] h-auto rounded-[16px] object-contain"
          />

          <button
            type="button"
            onClick={() => onToggleFavorite(product.id)}
            aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
            className={`absolute top-3.5 left-3.5 px-3 py-1.5 rounded-full border border-[#372116] text-[11.5px] font-bold transition-all duration-150 cursor-pointer active:scale-95 ${
              isFavorite
                ? 'bg-[#FF87AB] text-[#372116]'
                : 'bg-[#FFFDF9] text-[#372116] hover:bg-[#FFE265]'
            }`}
          >
            {isFavorite ? '♥ Saved' : '♡ Save'}
          </button>
        </div>

        {/* Right Details & Add to Cart */}
        <div className="min-w-0 p-5 sm:p-6 md:p-8 flex flex-col justify-between bg-[#FFFDF9] md:overflow-y-auto">
          <div>
            <div className="md:pr-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#965B38]">
                {product.cocoa} · {product.weight}
              </p>
              <h2 className="text-[22px] sm:text-[26px] font-extrabold tracking-[-0.03em] text-[#372116] mt-1">
                {product.displayName}
              </h2>
            </div>

            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="text-[19px] sm:text-[20px] font-extrabold text-[#372116] tabular-nums">
                {(product.price).toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}
              </span>
              {/* {product.compareAtPrice && (
                <span className="text-[14px] text-[#967D6C] line-through tabular-nums">
                  {(product.compareAtPrice).toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}
                </span>
              )} */}
            </div>

            <p className="mt-3 text-[14px] font-bold text-[#372116]">{product.tagline}</p>
            <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#5C4334]">
              {product.description}
            </p>

            {/* Tasting Notes */}
            <div className="mt-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#372116]">
                Tasting Notes
              </p>
              <p className="text-[13px] text-[#5C4334] mt-1">
                {product.notes.join(' · ')}
              </p>
            </div>

            {/* Ingredients & Allergens */}
            <div className="mt-4 rounded-[14px] bg-[#FFF6E8] border border-[#372116]/15 p-3.5 text-[12px] leading-[1.5] text-[#5C4334]">
              <p>
                <strong className="text-[#372116]">Komposisi:</strong>{' '}
                {product.ingredients}
              </p>
              <p className="mt-1">
                <strong className="text-[#372116]">Allergens:</strong> {product.allergens}
              </p>
            </div>
          </div>

          {/* Quantity + Add to Cart */}
          <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="inline-flex items-center justify-between sm:justify-start rounded-full border-[1.25px] border-[#372116] bg-[#FFF6E8] h-11 px-1 sm:px-0">
              <span className="sm:hidden pl-3 text-[12px] font-bold uppercase tracking-[0.04em] text-[#5C4334]">
                Quantity
              </span>
              <div className="inline-flex items-center h-full">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-full flex items-center justify-center text-[16px] font-bold hover:bg-[#FFE265] rounded-l-full transition-colors cursor-pointer"
                >
                  -
                </button>
                <span className="px-3 text-[14px] font-extrabold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-10 h-full flex items-center justify-center text-[16px] font-bold hover:bg-[#FFE265] rounded-r-full transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <Button fullWidth showArrow={!justAdded} onClick={handleAdd}>
                {justAdded
                  ? 'ADDED TO BAG ✓'
                  : `ADD TO CART · ${(product.price * quantity).toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}`}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
