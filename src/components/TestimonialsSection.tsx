import { salonConfig } from '../config/salonConfig';

export function TestimonialsSection() {
  const { testimonials } = salonConfig;

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading + Clear Sample Demonstration Notice */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs tracking-[0.2em] text-[#A77B69] font-medium uppercase mb-4">
            {testimonials.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-[#49362F] font-medium mb-5">
            {testimonials.headline}
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-[#49362F]/70 border border-[#D8BFAE]/75 bg-[#F5EEE8]/70 px-4 py-3 rounded-sm">
            {testimonials.demoNotice}
          </p>
        </div>

        {/* Three Clearly Labelled Sample Demonstration Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.items.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between bg-[#F5EEE8] border border-[#D8BFAE]/60 rounded-sm p-8"
            >
              <div>
                <p className="text-[11px] tracking-[0.16em] text-[#A77B69] font-medium uppercase mb-5">
                  {item.demoLabel}
                </p>

                <span
                  aria-hidden="true"
                  className="block font-serif text-4xl leading-none text-[#C6A46A] mb-3"
                >
                  “
                </span>

                <blockquote className="text-[15px] leading-[1.75] text-[#49362F]/85 mb-8">
                  {item.quote}
                </blockquote>
              </div>

              <figcaption className="pt-5 border-t border-[#D8BFAE]/70">
                <p className="font-serif text-base text-[#49362F] font-medium">
                  {item.author}
                </p>
                <p className="text-xs text-[#A77B69] mt-0.5">
                  {item.serviceRef} · Editable Sample Entry
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
