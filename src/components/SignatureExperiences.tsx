import { ArrowRight } from 'lucide-react';
import { salonConfig } from '../config/salonConfig';
import { SalonImage } from './SalonImage';

interface SignatureExperiencesProps {
  onSelectExperienceForEnquiry: (serviceLabel: string) => void;
}

export function SignatureExperiences({
  onSelectExperienceForEnquiry,
}: SignatureExperiencesProps) {
  const { signatureExperiences } = salonConfig;

  return (
    <section id="experiences" className="py-24 md:py-32 bg-[#F5EEE8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] text-[#A77B69] font-medium uppercase mb-4">
              {signatureExperiences.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-[#49362F] font-medium">
              {signatureExperiences.headline}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#49362F]/75 max-w-md leading-relaxed">
            {signatureExperiences.subtitle}
          </p>
        </div>

        {/* Three Large Editorial Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {signatureExperiences.items.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col bg-[#FFFFFF] border border-[#D8BFAE]/55 rounded-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(73,54,47,0.09)]"
            >
              <div className="aspect-[4/5] w-full overflow-hidden relative">
                <SalonImage
                  src={item.image}
                  alt={item.title}
                  containerClassName="w-full h-full"
                  className={`${item.imageClassName || ''} group-hover:scale-[1.04]`}
                  fallbackTitle={item.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#2D201B]/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"
                />
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-[#A77B69] tracking-wide mb-3">
                  <span className="font-serif text-[#C6A46A] tabular-nums">{item.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.subtitle}</span>
                </div>

                <h3 className="font-serif text-2xl text-[#49362F] font-medium mb-3 leading-snug">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#49362F]/75 mb-7 flex-1">
                  {item.description}
                </p>

                <div className="pt-5 border-t border-[#D8BFAE]/55">
                  <button
                    type="button"
                    onClick={() => onSelectExperienceForEnquiry(item.preferredServiceValue)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#49362F] hover:text-[#A77B69] transition-colors cursor-pointer group/cta"
                  >
                    <span>Enquire About This Experience</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#C6A46A] transition-transform duration-200 group-hover/cta:translate-x-1"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
