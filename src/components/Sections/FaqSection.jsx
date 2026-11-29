import { useState } from 'react';
import { FAQS } from '../../data/melloData';

const FaqSection = () => {
  const [openIds, setOpenIds] = useState(() =>
    FAQS.filter((item) => item.defaultOpen).map((item) => item.id)
  );

  const toggleItem = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="faqs" className="bg-[#F8E6CA] py-16 md:py-20 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 grid md:grid-cols-[260px_1fr] lg:grid-cols-[320px_1fr] gap-8 lg:gap-12 items-start">
        <h2 className="text-[clamp(2.4rem,4vw,3.3rem)] font-extrabold tracking-[-0.03em] text-[#372116]">
          FAQs
        </h2>

        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openIds.includes(faq.id);

            return (
              <div
                key={faq.id}
                className={`rounded-[18px] border-[1.25px] border-[#372116] transition-colors duration-200 ${
                  isOpen ? 'bg-[#FFE265]' : 'bg-[#FFFDF9] hover:bg-[#FFF9E8]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-[15px] md:text-[16px] font-extrabold tracking-[-0.015em] text-[#372116]">
                    {faq.question}
                  </span>

                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'bg-[#372116] text-[#FFE265] rotate-180'
                        : 'border border-[#372116] bg-transparent text-[#372116]'
                    }`}
                  >
                    {isOpen ? (
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      >
                        <path
                          d="M3.5 8H12.5"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                        />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      >
                        <path
                          d="M8 3.5V12.5M3.5 8H12.5"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 pt-0.5 text-[13.5px] leading-[1.55] text-[#372116]/90 max-w-[600px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
