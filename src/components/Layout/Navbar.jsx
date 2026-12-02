import {
  BagIcon,
  ChocoLogoMark,
  ChocoMiniIcon,
  SearchIcon,
  UserIcon,
} from "../Elements/MelloIcons";

const Navbar = ({
  cartCount,
  onOpenSearch,
  onOpenAccount,
  onOpenCart,
  onNavigateSection,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Announcement Bar */}
      <div className="bg-[#372116] text-[#FFF6E8] h-8 md:h-9 px-4 flex items-center justify-center gap-2 text-[11.5px] md:text-[12px] font-medium tracking-[0.01em]">
        <ChocoMiniIcon className="w-4 h-4 shrink-0" />
        <span className="truncate">Meet your next favorite Gabin.</span>
        <ChocoMiniIcon className="w-4 h-4 shrink-0" />
      </div>

      {/* Main Navigation */}
      <div className="bg-[#FFFBF4]/95 backdrop-blur-md border-b border-[#372116]/10 shadow-[0_1px_12px_rgba(55,33,22,0.04)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-5 md:px-10 h-14 md:h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#372116] rounded-md shrink-0"
          >
            <ChocoLogoMark className="w-16 h-16 transition-transform duration-200 group-hover:rotate-[-6deg] group-hover:scale-105" />
            {/* <span className="text-[20px] font-extrabold tracking-[-0.03em] text-[#372116]">
              MELLO
            </span> */}
          </a>

          {/* Center Nav Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 text-[13.5px] font-medium text-[#372116]"
          >
            {[
              { label: "Shop Gabin", id: "shop" },
              { label: "Our Story", id: "story" },
              { label: "FAQs", id: "faqs" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateSection(item.id)}
                className="relative py-1 whitespace-nowrap shrink-0 text-[#372116] hover:text-[#965B38] transition-colors duration-150 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:scale-x-0 after:bg-[#372116] after:origin-left after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Utility Icons */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search chocolates"
              title="Search (⌘K)"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#372116] transition-all duration-150 hover:bg-[#F8E6CA] active:scale-92 cursor-pointer"
            >
              <SearchIcon className="w-[19px] h-[19px]" />
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Account and saved favorites"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#372116] transition-all duration-150 hover:bg-[#F8E6CA] active:scale-92 cursor-pointer"
            >
              <UserIcon className="w-[19px] h-[19px]" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping bag with ${cartCount} items`}
              className="relative w-9 h-9 rounded-full flex items-center justify-center text-[#372116] transition-all duration-150 hover:bg-[#F8E6CA] active:scale-92 cursor-pointer"
            >
              <BagIcon className="w-[19px] h-[19px]" />
              {cartCount > 0 && (
                <span
                  key={cartCount}
                  className="animate-badge-pop absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF739E] text-white text-[10px] font-bold flex items-center justify-center tabular-nums shadow-xs"
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Strip */}
        <div className="flex md:hidden items-center justify-center gap-6 py-1.5 border-t border-[#372116]/10 text-[12.5px] font-medium text-[#372116]">
          <button
            type="button"
            onClick={() => onNavigateSection("shop")}
            className="hover:text-[#965B38] cursor-pointer"
          >
            Shop Chocolate
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection("story")}
            className="hover:text-[#965B38] cursor-pointer"
          >
            Our Story
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection("faqs")}
            className="hover:text-[#965B38] cursor-pointer"
          >
            FAQs
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
