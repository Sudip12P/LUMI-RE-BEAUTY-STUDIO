import { salonConfig } from '../config/salonConfig';
import { SalonImage } from './SalonImage';

export function AboutSection() {
  const { about } = salonConfig;

  return (
    <section id="about" className="py-24 md:py-32 bg-[#F5EEE8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Architectural Studio Photography */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[380px] lg:min-h-[540px]">
              <SalonImage
                src={about.image}
                alt="Calm luxury treatment room at Lumière Beauty Studio with organic ivory linen and warm natural light"
                containerClassName="w-full h-full rounded-sm shadow-[0_20px_50px_rgba(73,54,47,0.09)]"
                className="lg:h-full hover:scale-[1.02]"
                fallbackTitle="Our Studio"
              />
              {/* Subtle gold corner frame accent */}
              <div
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute -bottom-4 -right-4 w-28 h-28 border-r border-b border-[#C6A46A]/60"
              />
            </div>
          </div>

          {/* Right Column: Philosophy Copy & Three Highlights */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs tracking-[0.2em] text-[#A77B69] font-medium uppercase mb-4">
              {about.kicker}
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-[#49362F] font-medium mb-6">
              {about.headline}
            </h2>

            <p className="text-base sm:text-[17px] leading-[1.75] text-[#49362F]/85 mb-5">
              {about.description}
            </p>

            <p className="text-[15px] leading-[1.75] text-[#49362F]/70 mb-10">
              {about.secondaryNote}
            </p>

            {/* Three Feature Highlights separated by hairline dividers */}
            <div className="border-t border-[#D8BFAE]">
              {about.highlights.map((highlight, idx) => (
                <div
                  key={highlight.title}
                  className="py-5 border-b border-[#D8BFAE]/75 flex items-start gap-5"
                >
                  <span className="font-serif text-sm text-[#C6A46A] tabular-nums pt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg text-[#49362F] font-medium mb-1">
                      {highlight.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#49362F]/72">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
