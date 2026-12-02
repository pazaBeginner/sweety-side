import { useEffect, useMemo, useRef, useState } from 'react';
import { ALL_CATALOG_ITEMS } from '../../data/melloData';
import { CloseIcon, SearchIcon } from '../Elements/MelloIcons';

const CATEGORIES = ['All', 'Cream & Cookies', 'Chocolate', 'Red Velvet', 'Matcha', 'Bundles'];

const SearchModal = ({ isOpen, onClose, onSelectProduct, onAddToCart }) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [addedId, setAddedId] = useState(null);
  const inputRef = useRef(null);

  const handleClose = () => {
    setQuery('');
    setActiveCategory('All');
    onClose();
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setQuery('');
        setActiveCategory('All');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_CATALOG_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        item.name,
        item.displayName,
        item.tagline,
        item.description,
        item.cocoa,
        item.ingredients,
        ...item.notes,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, activeCategory]);

  if (!isOpen) return null;

  const handleQuickAdd = (e, item) => {
    e.stopPropagation();
    onAddToCart(item, 1);
    setAddedId(item.id);
    setTimeout(() => {
      setAddedId((curr) => (curr === item.id ? null : curr));
    }, 1000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#372116]/45 backdrop-blur-xs p-3 sm:p-4 pt-6 sm:pt-12 md:pt-20"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search MELLO chocolate"
    >
      <div
        className="animate-modal-in w-full max-w-[680px] max-h-[88dvh] flex flex-col rounded-[24px] border-[1.5px] border-[#372116] bg-[#FFF6E8] shadow-[0_20px_50px_rgba(55,33,22,0.22)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-2.5 sm:gap-3 px-4 sm:px-5 py-3.5 sm:py-4 bg-[#FFFDF9] border-b border-[#372116]/15 shrink-0">
          <SearchIcon className="w-5 h-5 text-[#372116] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search flavors or ingredients..."
            className="w-full min-w-0 bg-transparent text-[14px] sm:text-[15px] text-[#372116] placeholder:text-[#967D6C] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-[12px] font-semibold text-[#965B38] hover:text-[#372116] px-2 py-1 cursor-pointer shrink-0"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F8E6CA] text-[#372116] transition-colors cursor-pointer shrink-0"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#372116]/10 bg-[#FFF6E8] overflow-x-auto shrink-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                activeCategory === cat
                  ? 'bg-[#372116] text-[#FFE265]'
                  : 'bg-[#FFFDF9] border border-[#372116]/25 text-[#372116] hover:border-[#372116]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          {filteredItems.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-[15px] font-bold text-[#372116]">
                No Gabin matched &ldquo;{query}&rdquo;
              </p>
              <p className="text-[13px] text-[#5C4334] mt-1">
                Try searching for &ldquo;cream&rdquo;, &ldquo;cookies&rdquo;,
                &ldquo;choco&rdquo;, &ldquo;red velvet&rdquo; or &ldquo;matcha&rdquo;.
              </p>
            </div>
          ) : (
            filteredItems.map((item) => {
              const isAdded = addedId === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    handleClose();
                    onSelectProduct(item);
                  }}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 rounded-[16px] border border-[#372116]/20 bg-[#FFFDF9] p-3 transition-all duration-150 hover:border-[#372116] hover:shadow-[3px_3px_0_#372116] cursor-pointer"
                >
                  <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                    <img
                      src={item.image}
                      alt={item.displayName}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-[10px] object-cover shrink-0 bg-[#F8E6CA]"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <h4 className="text-[14px] font-extrabold text-[#372116] truncate">
                          {item.displayName}
                        </h4>
                        <span className="text-[11px] font-semibold text-[#965B38] shrink-0">
                          {item.cocoa}
                        </span>
                      </div>
                      <p className="text-[12.5px] text-[#5C4334] line-clamp-1 mt-0.5">
                        {item.tagline} {item.description}
                      </p>
                      <p className="text-[13px] font-bold text-[#372116] mt-1 tabular-nums">
                        {(item.price).toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => handleQuickAdd(e, item)}
                    className={`w-full sm:w-auto px-4 py-2 rounded-full border border-[#372116] text-[11.5px] font-extrabold uppercase tracking-[0.03em] transition-all duration-150 shrink-0 cursor-pointer active:scale-95 ${
                      isAdded
                        ? 'bg-[#372116] text-[#FFE265]'
                        : 'bg-[#FFE265] text-[#372116] hover:bg-[#F5D042]'
                    }`}
                  >
                    {isAdded ? 'Added ✓' : 'Add to Cart'}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
