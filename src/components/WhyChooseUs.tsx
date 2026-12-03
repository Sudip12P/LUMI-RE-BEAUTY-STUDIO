import { Feather, HeartHandshake, Sparkles, Sun } from 'lucide-react';
import { salonConfig } from '../config/salonConfig';

const iconMap = {
  HeartHandshake,
  Sparkles,
  Sun,
  Feather,
} as const;

export function WhyChooseUs() {
  const { whyChooseUs } = salonConfig;

  return (
    <section className="py-24 md:py-28 bg-[#FFFFFF] border-y border-[#D8BFAE]/45">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-16">
          <p className="text-xs tracking-[0.2em] text-[#A77B69] font-medium uppercase mb-4">
            {whyChooseUs.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.15] text-[#49362F] font-medium">
            {whyChooseUs.headline}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {whyChooseUs.pillars.map((pillar, index) => {
            const IconComponent =
              iconMap[pillar.icon as keyof typeof iconMap] ?? Sparkles;

            return (
              <div
                key={pillar.id}
                className="pt-7 border-t border-[#C6A46A]/55 flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <IconComponent
                    className="w-6 h-6 text-[#A77B69]"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                  <span className="font-serif text-xs text-[#C6A46A] tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-serif text-xl text-[#49362F] font-medium mb-3">
                  {pillar.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#49362F]/75">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
