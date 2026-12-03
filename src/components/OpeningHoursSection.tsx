import { Clock } from 'lucide-react';
import { salonConfig } from '../config/salonConfig';

export function OpeningHoursSection() {
  const { openingHours } = salonConfig;

  return (
    <section id="hours" className="py-24 md:py-28 bg-[#F5EEE8] border-t border-[#D8BFAE]/50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.2em] text-[#A77B69] font-medium uppercase mb-4">
              {openingHours.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.15] text-[#49362F] font-medium mb-5">
              {openingHours.headline}
            </h2>
            <p className="text-base leading-relaxed text-[#49362F]/75 mb-6">
              {openingHours.subtitle}
            </p>
            <p className="text-xs text-[#A77B69] leading-relaxed">
              {openingHours.demoNote}
            </p>
          </div>

          {/* Right Elegant Opening Hours Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#FFFFFF] border border-[#D8BFAE]/65 rounded-sm p-7 sm:p-10 shadow-[0_14px_36px_rgba(73,54,47,0.05)]">
              <div className="flex items-center justify-between pb-5 mb-2 border-b border-[#D8BFAE]/70">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#C6A46A]" strokeWidth={1.4} aria-hidden="true" />
                  <h3 className="font-serif text-xl text-[#49362F] font-medium">
                    Weekly Studio Schedule
                  </h3>
                </div>
                <span className="text-xs text-[#A77B69]">Sample Hours</span>
              </div>

              <dl className="divide-y divide-[#D8BFAE]/45">
                {openingHours.schedule.map((row) => (
                  <div
                    key={row.day}
                    className="py-3.5 flex items-center justify-between gap-4 text-sm sm:text-[15px]"
                  >
                    <dt className="font-medium text-[#49362F]">{row.day}</dt>
                    <dd className="text-[#49362F]/80 tabular-nums">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
