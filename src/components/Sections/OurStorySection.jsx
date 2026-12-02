import Button from "../Elements/Button/Button";
import { ChocoMiniIcon } from "../Elements/MelloIcons";

const OurStorySection = ({ onOpenStoryModal }) => {
  return (
    <section id="story" className="bg-[#F8E6CA] py-16 md:py-20 scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 grid md:grid-cols-[1fr_1.05fr] gap-10 lg:gap-14 items-center">
        {/* Left Image */}
        <div className="overflow-hidden rounded-[24px]">
          <img
            src="/assets/sweety-side/our-story-image.webp"
            alt="Gabin es krim Sweety Side dengan berbagai varian rasa"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02]"
          />
        </div>

        {/* Right Copy */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#372116] bg-[#F8E6CA] px-3.5 py-1.5 text-[10.5px] font-bold tracking-[0.06em] uppercase text-[#372116]">
            <ChocoMiniIcon className="w-3.5 h-3.5" />
            <span>HAI, KAMI SWEETY SIDE!</span>
          </div>

          <h2 className="mt-5 text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#372116]">
            Serius soal rasa, ceria dalam setiap gigitan.
          </h2>

          <div className="mt-5 space-y-4 text-[14.5px] leading-[1.6] text-[#5C4334] max-w-[465px]">
            <p>
              Semuanya berawal dari ide sederhana: menghadirkan camilan yang
              bisa membuat momen sehari-hari terasa lebih istimewa.
            </p>

            <p>
              Kami memadukan renyahnya biskuit gabin dengan lembutnya es krim
              dalam berbagai varian rasa. Dari rasa klasik hingga kombinasi
              unik, setiap gigitan punya cerita manisnya sendiri.
            </p>

            <p>
              Untuk teman bersantai, pencuci mulut setelah makan, atau sekadar
              berbagi kebahagiaan dengan orang tersayang.
            </p>
          </div>

          <p className="mt-5 text-[16px] font-extrabold tracking-[-0.01em] text-[#965B38]">
            Satu gigitan kecil, sejuta rasa bahagia.
          </p>

          <div className="mt-6">
            <Button onClick={onOpenStoryModal}>CERITA KAMI</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStorySection;
