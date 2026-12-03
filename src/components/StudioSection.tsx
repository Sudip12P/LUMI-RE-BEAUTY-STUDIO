import { ArrowRight } from 'lucide-react';
import { salonConfig } from '../config/salonConfig';
import { SalonImage } from './SalonImage';

export function StudioSection() {
  const { studio } = salonConfig;

  return (
    <section id="studio" className="relative py-28 md:py-36 overflow-hidden bg-[#49362F]">
      {/* Large Atmospheric Salon Interior Photograph */}
      <div className="absolute inset-0">
        <SalonImage
          src={studio.image}
          alt="Relaxing sanctuary suite inside Lumière Beauty Studio with travertine basin, eucalyptus, and warm natural light"
          containerClassName="w-full h-full"
          className="object-center"
          fallbackTitle="Our Studio"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#261B17]/85 via-[#3B2B25]/70 to-[#261B17]/40"
          aria-hidden="true"
        />
      </div>

      {/* Editorial Copy */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.22em] text-[#E9D7BC] font-medium uppercase mb-4">
            {studio.kicker}
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.12] text-[#FFFFFF] font-medium mb-6">
            {studio.headline}
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-[#F5EEE8]/90 font-light mb-9 max-w-xl tracking-[0.01em]">
            {studio.description}
          </p>

          {/* Quiet architectural room details */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#E9D7BC] mb-10">
            {studio.details.map((detail, idx) => (
              <span key={detail} className="inline-flex items-center gap-4">
                <span>{detail}</span>
                {idx < studio.details.length - 1 && (
                  <span aria-hidden="true" className="text-[#C6A46A]">·</span>
                )}
              </span>
            ))}
          </div>

          <a
            href={studio.ctaHref}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#49362F] bg-[#F5EEE8] hover:bg-[#FFFFFF] transition-colors duration-200 rounded-sm whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,0.22)]"
          >
            <span>{studio.ctaLabel}</span>
            <ArrowRight className="w-4 h-4 text-[#A77B69]" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
