import { ChocoLogoMark } from '../Elements/MelloIcons';

const FEATURE_CARDS = [
  {
    id: 'texture',
    bg: '#FFE265',
    tone: 'milk',
    title: 'Find your texture.',
    body: 'Creamy, crisp, or filled with little fruity surprises. Every bar brings something different.',
  },
  {
    id: 'ordinary',
    bg: '#FF87AB',
    tone: 'dark',
    title: 'Make an ordinary moment sweeter.',
    body: 'Between meetings, after dinner, or halfway through your favorite film.',
  },
  {
    id: 'company',
    bg: '#C9BCFF',
    tone: 'caramel',
    title: 'Break off some good company.',
    body: 'Put a bar on the table. Pass a few squares around. See which flavor disappears first.',
  },
];

const BreakWorthTakingSection = () => {
  return (
    <section className="bg-[#FFF6E8] py-16 md:py-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-extrabold tracking-[-0.03em] text-center text-[#372116] mb-10 md:mb-12">
          A small break worth taking.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURE_CARDS.map((card) => (
            <div
              key={card.id}
              style={{ backgroundColor: card.bg }}
              className="rounded-[24px] p-7 md:p-8 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-full bg-[#FFF6E8] border border-[#372116] flex items-center justify-center mb-6">
                <ChocoLogoMark className="w-7 h-7" tone={card.tone} />
              </div>

              <h3 className="text-[22px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#372116]">
                {card.title}
              </h3>

              <p className="mt-3 text-[13.5px] leading-[1.58] text-[#372116]/90">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BreakWorthTakingSection;
