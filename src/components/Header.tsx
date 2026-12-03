import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { salonConfig } from '../config/salonConfig';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F5EEE8]/95 backdrop-blur-md border-b border-[#D8BFAE]/60 shadow-[0_4px_24px_rgba(73,54,47,0.06)]'
          : 'bg-[#F5EEE8]/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Minimal Editorial Brand Wordmark */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 text-[#49362F] whitespace-nowrap shrink-0 group focus-visible:rounded-sm"
          aria-label={salonConfig.brand.name}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-[#C6A46A] transition-transform duration-300 group-hover:rotate-45"
          >
            <path
              d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
              stroke="currentColor"
              strokeWidth="1.25"
            />
          </svg>
          <span className="font-serif text-xl md:text-2xl tracking-[0.22em] font-medium">
            {salonConfig.brand.shortName}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {salonConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-normal text-[#49362F]/85 hover:text-[#49362F] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#C6A46A] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#booking"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#FFFFFF] bg-[#49362F] hover:bg-[#3A2A24] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 shadow-[0_2px_10px_rgba(73,54,47,0.14)]"
          >
            Book an Appointment
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#49362F] hover:text-[#A77B69] transition-colors rounded-sm"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-[#F5EEE8] border-t border-[#D8BFAE]/60 shadow-[0_18px_36px_rgba(73,54,47,0.12)]"
        >
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-1"
          >
            {salonConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-base font-serif text-[#49362F] hover:text-[#A77B69] border-b border-[#D8BFAE]/40 last:border-b-0 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4">
              <a
                href="#booking"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center w-full py-3.5 px-6 text-sm font-medium text-[#FFFFFF] bg-[#49362F] hover:bg-[#3A2A24] transition-colors rounded-sm"
              >
                Book an Appointment
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
