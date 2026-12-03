import { ArrowRight } from 'lucide-react';
import { salonConfig } from '../config/salonConfig';
import { SalonImage } from './SalonImage';

export function HeroSection() {
  const { hero, brand } = salonConfig;

  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-[96vh] flex items-center pt-20 overflow-hidden bg-[#49362F]"
    >
      {/* Full-Width Luxury Salon Backdrop */}
      <div className="absolute inset-0">
        <SalonImage
          src={hero.image}
          alt="Sunlit interior of Lumière Beauty Studio featuring arched travertine mirrors and plush neutral styling chairs"
          loading="eager"
          containerClassName="w-full h-full"
          className={hero.imageClassName}
          fallbackTitle={brand.name}
        />
        {/* Measured editorial contrast scrim for WCAG AA+ legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#2D201B]/82 via-[#49362F]/58 to-[#49362F]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#2D201B]/55 via-transparent to-[#2D201B]/25"
          aria-hidden="true"
        />
      </div>

      {/* Editorial Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-[13px] tracking-[0.22em] text-[#E9D7BC] font-medium mb-5 uppercase">
            {hero.kicker}
          </p>

          <h1
            className="font-serif text-[#FFFFFF] font-medium leading-[1.08] tracking-[-0.01em] mb-6"
            style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.35rem)' }}
          >
            {hero.headline}
          </h1>

          <p className="text-base sm:text-lg text-[#F5EEE8]/90 leading-relaxed max-w-xl mb-10 font-light tracking-[0.01em]">
            {hero.supportingText}
          </p>

          {/* Primary & Secondary Actions */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#49362F] bg-[#F5EEE8] hover:bg-[#FFFFFF] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 shadow-[0_6px_24px_rgba(0,0,0,0.2)]"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4 text-[#A77B69]" strokeWidth={1.6} aria-hidden="true" />
            </a>

            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium text-[#FFFFFF] border border-[#F5EEE8]/65 hover:border-[#C6A46A] hover:bg-[#FFFFFF]/10 transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          {/* Quiet Tagline & Portfolio Attribution Line */}
          <div className="mt-14 pt-6 border-t border-[#F5EEE8]/20 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#F5EEE8]/80 tracking-[0.04em]">
            <span className="font-serif italic text-sm text-[#E9D7BC]">{brand.tagline}</span>
            <span aria-hidden="true" className="text-[#C6A46A]">·</span>
            <span>{brand.businessType}</span>
            <span aria-hidden="true" className="text-[#C6A46A]">·</span>
            <span>Portfolio Demonstration for Digital Gallery</span>
          </div>
        </div>
      </div>
    </section>
  );
}
