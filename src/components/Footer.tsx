import { salonConfig } from '../config/salonConfig';

interface FooterProps {
  onSelectCategoryFromFooter: (categoryTitle: string) => void;
}

export function Footer({ onSelectCategoryFromFooter }: FooterProps) {
  const { brand, navigation, servicesSection, contact, socialLinks } = salonConfig;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#49362F] text-[#F5EEE8] border-t border-[#C6A46A]/25">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-12">
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#F5EEE8]/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-[#FFFFFF] whitespace-nowrap"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-[#C6A46A]"
              >
                <path
                  d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
              </svg>
              <span className="font-serif text-xl tracking-[0.22em] font-medium">
                {brand.shortName}
              </span>
            </a>

            <p className="text-xs tracking-[0.18em] text-[#E9D7BC] uppercase">
              {brand.name}
            </p>

            <p className="font-serif italic text-base text-[#D8BFAE]">
              “{brand.tagline}”
            </p>

            <p className="text-sm leading-relaxed text-[#F5EEE8]/78 max-w-sm tracking-[0.01em]">
              {brand.shortFooterDescription}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base text-[#FFFFFF] font-medium mb-5 tracking-wide">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-[#F5EEE8]/78">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-[#C6A46A] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#booking"
                  className="hover:text-[#C6A46A] transition-colors"
                >
                  Appointment Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Service Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base text-[#FFFFFF] font-medium mb-5 tracking-wide">
              Service Categories
            </h3>
            <ul className="space-y-3 text-sm text-[#F5EEE8]/78">
              {servicesSection.categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategoryFromFooter(cat.title)}
                    className="text-left hover:text-[#C6A46A] transition-colors cursor-pointer"
                  >
                    {cat.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Media */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-serif text-base text-[#FFFFFF] font-medium mb-5 tracking-wide">
                Studio Contact
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F5EEE8]/78">
                <li>{contact.addressLabel}</li>
                <li>
                  <a
                    href={contact.phoneHref}
                    className="hover:text-[#C6A46A] transition-colors tabular-nums"
                  >
                    {contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-[#C6A46A] transition-colors break-all"
                  >
                    {contact.email}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-[0.16em] text-[#E9D7BC] mb-3">
                Follow Us (Sample Links)
              </h4>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#F5EEE8]/80">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C6A46A] transition-colors"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Portfolio Demonstration Disclosure */}
        <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#D8BFAE]/85 leading-relaxed">
          <p>
            © {currentYear} {brand.copyrightHolder}. All rights reserved.
          </p>
          <p className="max-w-2xl lg:text-right text-[#F5EEE8]/68">
            {brand.portfolioNotice}
          </p>
        </div>
      </div>
    </footer>
  );
}
