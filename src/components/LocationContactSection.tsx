import { Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { salonConfig } from '../config/salonConfig';

export function LocationContactSection() {
  const { contact, brand } = salonConfig;
  const directWhatsAppHref = `https://wa.me/${contact.whatsappNumber.replace(
    /[^0-9]/g,
    ''
  )}?text=${encodeURIComponent(
    `Hello ${brand.name}, I would like to enquire about your beauty services.`
  )}`;

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#F5EEE8] border-t border-[#D8BFAE]/55">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs tracking-[0.2em] text-[#A77B69] font-medium uppercase mb-4">
            {contact.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-[#49362F] font-medium mb-4">
            {contact.headline}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#49362F]/75">
            {contact.subtitle}
          </p>
        </div>

        {/* Contact Details & Directions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Editable Contact Placeholders Card */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#D8BFAE]/65 rounded-sm p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.16em] text-[#A77B69] uppercase font-medium mb-6">
                {contact.demoBadgeText}
              </p>

              <div className="divide-y divide-[#D8BFAE]/55">
                {/* Address */}
                <div className="py-5 first:pt-0 flex items-start gap-4">
                  <MapPin
                    className="w-5 h-5 text-[#C6A46A] shrink-0 mt-0.5"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.14em] text-[#A77B69] mb-1">
                      Salon Address
                    </h3>
                    <p className="font-serif text-lg text-[#49362F] leading-snug">
                      {contact.addressLabel}
                    </p>
                    <p className="text-xs text-[#49362F]/65 mt-1">
                      {contact.addressSecondary}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="py-5 flex items-start gap-4">
                  <Phone
                    className="w-5 h-5 text-[#C6A46A] shrink-0 mt-0.5"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.14em] text-[#A77B69] mb-1">
                      Phone Number
                    </h3>
                    <a
                      href={contact.phoneHref}
                      className="font-serif text-lg text-[#49362F] hover:text-[#A77B69] transition-colors tabular-nums"
                    >
                      {contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="py-5 flex items-start gap-4">
                  <MessageCircle
                    className="w-5 h-5 text-[#C6A46A] shrink-0 mt-0.5"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.14em] text-[#A77B69] mb-1">
                      WhatsApp Enquiry
                    </h3>
                    <a
                      href={directWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-serif text-lg text-[#49362F] hover:text-[#A77B69] transition-colors tabular-nums"
                    >
                      {contact.whatsappDisplay}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="py-5 last:pb-0 flex items-start gap-4">
                  <Mail
                    className="w-5 h-5 text-[#C6A46A] shrink-0 mt-0.5"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.14em] text-[#A77B69] mb-1">
                      Email Address
                    </h3>
                    <a
                      href={`mailto:${contact.email}`}
                      className="font-serif text-lg text-[#49362F] hover:text-[#A77B69] transition-colors break-all"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons: Call Now, WhatsApp Enquiry, Get Directions */}
            <div className="mt-9 pt-7 border-t border-[#D8BFAE]/60 flex flex-wrap gap-3">
              <a
                href={contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FFFFFF] bg-[#49362F] hover:bg-[#3A2A24] transition-colors rounded-sm whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#C6A46A]" strokeWidth={1.6} aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={directWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#49362F] bg-[#F5EEE8] border border-[#D8BFAE] hover:border-[#49362F] transition-colors rounded-sm whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#A77B69]" strokeWidth={1.6} aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#49362F] bg-transparent border border-[#49362F]/35 hover:border-[#49362F] hover:bg-[#F5EEE8]/70 transition-colors rounded-sm whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 text-[#A77B69]" strokeWidth={1.6} aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Architectural Map & Directions Card (Zero Paid API Keys Required) */}
          <div className="lg:col-span-5 bg-[#49362F] text-[#F5EEE8] rounded-sm p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            {/* Subtle Architectural Linework Pattern */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.09]"
              viewBox="0 0 400 400"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
            >
              <circle cx="200" cy="200" r="150" stroke="#C6A46A" strokeWidth="1" />
              <circle cx="200" cy="200" r="95" stroke="#C6A46A" strokeWidth="1" />
              <line x1="0" y1="200" x2="400" y2="200" stroke="#C6A46A" strokeWidth="0.75" />
              <line x1="200" y1="0" x2="200" y2="400" stroke="#C6A46A" strokeWidth="0.75" />
              <path d="M40 340 Q200 220 360 80" stroke="#D8BFAE" strokeWidth="1" />
            </svg>

            <div className="relative z-10">
              <p className="text-xs tracking-[0.2em] text-[#E9D7BC] uppercase mb-3">
                Directions & Accessibility
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#FFFFFF] font-medium mb-4 leading-snug">
                Find Our Studio Easily
              </h3>
              <p className="text-sm leading-relaxed text-[#F5EEE8]/80 mb-8 tracking-[0.01em]">
                Replace the Google Maps URL in the centralized configuration file with your studio’s exact map pin so guests can launch turn-by-turn directions with a single tap.
              </p>
            </div>

            <div className="relative z-10 space-y-5">
              <div className="border-t border-[#F5EEE8]/20 pt-5 text-xs text-[#D8BFAE] space-y-1.5">
                <p className="text-[#FFFFFF] font-medium">Configured Maps Link (Editable):</p>
                <p className="break-all opacity-80">{contact.googleMapsUrl}</p>
              </div>

              <a
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#49362F] bg-[#F5EEE8] hover:bg-[#FFFFFF] transition-colors rounded-sm whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 text-[#A77B69]" strokeWidth={1.6} aria-hidden="true" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
